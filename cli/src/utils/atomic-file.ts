import { createHash, randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';

const TEMP_FILE_ATTEMPTS = 5;

export interface AtomicFileSnapshot {
  exists: boolean;
  kind?: 'file' | 'symlink';
  device?: number;
  inode?: number;
  mode?: number;
  hash?: string;
  bytes?: Buffer;
  linkTarget?: string;
}

export interface AtomicFileChange {
  targetPath: string;
  contents: string | Buffer;
  expectedSnapshot?: AtomicFileSnapshot;
}

export interface AtomicFileTransactionEntryReport {
  targetPath: string;
  operation: 'pending' | 'staged' | 'promoted' | 'restored' | 'committed' | 'unresolved';
  state: 'old' | 'new' | 'changed' | 'unknown';
  backupPath?: string;
  stagedPath?: string;
}

export interface AtomicFileTransactionReport {
  phase: 'staging' | 'promotion' | 'verification' | 'rollback' | 'cleanup';
  failedTargetPath?: string;
  errorCode?: string;
  entries: AtomicFileTransactionEntryReport[];
  recoveryPaths: string[];
}

export class AtomicFileTransactionError extends Error {
  constructor(readonly report: AtomicFileTransactionReport) {
    super(`Atomic file transaction failed during ${report.phase}.`);
    this.name = 'AtomicFileTransactionError';
  }
}

interface TemporaryFile {
  path: string;
  snapshot: AtomicFileSnapshot;
}

interface TransactionEntry {
  targetPath: string;
  contents: Buffer;
  before: AtomicFileSnapshot;
  afterHash: string;
  operation: AtomicFileTransactionEntryReport['operation'];
  staged?: TemporaryFile;
  stagedOutput?: AtomicFileSnapshot;
  backup?: TemporaryFile;
}

class FileOperationError extends Error {
  constructor(
    readonly phase: AtomicFileTransactionReport['phase'],
    readonly targetPath: string,
    readonly code?: string,
    readonly recoveryPaths: string[] = [],
    message = 'Filesystem operation failed.'
  ) {
    super(message);
    this.name = 'FileOperationError';
  }
}

/**
 * Write a complete file beside its destination, then replace the destination
 * with a same-filesystem rename. A failed staging or rename leaves the prior
 * destination in place.
 */
export function writeFileAtomicallySync(targetPath: string, contents: string): void {
  const directory = path.dirname(targetPath);
  let mode = 0o666;
  try {
    mode = fs.statSync(targetPath).mode & 0o777;
  } catch {
    // Use the normal umask-derived mode for a new destination.
  }

  let temporaryPath: string | undefined;
  let descriptor: number | undefined;
  let ownsTemporaryFile = false;

  try {
    for (let attempt = 0; attempt < TEMP_FILE_ATTEMPTS; attempt += 1) {
      const candidate = path.join(
        directory,
        `.${path.basename(targetPath)}.${process.pid}.${randomBytes(8).toString('hex')}.tmp`
      );

      try {
        descriptor = fs.openSync(candidate, 'wx', mode);
        temporaryPath = candidate;
        ownsTemporaryFile = true;
        break;
      } catch (error) {
        if (
          (error as NodeJS.ErrnoException).code === 'EEXIST' &&
          attempt + 1 < TEMP_FILE_ATTEMPTS
        ) {
          continue;
        }
        throw error;
      }
    }

    if (descriptor === undefined || temporaryPath === undefined) {
      throw new Error('Could not create a unique temporary file.');
    }

    fs.writeFileSync(descriptor, contents, 'utf-8');
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    fs.renameSync(temporaryPath, targetPath);
    ownsTemporaryFile = false;
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the original write or replacement failure.
      }
    }
    if (ownsTemporaryFile && temporaryPath !== undefined) {
      try {
        fs.unlinkSync(temporaryPath);
      } catch {
        // Preserve the original failure if cleanup is also unavailable.
      }
    }
    throw error;
  }
}

