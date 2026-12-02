import * as fs from 'fs';
import * as path from 'path';
import { createHash } from 'crypto';
import { pipeline } from 'stream/promises';
import { Transform, Writable } from 'stream';
import { deflateRawSync } from 'zlib';
import * as unzipper from 'unzipper';

export interface ZipArchiveEntry {
  relativePath: string;
  data: Buffer;
  modifiedAt?: Date;
}

export interface ZipArchiveOptions {
  rootFolder?: string;
}

export interface ZipArchiveResult {
  path: string;
  checksum: string;
  fileCount: number;
}

export interface ZipExtractOptions {
  force?: boolean;
  limits?: Partial<ZipExtractLimits>;
}

export interface ZipExtractLimits {
  maxArchiveBytes: number;
  maxEntries: number;
  maxFileBytes: number;
  maxTotalBytes: number;
  maxCompressionRatio: number;
}

export interface ZipExtractResult {
  extracted: number;
  directories: number;
}

/** Default bounds for archive restore input, entry count, and expanded output. */
export const DEFAULT_ZIP_EXTRACT_LIMITS: Readonly<ZipExtractLimits> = Object.freeze({
  maxArchiveBytes: 128 * 1024 * 1024,
  maxEntries: 10_000,
  maxFileBytes: 64 * 1024 * 1024,
  maxTotalBytes: 512 * 1024 * 1024,
  maxCompressionRatio: 1_000,
});

/** Maximum values an explicit per-call override may select. */
export const MAX_ZIP_EXTRACT_LIMITS: Readonly<ZipExtractLimits> = Object.freeze({
  maxArchiveBytes: 512 * 1024 * 1024,
  maxEntries: 50_000,
  maxFileBytes: 512 * 1024 * 1024,
  maxTotalBytes: 2 * 1024 * 1024 * 1024,
  maxCompressionRatio: 10_000,
});

const SAFE_RESTORE_LIMITS_MESSAGE = 'Archive exceeds safe restore limits; existing files were preserved.';
const MAX_ARCHIVE_PATH_BYTES = 4_096;
const MAX_ARCHIVE_PATH_SEGMENTS = 256;

interface InternalArchiveEntry extends ZipArchiveEntry {
  normalizedPath: string;
}

type ExistingFilePlan =
  | { exists: false }
  | { exists: true; device: number; inode: number };

interface StagedFilePlan {
  relativePath: string;
  targetPath: string;
  stagedPath: string;
  existing: ExistingFilePlan;
  expandedBytes: number;
}

class ArchiveLimitExceededError extends Error {
  constructor() {
    super(SAFE_RESTORE_LIMITS_MESSAGE);
    this.name = 'ArchiveLimitExceededError';
  }
}

class ArchiveValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ArchiveValidationError';
  }
}

const CRC32_TABLE = buildCrc32Table();

function buildCrc32Table(): Uint32Array {
  const table = new Uint32Array(256);
  for (let index = 0; index < 256; index++) {
    let crc = index;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 1) !== 0 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
    table[index] = crc >>> 0;
  }
  return table;
}

