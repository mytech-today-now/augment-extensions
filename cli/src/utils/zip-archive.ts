import * as fs from 'fs';
import * as path from 'path';
import { createHash, randomUUID, type Hash } from 'crypto';
import { finished, pipeline } from 'stream/promises';
import { Readable, Transform, Writable } from 'stream';
import { createDeflateRaw } from 'zlib';
import * as unzipper from 'unzipper';

export interface ZipArchiveEntry {
  relativePath: string;
  data: Buffer;
  modifiedAt?: Date;
}

export interface ZipArchiveOptions {
  rootFolder?: string;
  /** Prepare the output directory after source preflight and before archive output begins. */
  prepareOutputDirectory?: () => void | Promise<void>;
  /** Validate the output directory immediately before creating or publishing archive files. */
  validateOutputDirectory?: () => void;
  /** Skip recursive output-directory creation when a caller has already created it safely. */
  createOutputDirectory?: boolean;
}

export interface ZipArchiveCreateLimits {
  maxArchiveBytes: number;
  maxEntries: number;
  maxFileBytes: number;
  maxTotalBytes: number;
  maxCompressionRatio: number;
}

export interface ZipArchiveResult {
  path: string;
  checksum: string;
  fileCount: number;
}

export interface ZipExtractOptions {
  force?: boolean;
  dryRun?: boolean;
  limits?: Partial<ZipExtractLimits>;
  beforeCommit?: (plan: ZipExtractPlan) => void | Promise<void>;
}

export interface ZipExtractConflict {
  path: string;
  reason: string;
  replaceable: boolean;
}

export interface ZipExtractPlan {
  conflicts: ZipExtractConflict[];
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
  conflicts?: ZipExtractConflict[];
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

/** Default creation limits are kept equal to lifecycle restore defaults. */
export const DEFAULT_ZIP_CREATE_LIMITS: Readonly<ZipArchiveCreateLimits> = Object.freeze({
  maxArchiveBytes: DEFAULT_ZIP_EXTRACT_LIMITS.maxArchiveBytes,
  maxEntries: DEFAULT_ZIP_EXTRACT_LIMITS.maxEntries,
  maxFileBytes: DEFAULT_ZIP_EXTRACT_LIMITS.maxFileBytes,
  maxTotalBytes: DEFAULT_ZIP_EXTRACT_LIMITS.maxTotalBytes,
  maxCompressionRatio: DEFAULT_ZIP_EXTRACT_LIMITS.maxCompressionRatio,
});

/** Maximum chunk size used while reading, compressing, and copying ZIP data. */
export const ZIP_STREAM_CHUNK_BYTES = 64 * 1024;

const SAFE_RESTORE_LIMITS_MESSAGE = 'Archive exceeds safe restore limits; existing files were preserved.';
const SAFE_CREATE_LIMITS_MESSAGE = 'Archive exceeds safe creation limits; the previous archive was preserved.';
const MAX_ARCHIVE_PATH_BYTES = 4_096;
const MAX_ARCHIVE_PATH_SEGMENTS = 256;

interface InternalArchiveEntry {
  relativePath: string;
  normalizedPath: string;
  modifiedAt?: Date;
  source: { kind: 'buffer'; data: Buffer } | { kind: 'file'; path: string };
}

interface ArchiveByteCounter {
  total: number;
}

export class ZipArchiveCreationLimitError extends Error {
  constructor() {
    super(SAFE_CREATE_LIMITS_MESSAGE);
    this.name = 'ZipArchiveCreationLimitError';
  }
}

type ExistingFilePlan =
  | { exists: false; conflict?: ZipExtractConflict }
  | { exists: true; device: number; inode: number; conflict?: ZipExtractConflict };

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

function updateCrc32(crc: number, data: Buffer): number {
  for (let index = 0; index < data.length; index++) {
    const byte = data[index];
    crc = CRC32_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return crc >>> 0;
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

async function readArchiveEntries(sourceDir: string, rootFolder?: string): Promise<InternalArchiveEntry[]> {
  const rootAbs = await fs.promises.realpath(sourceDir);
  const entries: InternalArchiveEntry[] = [];
  let totalBytes = 0;

  async function walk(dirAbs: string): Promise<void> {
    const directory = await fs.promises.opendir(dirAbs);
    for await (const dirent of directory) {
      const absPath = path.join(dirAbs, dirent.name);
      const stat = await fs.promises.lstat(absPath);

      if (stat.isSymbolicLink()) {
        throw new Error(`Refusing to archive symbolic link: ${absPath}`);
      }

      if (stat.isDirectory()) {
        await walk(absPath);
        continue;
      }

      if (!stat.isFile()) {
        continue;
      }

      if (
        entries.length >= DEFAULT_ZIP_CREATE_LIMITS.maxEntries ||
        stat.size > DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes ||
        stat.size > DEFAULT_ZIP_CREATE_LIMITS.maxTotalBytes - totalBytes
      ) {
        throw new ZipArchiveCreationLimitError();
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
        modifiedAt: stat.mtime,
        source: { kind: 'file', path: absPath },
      });
      totalBytes += stat.size;
    }
  }

  await walk(rootAbs);
  entries.sort((a, b) => a.normalizedPath.localeCompare(b.normalizedPath));
  return entries;
}

function writeStreamChunk(stream: Writable, chunk: Buffer): Promise<void> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const cleanup = (): void => {
      stream.removeListener('error', onError);
    };
    const settle = (error?: Error | null): void => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    };
    const onError = (error: Error): void => settle(error);