/** Read exact file bytes and identity for preflight-to-commit race checks. */
export function readAtomicFileSnapshotSync(targetPath: string): AtomicFileSnapshot {
  let stat: fs.Stats;
  try {
    stat = fs.lstatSync(targetPath);
  } catch (error) {
    if (errorCode(error) === 'ENOENT') {
      return { exists: false };
    }
    throw error;
  }

  if (!stat.isFile() && !stat.isSymbolicLink()) {
    throw new Error('Export destination is not a regular file.');
  }

  const linkTarget = stat.isSymbolicLink() ? fs.readlinkSync(targetPath) : undefined;
  const bytes = fs.readFileSync(targetPath);
  const modeStat = stat.isSymbolicLink() ? fs.statSync(targetPath) : stat;
  const hash = linkTarget === undefined
    ? hashBytes(bytes)
    : hashBytes(Buffer.from(`symlink\0${linkTarget}`, 'utf-8'));

  return {
    exists: true,
    kind: linkTarget === undefined ? 'file' : 'symlink',
    device: stat.dev,
    inode: stat.ino,
    mode: modeStat.mode & 0o777,
    hash,
    bytes,
    ...(linkTarget === undefined ? {} : { linkTarget }),
  };
}

/**
 * Stage every changed output and its prior state before promoting any target.
 * A failed promotion attempts reverse-order rollback and retains exact recovery
 * files if the previous state cannot be verified.
 */
