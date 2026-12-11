import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';

export type CoordinationManifest = Record<string, any>;
export type CoordinationManifestUpdater<T> = (manifest: CoordinationManifest) => T;

const LOCK_TIMEOUT_MS = 10000;
const LOCK_RETRY_MS = 20;
const WAIT_SIGNAL = new Int32Array(new SharedArrayBuffer(4));

interface LockOwner {
  pid: number;
  token: string;
  startedAt: string;
}

export class CoordinationManifestPersistenceError extends Error {
  constructor() {
    super('Could not persist the coordination manifest.');
    this.name = 'CoordinationManifestPersistenceError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class CoordinationManifestLockTimeoutError extends Error {
  readonly ownerPid?: number;

  constructor(ownerPid?: number) {
    super(ownerPid
      ? `Timed out waiting for the coordination manifest lock held by process ${ownerPid}.`
      : 'Timed out waiting for the coordination manifest lock.');
    this.name = 'CoordinationManifestLockTimeoutError';
    this.ownerPid = ownerPid;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function readLockOwner(lockPath: string): LockOwner | undefined {
  try {
    const owner: unknown = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    if (isRecord(owner) && typeof owner.pid === 'number' && typeof owner.token === 'string') {
      return owner as unknown as LockOwner;
    }
  } catch {
    // The owner record may not have been written yet or the lock may have gone away.
  }
  return undefined;
}

function acquireLock(lockPath: string, timeoutMs = LOCK_TIMEOUT_MS): () => void {
  const token = randomBytes(16).toString('hex');
  const owner: LockOwner = { pid: process.pid, token, startedAt: new Date().toISOString() };
  const deadline = Date.now() + timeoutMs;

  const maxAttempts = Math.ceil(timeoutMs / LOCK_RETRY_MS) + 1;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let descriptor: number | undefined;
    try {
      descriptor = fs.openSync(lockPath, 'wx', 0o600);
      fs.writeSync(descriptor, `${JSON.stringify(owner)}\n`, undefined, 'utf-8');
      fs.fsyncSync(descriptor);
      fs.closeSync(descriptor);
      descriptor = undefined;
      return () => {
        const currentOwner = readLockOwner(lockPath);
        if (!currentOwner || currentOwner.token !== token) return;
        try {
          fs.unlinkSync(lockPath);
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
            throw new CoordinationManifestPersistenceError();
          }
        }
      };
    } catch (error) {
      if (descriptor !== undefined) {
        try {
          fs.closeSync(descriptor);
        } catch {
          // Preserve the lock creation error.
        }
        try {
          fs.unlinkSync(lockPath);
        } catch {
          // The lock path may not have been created.
        }
      }

      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
        throw new CoordinationManifestPersistenceError();
      }
      if (Date.now() >= deadline) {
        throw new CoordinationManifestLockTimeoutError(readLockOwner(lockPath)?.pid);
      }
      Atomics.wait(WAIT_SIGNAL, 0, 0, LOCK_RETRY_MS);
    }
  }
  throw new CoordinationManifestLockTimeoutError(readLockOwner(lockPath)?.pid);
}

function readCurrentManifest(targetPath: string, createIfMissing: boolean, initialManifest: CoordinationManifest): CoordinationManifest {
  if (!fs.existsSync(targetPath)) {
    if (!createIfMissing) {
      throw new Error(`Coordination manifest not found at ${targetPath}`);
    }
    return { ...initialManifest };
  }

  const value: unknown = JSON.parse(fs.readFileSync(targetPath, 'utf-8').replace(/^\uFEFF/, ''));
  if (!isRecord(value)) {
    throw new Error('Invalid coordination manifest structure');
  }
  return value as CoordinationManifest;
}

function atomicReplace(targetPath: string, manifest: CoordinationManifest): void {
  const directory = path.dirname(targetPath);
  const tempPath = path.join(
    directory,
    `.${path.basename(targetPath)}.${process.pid}.${randomBytes(8).toString('hex')}.tmp`
  );
  const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
  let mode = 0o666;
  try {
    mode = fs.statSync(targetPath).mode & 0o777;
  } catch {
    // Use the normal umask-derived mode when this is the first write.
  }

  let descriptor: number | undefined;
  try {
    descriptor = fs.openSync(tempPath, 'wx', mode);
    fs.writeFileSync(descriptor, serialized, 'utf-8');
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    fs.renameSync(tempPath, targetPath);
  } catch {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the persistence failure.
      }
    }
    try {
      fs.unlinkSync(tempPath);
    } catch {
      // The temp file may not have been created or may already have been renamed.
    }
    throw new CoordinationManifestPersistenceError();
  }
}

/**
 * Apply a coordination update under a cross-process lock. The target is read
 * only after the lock is held, so the updater always receives the latest data.
 */
export function updateCoordinationManifestSync<T>(
  manifestPath: string,
  updater: CoordinationManifestUpdater<T>,
  options: { createIfMissing?: boolean; initialManifest?: CoordinationManifest; lockTimeoutMs?: number } = {}
): T {
  const targetPath = path.resolve(manifestPath);
  const directory = path.dirname(targetPath);
  if (options.createIfMissing) {
    fs.mkdirSync(directory, { recursive: true });
  } else if (!fs.existsSync(targetPath)) {
    throw new Error(`Coordination manifest not found at ${targetPath}`);
  }

  const release = acquireLock(`${targetPath}.lock`, options.lockTimeoutMs);
  let failed = false;
  let failure: unknown;
  let result: T;
  try {
    const manifest = readCurrentManifest(targetPath, options.createIfMissing === true, options.initialManifest ?? {});
    result = updater(manifest);
    atomicReplace(targetPath, manifest);
  } catch (error) {
    failed = true;
    failure = error;
  } finally {
    try {
      release();
    } catch (error) {
      if (!failed) {
        failed = true;
        failure = error;
      }
    }
  }
  if (failed) throw failure;
  return result!;
}