    stream.once('error', onError);
    try {
      stream.write(chunk, (error?: Error | null) => settle(error));
    } catch (error) {
      settle(error instanceof Error ? error : new Error('Archive stream write failed.'));
    }
  });
}

class ZipArchiveByteWriter {
  bytesWritten = 0;

  constructor(
    private readonly stream: Writable,
    private readonly maxBytes?: number,
    private readonly hash?: Hash
  ) {}

  async write(chunk: Buffer): Promise<void> {
    if (this.maxBytes !== undefined && chunk.length > this.maxBytes - this.bytesWritten) {
      throw new ZipArchiveCreationLimitError();
    }
    await writeStreamChunk(this.stream, chunk);
    this.hash?.update(chunk);
    this.bytesWritten += chunk.length;
  }
}

function createArchiveSink(writer: ZipArchiveByteWriter): Writable {
  return new Writable({
    write(chunk: Buffer, _encoding, callback) {
      void writer.write(chunk).then(
        () => callback(),
        (error: unknown) => callback(error instanceof Error ? error : new Error('Archive stream write failed.'))
      );
    },
  });
}

function createEntryCrcCounter(totalBytes: ArchiveByteCounter): {
  stream: Transform;
  getFileBytes: () => number;
  getCrc32: () => number;
} {
  let fileBytes = 0;
  let crc = 0xffffffff;
  const stream = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      const data = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      if (
        data.length > DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes - fileBytes ||
        data.length > DEFAULT_ZIP_CREATE_LIMITS.maxTotalBytes - totalBytes.total
      ) {
        callback(new ZipArchiveCreationLimitError());
        return;
      }
      fileBytes += data.length;
      totalBytes.total += data.length;
      crc = updateCrc32(crc, data);
      callback(null, data);
    },
  });

  return {
    stream,
    getFileBytes: () => fileBytes,
    getCrc32: () => (~crc) >>> 0,
  };
}

function createEntrySource(entry: InternalArchiveEntry): Readable {
  if (entry.source.kind === 'file') {
    return fs.createReadStream(entry.source.path, { highWaterMark: ZIP_STREAM_CHUNK_BYTES });
  }

  const data = entry.source.data;
  function* chunks(): Generator<Buffer> {
    for (let offset = 0; offset < data.length; offset += ZIP_STREAM_CHUNK_BYTES) {
      yield data.subarray(offset, offset + ZIP_STREAM_CHUNK_BYTES);
    }
  }

  return Readable.from(chunks(), { objectMode: false, highWaterMark: ZIP_STREAM_CHUNK_BYTES });
}

async function finishWritable(stream: Writable): Promise<void> {
  const completion = finished(stream);
  stream.end();
  await completion;
}

async function discardWritable(stream: Writable | undefined): Promise<void> {
  if (!stream) {
    return;
  }
  if (!stream.destroyed && !stream.writableFinished) {
    stream.destroy();
  }
  await finished(stream).catch(() => undefined);
}

async function removeTemporaryFile(filePath: string): Promise<void> {
  try {
    await fs.promises.unlink(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error;
    }
  }
}