export function writeFilesAtomicallySync(changes: AtomicFileChange[]): void {
  if (changes.length === 0) {
    return;
  }

  const entries: TransactionEntry[] = [];
  const createdDirectories: string[] = [];
  const createdDirectorySet = new Set<string>();
  let currentPhase: AtomicFileTransactionReport['phase'] = 'staging';
  let currentTargetPath: string | undefined;
  let originalError: FileOperationError | undefined;

  try {
    const seenTargets = new Set<string>();
    for (const change of changes) {
      currentTargetPath = change.targetPath;
      const normalizedPath = path.resolve(change.targetPath);
      if (seenTargets.has(normalizedPath)) {
        throw new FileOperationError(
          'verification',
          change.targetPath,
          undefined,
          [],
          'Duplicate transaction target.'
        );
      }
      seenTargets.add(normalizedPath);

      const before = readAtomicFileSnapshotSync(change.targetPath);
      if (
        change.expectedSnapshot &&
        !sameSnapshotIdentity(before, change.expectedSnapshot)
      ) {
        throw new FileOperationError(
          'verification',
          change.targetPath,
          'ESTALE',
          [],
          'Target changed after preflight.'
        );
      }

      const contents = Buffer.isBuffer(change.contents)
        ? Buffer.from(change.contents)
        : Buffer.from(change.contents, 'utf-8');
      entries.push({
        targetPath: change.targetPath,
        contents,
        before,
        afterHash: hashBytes(contents),
        operation: 'pending',
      });
    }

    for (const entry of entries) {
      currentTargetPath = entry.targetPath;
      ensureParentDirectory(path.dirname(entry.targetPath), createdDirectories, createdDirectorySet);

      if (entry.before.exists) {
        if (entry.before.kind === 'symlink') {
          entry.backup = stageSymlink(entry.targetPath, entry.before.linkTarget!);
        } else {
          entry.backup = stageFile(
            entry.targetPath,
            entry.before.bytes!,
            entry.before.mode ?? 0o666,
            'backup'
          );
        }
      }

      entry.staged = stageFile(
        entry.targetPath,
        entry.contents,
        entry.before.exists ? entry.before.mode ?? 0o666 : 0o666,
        'stage'
      );
      entry.stagedOutput = entry.staged.snapshot;
      entry.operation = 'staged';
    }

    currentPhase = 'verification';
    for (const entry of entries) {
      currentTargetPath = entry.targetPath;
      const current = readAtomicFileSnapshotSync(entry.targetPath);
      if (!sameSnapshotIdentity(current, entry.before)) {
        throw new FileOperationError(
          'verification',
          entry.targetPath,
          'ESTALE',
          [],
          'Target changed after staging.'
        );
      }
    }

    currentPhase = 'promotion';
    for (const entry of entries) {
      currentTargetPath = entry.targetPath;
      const current = readAtomicFileSnapshotSync(entry.targetPath);
      if (!sameSnapshotIdentity(current, entry.before)) {
        throw new FileOperationError(
          'verification',
          entry.targetPath,
          'ESTALE',
          [],
          'Target changed before promotion.'
        );
      }

      fs.renameSync(entry.staged!.path, entry.targetPath);
      entry.staged = undefined;
      entry.operation = 'promoted';
      if (!matchesStagedOutput(entry)) {
        throw new FileOperationError(
          'verification',
          entry.targetPath,
          'EIO',
          [],
          'Promoted output did not match its staged bytes.'
        );
      }
    }

    currentPhase = 'verification';
    for (const entry of entries) {
      currentTargetPath = entry.targetPath;
      if (!matchesStagedOutput(entry)) {
        throw new FileOperationError(
          'verification',
          entry.targetPath,
          'EIO',
          [],
          'Final output verification failed.'
        );
      }
      entry.operation = 'committed';
    }
  } catch (error) {
    originalError = error instanceof FileOperationError
      ? error
      : new FileOperationError(
          currentPhase,
          currentTargetPath ?? changes[0].targetPath,
          errorCode(error)
        );
  }

  if (originalError) {
    const rollbackErrors: string[] = [];
    if (originalError.phase === 'promotion' || originalError.phase === 'verification') {
      currentPhase = 'rollback';
      for (const entry of entries.slice().reverse()) {
        try {
          const current = readAtomicFileSnapshotSync(entry.targetPath);
          if (sameSnapshotContent(current, entry.before)) {
            if (entry.operation === 'promoted' || entry.operation === 'committed') {
              entry.operation = 'restored';
            }
            continue;
          }
          if (!matchesStagedOutput(entry)) {
            entry.operation = 'unresolved';
            rollbackErrors.push(entry.targetPath);
            continue;
          }

          if (entry.before.exists) {
            if (!entry.backup || !isTemporaryFileIntact(entry.backup)) {
              entry.operation = 'unresolved';
              rollbackErrors.push(entry.backup?.path ?? entry.targetPath);
              continue;
            }
            fs.renameSync(entry.backup.path, entry.targetPath);
            entry.backup = undefined;
          } else {
            fs.unlinkSync(entry.targetPath);
          }

          const restored = readAtomicFileSnapshotSync(entry.targetPath);
          if (!sameSnapshotContent(restored, entry.before)) {
            entry.operation = 'unresolved';
            rollbackErrors.push(entry.targetPath);
            continue;
          }
          entry.operation = 'restored';
        } catch {
          entry.operation = 'unresolved';
          rollbackErrors.push(entry.backup?.path ?? entry.targetPath);
        }
      }
    }

    const states = collectEntryStates(entries);
    const allOld = states.every((entry) => entry.state === 'old');
    const recoveryPaths = [...originalError.recoveryPaths];

    if (allOld) {
      const cleanupErrors = cleanupTemporaryFiles(entries);
      cleanupCreatedDirectories(createdDirectories, cleanupErrors);
      recoveryPaths.push(...cleanupErrors);
    } else {
      recoveryPaths.push(...rollbackErrors);
      recoveryPaths.push(...existingTemporaryPaths(entries));
    }

    const report: AtomicFileTransactionReport = {
      phase: rollbackErrors.length > 0
        ? 'rollback'
        : cleanupPhase(originalError.phase, allOld, recoveryPaths),
      failedTargetPath: originalError.targetPath,
      ...(originalError.code ? { errorCode: originalError.code } : {}),
      entries: collectEntryStates(entries),
      recoveryPaths: Array.from(new Set(recoveryPaths)),
    };
    throw new AtomicFileTransactionError(report);
  }

  const cleanupErrors = cleanupTemporaryFiles(entries);
  if (cleanupErrors.length > 0) {
    const report: AtomicFileTransactionReport = {
      phase: 'cleanup',
      failedTargetPath: entries.find((entry) =>
        entry.backup && cleanupErrors.includes(entry.backup.path)
      )?.targetPath ?? entries[0].targetPath,
      entries: collectEntryStates(entries),
      recoveryPaths: cleanupErrors,
    };
    throw new AtomicFileTransactionError(report);
  }
}