function crc32(data: Buffer): number {
  let crc = 0xffffffff;
  for (let index = 0; index < data.length; index++) {
    const byte = data[index];
    crc = CRC32_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (~crc) >>> 0;
}

function sha256Buffer(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

function toDosDateTime(date: Date): { time: number; date: number } {
  const year = Math.max(1980, date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosTime = (hours << 11) | (minutes << 5) | seconds;
  const dosDate = ((year - 1980) << 9) | (month << 5) | day;
  return { time: dosTime, date: dosDate };
}

function normalizeArchivePath(relativePath: string): string | null {
  const normalized = relativePath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!normalized || normalized.includes('\0')) {
    return null;
  }
  if (/^[A-Za-z]:/.test(normalized)) {
    return null;
  }

  const segments = normalized.split('/').filter(Boolean);
  if (
    segments.length === 0 ||
    segments.length > MAX_ARCHIVE_PATH_SEGMENTS ||
    Buffer.byteLength(normalized, 'utf8') > MAX_ARCHIVE_PATH_BYTES
  ) {
    return null;
  }
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    return null;
  }

  return segments.join('/');
}

function ensureContainedPath(rootAbs: string, candidateAbs: string): void {
  const relative = path.relative(rootAbs, candidateAbs);
  if (relative.length === 0 || (!relative.startsWith('..') && !path.isAbsolute(relative))) {
    return;
  }

  throw new Error(`Refusing to write outside destination root: ${candidateAbs}`);
}

function ensureNoSymlinkAncestors(rootAbs: string, candidateAbs: string): void {
  const relative = path.relative(rootAbs, candidateAbs);
  if (relative.length === 0) {
    return;
  }

  const segments = relative.split(path.sep).filter(Boolean);
  let current = rootAbs;
  for (const segment of segments) {
    current = path.join(current, segment);
    if (!fs.existsSync(current)) {
      break;
    }
    const stat = fs.lstatSync(current);
    if (stat.isSymbolicLink()) {
      throw new Error(`Refusing to extract through symbolic link: ${current}`);
    }
  }
}

function readArchiveEntries(sourceDir: string, rootFolder?: string): InternalArchiveEntry[] {
  const rootAbs = fs.realpathSync(sourceDir);
  const entries: InternalArchiveEntry[] = [];

  function walk(dirAbs: string): void {
    for (const dirent of fs.readdirSync(dirAbs, { withFileTypes: true })) {
      const absPath = path.join(dirAbs, dirent.name);
      const stat = fs.lstatSync(absPath);

      if (stat.isSymbolicLink()) {
        throw new Error(`Refusing to archive symbolic link: ${absPath}`);
      }

      if (dirent.isDirectory()) {
        walk(absPath);
        continue;
      }

      if (!dirent.isFile()) {
        continue;
      }

      const relative = path.relative(rootAbs, absPath).split(path.sep).join('/');
      const archiveRelative = rootFolder ? path.posix.join(rootFolder, relative) : relative;
      const normalizedPath = normalizeArchivePath(archiveRelative);

      if (!normalizedPath) {
        throw new Error(`Unsafe archive path: ${archiveRelative}`);
      }

      entries.push({
        relativePath: archiveRelative,
        normalizedPath,
        data: fs.readFileSync(absPath),
        modifiedAt: stat.mtime
      });
    }
  }

  walk(rootAbs);
  entries.sort((a, b) => a.normalizedPath.localeCompare(b.normalizedPath));
  return entries;
}

function buildZipBuffer(entries: readonly InternalArchiveEntry[]): Buffer {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let localOffset = 0;

  for (const entry of entries) {
    const compressed = deflateRawSync(entry.data);
    const fileName = Buffer.from(entry.normalizedPath, 'utf8');
    const crc = crc32(entry.data);
    const modified = toDosDateTime(entry.modifiedAt ?? new Date());

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(8, 8);
    localHeader.writeUInt16LE(modified.time, 10);
    localHeader.writeUInt16LE(modified.date, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(entry.data.length, 22);
    localHeader.writeUInt16LE(fileName.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, fileName, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(modified.time, 12);
    centralHeader.writeUInt16LE(modified.date, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(entry.data.length, 24);
    centralHeader.writeUInt16LE(fileName.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(localOffset, 42);

    centralParts.push(centralHeader, fileName);

    localOffset += localHeader.length + fileName.length + compressed.length;
  }

  const centralDirectoryOffset = localOffset;
  const centralDirectorySize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirectorySize, 12);
  eocd.writeUInt32LE(centralDirectoryOffset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, ...centralParts, eocd]);
}

export function createZipArchiveFromEntries(
  entries: readonly ZipArchiveEntry[],
  outputPath: string,
  options: ZipArchiveOptions = {}
): ZipArchiveResult {
  if (entries.length === 0) {
    throw new Error('Cannot create an archive with no entries');
  }

  const normalizedEntries = entries.map((entry) => {
    const normalizedPath = normalizeArchivePath(entry.relativePath);
    if (!normalizedPath) {
      throw new Error(`Unsafe archive path: ${entry.relativePath}`);
    }
    return {
      ...entry,
      normalizedPath
    };
  });

  const buffer = buildZipBuffer(normalizedEntries);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, buffer);

  return {
    path: outputPath,
    checksum: sha256Buffer(buffer),
    fileCount: normalizedEntries.length
  };
}

export function createZipArchiveFromDirectory(
  sourceDir: string,
  outputPath: string,
  options: ZipArchiveOptions = {}
): ZipArchiveResult {
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Source directory not found: ${sourceDir}`);
  }

  const rootFolder = options.rootFolder ?? path.basename(path.resolve(sourceDir));
  const entries = readArchiveEntries(sourceDir, rootFolder);
  return createZipArchiveFromEntries(entries, outputPath, { rootFolder });
}

function resolveZipExtractLimits(override: Partial<ZipExtractLimits> = {}): ZipExtractLimits {
  const limits = { ...DEFAULT_ZIP_EXTRACT_LIMITS, ...override };

  for (const key of Object.keys(limits) as Array<keyof ZipExtractLimits>) {
    const value = limits[key];
    const ceiling = MAX_ZIP_EXTRACT_LIMITS[key];
    const valid = key === 'maxCompressionRatio'
      ? Number.isFinite(value) && value > 0 && value <= ceiling
      : Number.isSafeInteger(value) && value > 0 && value <= ceiling;
    if (!valid) {
      throw new Error(`Invalid archive restore limit ${key}; values must be positive and no greater than ${ceiling}.`);
    }
  }

  return limits;
}

function lstatIfPresent(targetPath: string): fs.Stats | undefined {
  try {
    return fs.lstatSync(targetPath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return undefined;
    }
    throw error;
  }
}

function findExistingDirectory(startPath: string): string {
  let current = path.resolve(startPath);
  let currentStat: fs.Stats | undefined;

  while (!currentStat) {
    try {
      currentStat = fs.statSync(current);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
      const parent = path.dirname(current);
      if (parent === current) {
        throw new ArchiveValidationError(`No existing directory can stage archive restore output: ${current}`);
      }
      current = parent;
    }
  }

  if (!currentStat.isDirectory()) {
    throw new ArchiveValidationError(`Archive restore parent is not a directory: ${current}`);
  }
  return current;
}

function preflightDestinationPath(
  destinationRoot: string,
  targetPath: string,
  entryType: 'File' | 'Directory',
  force: boolean
): ExistingFilePlan {
  ensureContainedPath(destinationRoot, targetPath);
  ensureNoSymlinkAncestors(destinationRoot, path.dirname(targetPath));
  ensureNoSymlinkAncestors(destinationRoot, targetPath);

  const rootStat = lstatIfPresent(destinationRoot);
  if (rootStat) {
    const followedRootStat = rootStat.isSymbolicLink() ? fs.statSync(destinationRoot) : rootStat;
    if (!followedRootStat.isDirectory()) {
      throw new ArchiveValidationError(`Destination root is not a directory: ${destinationRoot}`);
    }
  }

  const relative = path.relative(destinationRoot, targetPath);
  const segments = relative.split(path.sep).filter(Boolean);
  let current = destinationRoot;
  for (let index = 0; index < segments.length; index++) {
    current = path.join(current, segments[index]);
    const stat = lstatIfPresent(current);
    if (!stat) {
      return { exists: false };
    }

    const isTarget = index === segments.length - 1;
    if (stat.isSymbolicLink()) {
      throw new ArchiveValidationError(`Refusing to extract through symbolic link: ${current}`);
    }

    if (!isTarget) {
      if (!stat.isDirectory()) {
        throw new ArchiveValidationError(`Destination path ancestor is not a directory: ${current}`);
      }
      continue;
    }

    if (entryType === 'Directory') {
      if (!stat.isDirectory()) {
        throw new ArchiveValidationError(`Archive directory conflicts with an existing file: ${current}`);
      }
      return { exists: false };
    }

    if (stat.isDirectory()) {
      throw new ArchiveValidationError(`Archive file conflicts with an existing directory: ${current}`);
    }
    if (!stat.isFile()) {
      throw new ArchiveValidationError(`Refusing to overwrite a non-file destination: ${current}`);
    }
    if (!force) {
      throw new ArchiveValidationError(`Refusing to overwrite existing file without force: ${current}`);
    }
    return { exists: true, device: stat.dev, inode: stat.ino };
  }

  return { exists: false };
}

function registerArchivePath(
  normalizedPath: string,
  entryType: 'File' | 'Directory',
  pathKinds: Map<string, 'file' | 'directory' | 'implicit-directory'>,
  plannedDirectories: Set<string>
): void {
  const existingKind = pathKinds.get(normalizedPath);
  if (entryType === 'Directory') {
    if (existingKind === 'file' || existingKind === 'directory') {
      throw new ArchiveValidationError(`Duplicate or conflicting archive entry path: ${normalizedPath}`);
    }
    pathKinds.set(normalizedPath, 'directory');
    plannedDirectories.add(normalizedPath);
  } else {
    if (existingKind) {
      throw new ArchiveValidationError(`Duplicate or conflicting archive entry path: ${normalizedPath}`);
    }
    pathKinds.set(normalizedPath, 'file');
  }

  const segments = normalizedPath.split('/');
  let parentPath = '';
  for (let index = 0; index < segments.length - 1; index++) {
    parentPath = parentPath ? `${parentPath}/${segments[index]}` : segments[index];
    const parentKind = pathKinds.get(parentPath);
    if (parentKind === 'file') {
      throw new ArchiveValidationError(`Archive file conflicts with an entry beneath it: ${parentPath}`);
    }
    if (!parentKind) {
      pathKinds.set(parentPath, 'implicit-directory');
    }
    plannedDirectories.add(parentPath);
  }
}

function createExpandedOutputLimiter(
  limits: ZipExtractLimits,
  byteCount: { file: number; total: number },
  isDirectory: boolean
): Transform {
  return new Transform({
    transform(chunk: Buffer, _encoding: BufferEncoding, callback) {
      const bytes = chunk.length;
      if (isDirectory && bytes > 0) {
        callback(new ArchiveValidationError('Archive directory entry contains expanded data.'));
        return;
      }
      if (bytes > limits.maxFileBytes - byteCount.file || bytes > limits.maxTotalBytes - byteCount.total) {
        callback(new ArchiveLimitExceededError());
        return;
      }

      byteCount.file += bytes;
      byteCount.total += bytes;
      callback(null, chunk);
    },
  });
}

function ensureExternalDirectoryChain(directoryPath: string, createdDirectories: string[]): void {
  const stat = lstatIfPresent(directoryPath);
  if (stat) {
    if (stat.isSymbolicLink()) {
      if (!fs.statSync(directoryPath).isDirectory()) {
        throw new ArchiveValidationError(`Destination parent is not a directory: ${directoryPath}`);
      }
      return;
    }
    if (!stat.isDirectory()) {
      throw new ArchiveValidationError(`Destination parent is not a directory: ${directoryPath}`);
    }
    return;
  }

  const parent = path.dirname(directoryPath);
  if (parent !== directoryPath) {
    ensureExternalDirectoryChain(parent, createdDirectories);
  }
  try {
    fs.mkdirSync(directoryPath);
    createdDirectories.push(directoryPath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
      throw error;
    }
    const createdStat = lstatIfPresent(directoryPath);
    if (
      !createdStat ||
      (!createdStat.isDirectory() &&
        (!createdStat.isSymbolicLink() || !fs.statSync(directoryPath).isDirectory()))
    ) {
      throw error;
    }
  }
}

function ensureDestinationRoot(destinationRoot: string, createdDirectories: string[]): void {
  const parent = path.dirname(destinationRoot);
  if (parent !== destinationRoot) {
    ensureExternalDirectoryChain(parent, createdDirectories);
  }

  const rootStat = lstatIfPresent(destinationRoot);
  if (rootStat) {
    const followedRootStat = rootStat.isSymbolicLink() ? fs.statSync(destinationRoot) : rootStat;
    if (!followedRootStat.isDirectory()) {
      throw new ArchiveValidationError(`Destination root is not a directory: ${destinationRoot}`);
    }
    return;
  }

  fs.mkdirSync(destinationRoot);
  createdDirectories.push(destinationRoot);
}

function ensureDestinationSubdirectory(
  destinationRoot: string,
  directoryPath: string,
  createdDirectories: string[]
): void {
  ensureNoSymlinkAncestors(destinationRoot, directoryPath);
  const stat = lstatIfPresent(directoryPath);
  if (stat) {
    if (stat.isSymbolicLink()) {
      throw new ArchiveValidationError(`Refusing to extract through symbolic link: ${directoryPath}`);
    }
    if (!stat.isDirectory()) {
      throw new ArchiveValidationError(`Destination path is not a directory: ${directoryPath}`);
    }
    return;
  }

  fs.mkdirSync(directoryPath);
  createdDirectories.push(directoryPath);
}

function sameFileIdentity(
  stat: fs.Stats | undefined,
  identity: { device: number; inode: number }
): boolean {
  return Boolean(stat && stat.isFile() && stat.dev === identity.device && stat.ino === identity.inode);
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function extractZipArchiveSafely(
  zipPath: string,
  destinationDir: string,
  options: ZipExtractOptions = {}
): Promise<ZipExtractResult> {
  if (!fs.existsSync(zipPath)) {
    throw new Error(`Archive not found: ${zipPath}`);
  }

  const limits = resolveZipExtractLimits(options.limits);
  const destinationRoot = path.resolve(destinationDir);
  let stagingRoot = '';
  let parser: unzipper.ParseStream | undefined;
  let archiveInput: fs.ReadStream | undefined;
  let inputLimiter: Transform | undefined;
  let inputPipelinePromise: Promise<void> | undefined;
  let inputPipelineError: unknown;
  let activeEntry: unzipper.Entry | undefined;
  let phase = 'staging setup';
  let restoreFailure: Error | undefined;
  let retainStaging = false;
  let result: ZipExtractResult | undefined;
  const createdDirectories: string[] = [];
  const installedFiles: Array<{ targetPath: string; identity: { device: number; inode: number } }> = [];
  const replacedFiles: Array<{
    targetPath: string;
    backupPath: string;
    identity: { device: number; inode: number };
  }> = [];

  const rollbackCommit = (): string[] => {
    const errors: string[] = [];
    for (const installed of installedFiles.slice().reverse()) {
      try {
        const current = lstatIfPresent(installed.targetPath);
        if (!current) {
          continue;
        }
        if (!sameFileIdentity(current, installed.identity)) {
          errors.push(`refused to remove a destination changed after install: ${installed.targetPath}`);
          continue;
        }
        fs.unlinkSync(installed.targetPath);
      } catch (error) {
        errors.push(`${installed.targetPath}: ${errorMessage(error)}`);
      }
    }

    for (const replaced of replacedFiles.slice().reverse()) {
      try {
        const backup = lstatIfPresent(replaced.backupPath);
        if (!sameFileIdentity(backup, replaced.identity)) {
          errors.push(`replacement backup is unavailable: ${replaced.backupPath}`);
          continue;
        }
        if (lstatIfPresent(replaced.targetPath)) {
          errors.push(`refused to overwrite a destination created after rollback began: ${replaced.targetPath}`);
          continue;
        }
        fs.renameSync(replaced.backupPath, replaced.targetPath);
      } catch (error) {
        errors.push(`${replaced.targetPath}: ${errorMessage(error)}`);
      }
    }

    for (const directoryPath of createdDirectories.slice().reverse()) {
      try {
        fs.rmdirSync(directoryPath);
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if (code !== 'ENOENT' && code !== 'ENOTEMPTY' && code !== 'EEXIST') {
          errors.push(`${directoryPath}: ${errorMessage(error)}`);
        }
      }
    }
    return errors;
  };

  let extracted = 0;
  let directories = 0;

  try {
    const existingParent = findExistingDirectory(path.dirname(destinationRoot));
    stagingRoot = fs.mkdtempSync(path.join(existingParent, '.augx-archive-restore-'));
    const stagedFiles: StagedFilePlan[] = [];
    const plannedDirectories = new Set<string>();
    const pathKinds = new Map<string, 'file' | 'directory' | 'implicit-directory'>();
    const expandedBytes = { file: 0, total: 0 };
    let entryCount = 0;
    let declaredTotalBytes = 0;
    let archiveBytes = 0;

    parser = unzipper.Parse({ forceStream: true });
    parser.on('error', () => undefined);
    archiveInput = fs.createReadStream(zipPath);
    inputLimiter = new Transform({
      transform(chunk: Buffer, _encoding: BufferEncoding, callback) {
        if (chunk.length > limits.maxArchiveBytes - archiveBytes) {
          callback(new ArchiveLimitExceededError());
          return;
        }
        archiveBytes += chunk.length;
        callback(null, chunk);
      },
    });
    inputPipelinePromise = pipeline(archiveInput, inputLimiter, parser).catch((error: unknown) => {
      inputPipelineError = error;
      if (parser && !parser.destroyed) {
        parser.destroy(error instanceof Error ? error : new Error(String(error)));
      }
    });

    for await (const entry of parser) {
      activeEntry = entry;
      phase = 'preflight';
      entryCount++;
      if (entryCount > limits.maxEntries) {
        throw new ArchiveLimitExceededError();
      }

      const normalized = normalizeArchivePath(entry.path);
      if (!normalized) {
        throw new ArchiveValidationError(`Unsafe archive entry path: ${entry.path}`);
      }
      if (entry.type !== 'Directory' && entry.type !== 'File') {
        throw new ArchiveValidationError(`Unsupported archive entry type: ${entry.type}`);
      }

      registerArchivePath(normalized, entry.type, pathKinds, plannedDirectories);
      const targetPath = path.resolve(destinationRoot, normalized);
      const existing = preflightDestinationPath(destinationRoot, targetPath, entry.type, options.force === true);

      const vars = entry.vars as unzipper.Entry['vars'] & { uncompressedSize?: number };
      const declaredExpandedBytes = vars.uncompressedSize;
      const declaredCompressedBytes = vars.compressedSize;
      if (declaredExpandedBytes === undefined || !Number.isSafeInteger(declaredExpandedBytes) || declaredExpandedBytes < 0) {
        throw new ArchiveLimitExceededError();
      }
      if (
        declaredExpandedBytes > limits.maxFileBytes ||
        declaredExpandedBytes > limits.maxTotalBytes - declaredTotalBytes
      ) {
        throw new ArchiveLimitExceededError();
      }
      if (
        declaredExpandedBytes > 0 &&
        declaredCompressedBytes > 0 &&
        declaredExpandedBytes / declaredCompressedBytes > limits.maxCompressionRatio
      ) {
        throw new ArchiveLimitExceededError();
      }
      declaredTotalBytes += declaredExpandedBytes;

      phase = 'staging write';
      expandedBytes.file = 0;
      if (entry.type === 'Directory') {
        await pipeline(entry, createExpandedOutputLimiter(limits, expandedBytes, true), new Writable({
          write(_chunk, _encoding, callback) {
            callback();
          },
        }));
        directories++;
      } else {
        const stagedPath = path.join(stagingRoot, 'files', ...normalized.split('/'));
        ensureContainedPath(stagingRoot, stagedPath);
        fs.mkdirSync(path.dirname(stagedPath), { recursive: true });
        ensureNoSymlinkAncestors(stagingRoot, path.dirname(stagedPath));
        await pipeline(
          entry,
          createExpandedOutputLimiter(limits, expandedBytes, false),
          fs.createWriteStream(stagedPath, { flags: 'wx' })
        );
        stagedFiles.push({
          relativePath: normalized,
          targetPath,
          stagedPath,
          existing,
          expandedBytes: expandedBytes.file,
        });
        extracted++;
      }
      activeEntry = undefined;
      phase = 'archive read';
    }

    await inputPipelinePromise;
    if (inputPipelineError) {
      throw inputPipelineError;
    }

    phase = 'commit';
    ensureDestinationRoot(destinationRoot, createdDirectories);
    const orderedDirectories = Array.from(plannedDirectories).sort((a, b) => {
      const depth = a.split('/').length - b.split('/').length;
      return depth === 0 ? a.localeCompare(b) : depth;
    });
    for (const relativeDirectory of orderedDirectories) {
      const directoryPath = path.resolve(destinationRoot, relativeDirectory);
      ensureContainedPath(destinationRoot, directoryPath);
      ensureDestinationSubdirectory(destinationRoot, directoryPath, createdDirectories);
    }

    for (const [index, file] of stagedFiles.entries()) {
      ensureContainedPath(destinationRoot, file.targetPath);
      ensureNoSymlinkAncestors(destinationRoot, path.dirname(file.targetPath));
      const current = lstatIfPresent(file.targetPath);
      if (file.existing.exists) {
        if (!sameFileIdentity(current, { device: file.existing.device, inode: file.existing.inode })) {
          throw new ArchiveValidationError(`Destination changed after archive restore preflight: ${file.targetPath}`);
        }
        const backupPath = path.join(stagingRoot, 'backups', String(index));
        fs.mkdirSync(path.dirname(backupPath), { recursive: true });
        fs.renameSync(file.targetPath, backupPath);
        replacedFiles.push({
          targetPath: file.targetPath,
          backupPath,
          identity: { device: file.existing.device, inode: file.existing.inode },
        });
      } else if (current) {
        throw new ArchiveValidationError(`Destination changed after archive restore preflight: ${file.targetPath}`);
      }

      const stagedStat = fs.lstatSync(file.stagedPath);
      if (!stagedStat.isFile() || stagedStat.size !== file.expandedBytes) {
        throw new ArchiveValidationError(`Staged archive output changed before commit: ${file.relativePath}`);
      }
      const identity = { device: stagedStat.dev, inode: stagedStat.ino };
      fs.renameSync(file.stagedPath, file.targetPath);
      installedFiles.push({ targetPath: file.targetPath, identity });
    }

    result = { extracted, directories };
  } catch (error) {
    if (phase === 'commit') {
      const rollbackErrors = rollbackCommit();
      if (rollbackErrors.length > 0) {
        retainStaging = true;
        restoreFailure = new Error(
          `Archive restore failed during commit: ${errorMessage(error)}. Rollback errors: ${rollbackErrors.join('; ')}. Recovery staging was retained at ${stagingRoot}.`
        );
      } else {
        restoreFailure = new Error(`Archive restore failed during commit: ${errorMessage(error)}`);
      }
    } else if (error instanceof ArchiveLimitExceededError || error instanceof ArchiveValidationError) {
      restoreFailure = error;
    } else {
      restoreFailure = new Error(`Archive restore failed during ${phase}: ${errorMessage(error)}`);
    }
  } finally {
    if (restoreFailure) {
      if (activeEntry && !activeEntry.destroyed) {
        activeEntry.destroy();
      }
      archiveInput?.destroy();
      inputLimiter?.destroy();
      if (parser && !parser.destroyed) {
        parser.destroy();
      }
    }
    if (inputPipelinePromise) {
      await inputPipelinePromise;
    }
    if (stagingRoot && !retainStaging) {
      try {
        fs.rmSync(stagingRoot, { recursive: true, force: true });
      } catch (error) {
        const cleanupFailure = `Archive restore failed during staging cleanup: ${errorMessage(error)}`;
        restoreFailure = restoreFailure
          ? new Error(`${errorMessage(restoreFailure)} ${cleanupFailure}`)
          : new Error(cleanupFailure);
      }
    }
  }

  if (restoreFailure) {
    throw restoreFailure;
  }
  if (!result) {
    throw new Error('Archive restore ended without a result.');
  }
  return result;
}

export function checksumFile(filePath: string): string {
  return sha256Buffer(fs.readFileSync(filePath));
}