function makeLocalFileHeader(
  fileName: Buffer,
  modified: { time: number; date: number },
  values: { crc: number; compressedBytes: number; expandedBytes: number }
): Buffer {
  const localHeader = Buffer.alloc(30);
  localHeader.writeUInt32LE(0x04034b50, 0);
  localHeader.writeUInt16LE(20, 4);
  localHeader.writeUInt16LE(0x0800, 6);
  localHeader.writeUInt16LE(8, 8);
  localHeader.writeUInt16LE(modified.time, 10);
  localHeader.writeUInt16LE(modified.date, 12);
  localHeader.writeUInt32LE(values.crc, 14);
  localHeader.writeUInt32LE(values.compressedBytes, 18);
  localHeader.writeUInt32LE(values.expandedBytes, 22);
  localHeader.writeUInt16LE(fileName.length, 26);
  localHeader.writeUInt16LE(0, 28);
  return localHeader;
}

function makeCentralDirectoryHeader(
  fileName: Buffer,
  modified: { time: number; date: number },
  values: { crc: number; compressedBytes: number; expandedBytes: number; localOffset: number }
): Buffer {
  const centralHeader = Buffer.alloc(46);
  centralHeader.writeUInt32LE(0x02014b50, 0);
  centralHeader.writeUInt16LE(20, 4);
  centralHeader.writeUInt16LE(20, 6);
  centralHeader.writeUInt16LE(0x0800, 8);
  centralHeader.writeUInt16LE(8, 10);
  centralHeader.writeUInt16LE(modified.time, 12);
  centralHeader.writeUInt16LE(modified.date, 14);
  centralHeader.writeUInt32LE(values.crc, 16);
  centralHeader.writeUInt32LE(values.compressedBytes, 20);
  centralHeader.writeUInt32LE(values.expandedBytes, 24);
  centralHeader.writeUInt16LE(fileName.length, 28);
  centralHeader.writeUInt16LE(0, 30);
  centralHeader.writeUInt16LE(0, 32);
  centralHeader.writeUInt16LE(0, 34);
  centralHeader.writeUInt16LE(0, 36);
  centralHeader.writeUInt32LE(0, 38);
  centralHeader.writeUInt32LE(values.localOffset, 42);
  return centralHeader;
}

async function writeArchiveEntry(
  entry: InternalArchiveEntry,
  archiveWriter: ZipArchiveByteWriter,
  centralWriter: ZipArchiveByteWriter,
  totalBytes: ArchiveByteCounter,
  compressedTempPath: string,
  validateOutputDirectory?: () => void
): Promise<void> {
  const fileName = Buffer.from(entry.normalizedPath, 'utf8');
  const modified = toDosDateTime(entry.modifiedAt ?? new Date());
  if (fileName.length > 0xffff) {
    throw new ZipArchiveCreationLimitError();
  }

  const crcCounter = createEntryCrcCounter(totalBytes);
  let compressedStream: Writable | undefined;
  try {
    validateOutputDirectory?.();
    compressedStream = createArchiveFileStream(compressedTempPath);
    const compressedWriter = new ZipArchiveByteWriter(compressedStream);
    await pipeline(
      createEntrySource(entry),
      crcCounter.stream,
      createDeflateRaw({ chunkSize: ZIP_STREAM_CHUNK_BYTES }),
      createArchiveSink(compressedWriter)
    );
    await finishWritable(compressedStream);

    const compressedBytes = compressedWriter.bytesWritten;
    const expandedBytes = crcCounter.getFileBytes();
    if (
      compressedBytes > 0xffff_ffff ||
      expandedBytes > 0xffff_ffff ||
      expandedBytes / Math.max(compressedBytes, 1) > DEFAULT_ZIP_CREATE_LIMITS.maxCompressionRatio
    ) {
      throw new ZipArchiveCreationLimitError();
    }

    const localOffset = archiveWriter.bytesWritten;
    if (localOffset > 0xffff_ffff) {
      throw new ZipArchiveCreationLimitError();
    }
    await archiveWriter.write(
      makeLocalFileHeader(fileName, modified, {
        crc: crcCounter.getCrc32(),
        compressedBytes,
        expandedBytes,
      })
    );
    await archiveWriter.write(fileName);
    await copyTemporaryFile(compressedTempPath, archiveWriter);

    await centralWriter.write(
      makeCentralDirectoryHeader(fileName, modified, {
        crc: crcCounter.getCrc32(),
        compressedBytes,
        expandedBytes,
        localOffset,
      })
    );
    await centralWriter.write(fileName);
    await removeTemporaryFile(compressedTempPath);
  } finally {
    await discardWritable(compressedStream);
    try {
      validateOutputDirectory?.();
      await removeTemporaryFile(compressedTempPath);
    } catch {
      // Do not clean up through a destination whose path became unsafe.
    }
  }
}