function hashBytes(bytes: Buffer): string {
  return createHash('sha256').update(bytes).digest('hex');
}

function errorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return undefined;
  }
  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
}

function sameSnapshotIdentity(
  left: AtomicFileSnapshot,
  right: AtomicFileSnapshot
): boolean {
  return sameSnapshotContent(left, right) &&
    (!left.exists || (
      left.device === right.device &&
      left.inode === right.inode
    ));
}

function sameSnapshotContent(
  left: AtomicFileSnapshot,
  right: AtomicFileSnapshot
): boolean {
  if (!left.exists || !right.exists) {
    return left.exists === right.exists;
  }
  return left.kind === right.kind &&
    left.hash === right.hash &&
    left.mode === right.mode &&
    left.linkTarget === right.linkTarget;
}

function stageFile(
  targetPath: string,
  contents: Buffer,
  mode: number,
  role: 'backup' | 'stage'
): TemporaryFile {
  let temporaryPath: string | undefined;
  let descriptor: number | undefined;
  let ownsTemporaryFile = false;

  try {
    for (let attempt = 0; attempt < TEMP_FILE_ATTEMPTS; attempt += 1) {
      const candidate = temporaryPathFor(targetPath, role);
      try {
        descriptor = fs.openSync(candidate, 'wx', mode);
        temporaryPath = candidate;
        ownsTemporaryFile = true;
        break;
      } catch (error) {
        if (errorCode(error) === 'EEXIST' && attempt + 1 < TEMP_FILE_ATTEMPTS) {
          continue;
        }
        throw error;
      }
    }

    if (descriptor === undefined || temporaryPath === undefined) {
      throw new Error('Could not create a unique temporary file.');
    }

    fs.writeFileSync(descriptor, contents);
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    return { path: temporaryPath, snapshot: readAtomicFileSnapshotSync(temporaryPath) };
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Keep the original staging error.
      }
    }
    const recoveryPaths: string[] = [];
    if (ownsTemporaryFile && temporaryPath !== undefined) {
      try {
        fs.unlinkSync(temporaryPath);
      } catch {
        recoveryPaths.push(temporaryPath);
      }
    }
    throw new FileOperationError(
      'staging',
      targetPath,
      errorCode(error),
      recoveryPaths
    );
  }
}

function stageSymlink(targetPath: string, linkTarget: string): TemporaryFile {
  let temporaryPath: string | undefined;
  try {
    for (let attempt = 0; attempt < TEMP_FILE_ATTEMPTS; attempt += 1) {
      const candidate = temporaryPathFor(targetPath, 'backup');
      try {
        fs.symlinkSync(linkTarget, candidate, 'file');
        temporaryPath = candidate;
        break;
      } catch (error) {
        if (errorCode(error) === 'EEXIST' && attempt + 1 < TEMP_FILE_ATTEMPTS) {
          continue;
        }
        throw error;
      }
    }
    if (temporaryPath === undefined) {
      throw new Error('Could not create a unique symlink backup.');
    }
    return { path: temporaryPath, snapshot: readAtomicFileSnapshotSync(temporaryPath) };
  } catch (error) {
    const recoveryPaths: string[] = [];
    if (temporaryPath !== undefined) {
      try {
        fs.unlinkSync(temporaryPath);
      } catch {
        recoveryPaths.push(temporaryPath);
      }
    }
    throw new FileOperationError('staging', targetPath, errorCode(error), recoveryPaths);
  }
}

function temporaryPathFor(targetPath: string, role: 'backup' | 'stage'): string {
  return path.join(
    path.dirname(targetPath),
    `.${path.basename(targetPath)}.${process.pid}.${randomBytes(8).toString('hex')}.${role}.tmp`
  );
}