async function copyTemporaryFile(
  sourcePath: string,
  archiveWriter: ZipArchiveByteWriter
): Promise<void> {
  await pipeline(
    fs.createReadStream(sourcePath, { highWaterMark: ZIP_STREAM_CHUNK_BYTES }),
    createArchiveSink(archiveWriter)
  );
}

function createArchiveFileStream(filePath: string): Writable {
  const stream = fs.createWriteStream(filePath, {
    flags: 'wx',
    highWaterMark: ZIP_STREAM_CHUNK_BYTES,
  });
  stream.on('error', () => undefined);
  return stream;
}

async function writeZipArchive(
  entries: readonly InternalArchiveEntry[],
  outputPath: string,
  options: Pick<ZipArchiveOptions, 'prepareOutputDirectory' | 'validateOutputDirectory' | 'createOutputDirectory'> = {}
): Promise<ZipArchiveResult> {
  if (entries.length === 0) {
    throw new Error('Cannot create an archive with no entries');
  }
  if (entries.length > DEFAULT_ZIP_CREATE_LIMITS.maxEntries) {
    throw new ZipArchiveCreationLimitError();
  }

  const outputDirectory = path.dirname(outputPath);
  const temporaryPrefix = `.${path.basename(outputPath)}.augx-${randomUUID()}`;
  const archiveTempPath = path.join(outputDirectory, `${temporaryPrefix}.zip.tmp`);
  const centralTempPath = path.join(outputDirectory, `${temporaryPrefix}.central.tmp`);
  const compressedTempPath = path.join(outputDirectory, `${temporaryPrefix}.entry.tmp`);
  const archiveHash = createHash('sha256');
  let archiveStream: Writable | undefined;
  let centralStream: Writable | undefined;
  let published = false;

  await options.prepareOutputDirectory?.();
  options.validateOutputDirectory?.();
  if (options.createOutputDirectory !== false) {
    await fs.promises.mkdir(outputDirectory, { recursive: true });
  }
  options.validateOutputDirectory?.();
  try {
    options.validateOutputDirectory?.();
    archiveStream = createArchiveFileStream(archiveTempPath);
    options.validateOutputDirectory?.();
    centralStream = createArchiveFileStream(centralTempPath);
    const archiveWriter = new ZipArchiveByteWriter(
      archiveStream,
      DEFAULT_ZIP_CREATE_LIMITS.maxArchiveBytes,
      archiveHash
    );
    const centralWriter = new ZipArchiveByteWriter(centralStream);
    const totalBytes: ArchiveByteCounter = { total: 0 };

    for (const entry of entries) {
      await writeArchiveEntry(
        entry,
        archiveWriter,
        centralWriter,
        totalBytes,
        compressedTempPath,
        options.validateOutputDirectory
      );
    }

    await finishWritable(centralStream);
    const centralDirectoryOffset = archiveWriter.bytesWritten;
    if (centralDirectoryOffset > 0xffff_ffff || centralWriter.bytesWritten > 0xffff_ffff) {
      throw new ZipArchiveCreationLimitError();
    }
    await copyTemporaryFile(centralTempPath, archiveWriter);

    const endOfCentralDirectory = Buffer.alloc(22);
    endOfCentralDirectory.writeUInt32LE(0x06054b50, 0);
    endOfCentralDirectory.writeUInt16LE(0, 4);
    endOfCentralDirectory.writeUInt16LE(0, 6);
    endOfCentralDirectory.writeUInt16LE(entries.length, 8);
    endOfCentralDirectory.writeUInt16LE(entries.length, 10);
    endOfCentralDirectory.writeUInt32LE(centralWriter.bytesWritten, 12);
    endOfCentralDirectory.writeUInt32LE(centralDirectoryOffset, 16);
    endOfCentralDirectory.writeUInt16LE(0, 20);
    await archiveWriter.write(endOfCentralDirectory);

    await finishWritable(archiveStream);
    const checksum = archiveHash.digest('hex');
    options.validateOutputDirectory?.();
    await removeTemporaryFile(centralTempPath);
    options.validateOutputDirectory?.();
    await fs.promises.rename(archiveTempPath, outputPath);
    published = true;

    return {
      path: outputPath,
      checksum,
      fileCount: entries.length,
    };
  } finally {
    await discardWritable(archiveStream);
    await discardWritable(centralStream);
    if (!published) {
      try {
        options.validateOutputDirectory?.();
        await removeTemporaryFile(archiveTempPath);
      } catch {
        // Do not clean up through a destination whose path became unsafe.
      }
    }
    try {
      options.validateOutputDirectory?.();
      await removeTemporaryFile(centralTempPath);
      await removeTemporaryFile(compressedTempPath);
    } catch {
      // Do not clean up through a destination whose path became unsafe.
    }
  }
}

export async function createZipArchiveFromEntries(
  entries: readonly ZipArchiveEntry[],
  outputPath: string,
  options: ZipArchiveOptions = {}
): Promise<ZipArchiveResult> {
  if (entries.length === 0) {
    throw new Error('Cannot create an archive with no entries');
  }
  if (entries.length > DEFAULT_ZIP_CREATE_LIMITS.maxEntries) {
    throw new ZipArchiveCreationLimitError();
  }

  let totalBytes = 0;
  const normalizedEntries = entries.map((entry) => {
    const normalizedPath = normalizeArchivePath(entry.relativePath);
    if (!normalizedPath) {
      throw new Error(`Unsafe archive path: ${entry.relativePath}`);
    }
    if (!Buffer.isBuffer(entry.data)) {
      throw new TypeError('Archive entry data must be a Buffer.');
    }
    if (
      entry.data.length > DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes ||
      entry.data.length > DEFAULT_ZIP_CREATE_LIMITS.maxTotalBytes - totalBytes
    ) {
      throw new ZipArchiveCreationLimitError();
    }
    totalBytes += entry.data.length;
    return {
      relativePath: entry.relativePath,
      normalizedPath,
      modifiedAt: entry.modifiedAt,
      source: { kind: 'buffer' as const, data: entry.data },
    };
  });

  return writeZipArchive(normalizedEntries, outputPath, options);
}

export async function createZipArchiveFromDirectory(
  sourceDir: string,
  outputPath: string,
  options: ZipArchiveOptions = {}
): Promise<ZipArchiveResult> {
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Source directory not found: ${sourceDir}`);
  }

  const rootFolder = options.rootFolder ?? path.basename(path.resolve(sourceDir));
  const entries = await readArchiveEntries(sourceDir, rootFolder);
  return writeZipArchive(entries, outputPath, options);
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
  force: boolean,
  dryRun: boolean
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
  const conflictPath = (candidate: string): string =>
    path.relative(destinationRoot, candidate).split(path.sep).join('/');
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
        if (dryRun) {
          return {
            exists: false,
            conflict: {
              path: conflictPath(current),
              reason: 'an existing file blocks an archive path beneath it',
              replaceable: false,
            },
          };
        }
        throw new ArchiveValidationError(`Destination path ancestor is not a directory: ${current}`);
      }
      continue;
    }

    if (entryType === 'Directory') {
      if (!stat.isDirectory()) {
        if (dryRun) {
          return {
            exists: false,
            conflict: {
              path: conflictPath(current),
              reason: 'the archive needs a directory where a file already exists',
              replaceable: false,
            },
          };
        }
        throw new ArchiveValidationError(`Archive directory conflicts with an existing file: ${current}`);
      }
      return { exists: false };
    }

    if (stat.isDirectory()) {
      if (dryRun) {
        return {
          exists: false,
          conflict: {
            path: conflictPath(current),
            reason: 'the archive needs a file where a directory already exists',
            replaceable: false,
          },
        };
      }
      throw new ArchiveValidationError(`Archive file conflicts with an existing directory: ${current}`);
    }
    if (!stat.isFile()) {
      if (dryRun) {
        return {
          exists: false,
          conflict: {
            path: conflictPath(current),
            reason: 'the destination is not a regular file',
            replaceable: false,
          },
        };
      }
      throw new ArchiveValidationError(`Refusing to overwrite a non-file destination: ${current}`);
    }
    if (!force && !dryRun) {
      throw new ArchiveValidationError(`Refusing to overwrite existing file without force: ${current}`);
    }
    return {
      exists: true,
      device: stat.dev,
      inode: stat.ino,
      conflict: {
        path: conflictPath(current),
        reason: 'an existing file will be replaced',
        replaceable: true,
      },
    };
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
  const conflictsByPath = new Map<string, ZipExtractConflict>();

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
      const existing = preflightDestinationPath(
        destinationRoot,
        targetPath,
        entry.type,
        options.force === true,
        options.dryRun === true
      );
      if (existing.conflict) {
        conflictsByPath.set(existing.conflict.path, existing.conflict);
      }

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

    const conflicts = Array.from(conflictsByPath.values()).sort((left, right) => left.path.localeCompare(right.path));
    if (options.dryRun) {
      result = { extracted, directories, conflicts };
    } else {
      phase = 'before commit';
      await options.beforeCommit?.({ conflicts });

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
    }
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