function matchesStagedOutput(entry: TransactionEntry): boolean {
  if (!entry.stagedOutput) {
    return false;
  }
  try {
    const current = readAtomicFileSnapshotSync(entry.targetPath);
    return current.exists &&
      current.kind === 'file' &&
      current.hash === entry.afterHash &&
      current.mode === entry.stagedOutput.mode &&
      current.device === entry.stagedOutput.device &&
      current.inode === entry.stagedOutput.inode;
  } catch {
    return false;
  }
}

function isTemporaryFileIntact(temporary: TemporaryFile): boolean {
  try {
    const current = readAtomicFileSnapshotSync(temporary.path);
    return sameSnapshotIdentity(current, temporary.snapshot);
  } catch {
    return false;
  }
}

function ensureParentDirectory(
  directoryPath: string,
  createdDirectories: string[],
  createdDirectorySet: Set<string>
): void {
  const missing: string[] = [];
  let current = path.resolve(directoryPath);
  while (true) {
    try {
      const stat = fs.statSync(current);
      if (!stat.isDirectory()) {
        throw new Error('Destination parent is not a directory.');
      }
      break;
    } catch (error) {
      if (errorCode(error) !== 'ENOENT') {
        throw error;
      }
      missing.push(current);
      const parent = path.dirname(current);
      if (parent === current) {
        throw error;
      }
      current = parent;
    }
  }

  fs.mkdirSync(directoryPath, { recursive: true });
  for (const created of missing) {
    if (!createdDirectorySet.has(created)) {
      createdDirectorySet.add(created);
      createdDirectories.push(created);
    }
  }
}

function collectEntryStates(entries: TransactionEntry[]): AtomicFileTransactionEntryReport[] {
  return entries.map((entry) => {
    let state: AtomicFileTransactionEntryReport['state'] = 'unknown';
    try {
      const current = readAtomicFileSnapshotSync(entry.targetPath);
      if (sameSnapshotContent(current, entry.before)) {
        state = 'old';
      } else if (matchesStagedOutput(entry)) {
        state = 'new';
      } else {
        state = 'changed';
      }
    } catch {
      state = 'unknown';
    }
    return {
      targetPath: entry.targetPath,
      operation: entry.operation,
      state,
      ...(entry.backup ? { backupPath: entry.backup.path } : {}),
      ...(entry.staged ? { stagedPath: entry.staged.path } : {}),
    };
  });
}

function cleanupTemporaryFiles(entries: TransactionEntry[]): string[] {
  const errors: string[] = [];
  for (const entry of entries) {
    for (const temporary of [entry.staged, entry.backup]) {
      if (!temporary) {
        continue;
      }
      try {
        try {
          fs.lstatSync(temporary.path);
        } catch (error) {
          if (errorCode(error) === 'ENOENT') {
            continue;
          }
          throw error;
        }
        if (!isTemporaryFileIntact(temporary)) {
          errors.push(temporary.path);
          continue;
        }
        fs.unlinkSync(temporary.path);
      } catch {
        errors.push(temporary.path);
      }
    }
  }
  return errors;
}

function cleanupCreatedDirectories(directoryPaths: string[], errors: string[]): void {
  for (const directoryPath of directoryPaths) {
    try {
      fs.rmdirSync(directoryPath);
    } catch (error) {
      const code = errorCode(error);
      if (code !== 'ENOENT' && code !== 'ENOTEMPTY' && code !== 'EEXIST') {
        errors.push(directoryPath);
      }
    }
  }
}

function existingTemporaryPaths(entries: TransactionEntry[]): string[] {
  const paths: string[] = [];
  for (const entry of entries) {
    for (const temporary of [entry.staged, entry.backup]) {
      if (!temporary) {
        continue;
      }
      try {
        fs.lstatSync(temporary.path);
        paths.push(temporary.path);
      } catch (error) {
        if (errorCode(error) !== 'ENOENT') {
          paths.push(temporary.path);
        }
      }
    }
  }
  return paths;
}

function cleanupPhase(
  failedPhase: AtomicFileTransactionReport['phase'],
  allOld: boolean,
  recoveryPaths: string[]
): AtomicFileTransactionReport['phase'] {
  return recoveryPaths.length > 0 && allOld ? 'cleanup' : failedPhase;
}
