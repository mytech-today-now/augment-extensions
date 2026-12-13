import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as os from 'os';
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
  hostname: string;
}

interface FileIdentity {
  dev: bigint;
  ino: bigint;
}

type OwnerLiveness = 'alive' | 'dead' | 'unknown';
type RecoveryResult = 'recovered' | 'changed' | 'owner-present' | 'owner-unknown' | 'marker-exists' | 'unsupported';

export class CoordinationManifestPersistenceError extends Error {
  constructor() {
    super('Could not persist the coordination manifest.');
    this.name = 'CoordinationManifestPersistenceError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class CoordinationManifestLockTimeoutError extends Error {
  readonly ownerPid?: number;
  readonly lockPath: string;

  constructor(lockPath: string, ownerPid?: number, reason = 'The owner record could not be validated.') {
    const owner = ownerPid ? ` Recorded owner PID: ${ownerPid}.` : '';
    super(
      `Timed out waiting for the coordination manifest lock at ${lockPath}.${owner} ${reason} ` +
      `The lock was left untouched. To recover manually, stop all Augx writers for this project on every host that ` +
      `can access it, back up the manifest and lock, and inspect the lock plus matching .recovery-* marker. Remove ` +
      `only the stale lock and its matching marker after ownership is confirmed; if either is ambiguous, leave it in ` +
      `place and ask an administrator to inspect. Do not delete by age alone.`
    );
    this.name = 'CoordinationManifestLockTimeoutError';
    this.ownerPid = ownerPid;
    this.lockPath = lockPath;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isIsoTimestamp(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const timestamp = new Date(value);
  return Number.isFinite(timestamp.getTime()) && timestamp.toISOString() === value;
}

function isValidHostname(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 255 && value.trim() === value;
}

function readLockOwner(lockPath: string): LockOwner | undefined {
  try {
    if (!fs.lstatSync(lockPath).isFile()) return undefined;
    const owner: unknown = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    if (
      isRecord(owner) &&
      typeof owner.pid === 'number' &&
      Number.isSafeInteger(owner.pid) &&
      owner.pid > 0 &&
      typeof owner.token === 'string' &&
      /^[a-f0-9]{32}$/.test(owner.token) &&
      isIsoTimestamp(owner.startedAt) &&
      isValidHostname(owner.hostname)
    ) {
      return {
        pid: owner.pid,
        token: owner.token,
        startedAt: owner.startedAt,
        hostname: owner.hostname
      };
    }
  } catch {
    // The owner record may not have been written yet or the lock may have gone away.
  }
  return undefined;
}

function sameLockOwner(current: LockOwner | undefined, expected: LockOwner): boolean {
  if (!current) return false;
  return current.pid === expected.pid &&
    current.token === expected.token &&
    current.startedAt === expected.startedAt &&
    current.hostname === expected.hostname;
}

function readFileIdentity(filePath: string): FileIdentity | undefined {
  try {
    const stats = fs.lstatSync(filePath, { bigint: true });
    if (!stats.isFile() || stats.ino === 0n) return undefined;
    return { dev: stats.dev, ino: stats.ino };
  } catch {
    return undefined;
  }
}

function sameFileIdentity(leftPath: string, rightPath: string): boolean {
  const left = readFileIdentity(leftPath);
  const right = readFileIdentity(rightPath);
  return Boolean(left && right && left.dev === right.dev && left.ino === right.ino);
}

function getOwnerLiveness(owner: LockOwner): OwnerLiveness {
  if (owner.hostname !== os.hostname()) return 'unknown';
  try {
    process.kill(owner.pid, 0);
    // An occupied PID is treated as live, including a PID that may have been reused.
    return 'alive';
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ESRCH') return 'dead';
    return 'unknown';
  }
}

function tryRecoverStaleLock(lockPath: string, owner: LockOwner): RecoveryResult {
  if (!sameLockOwner(readLockOwner(lockPath), owner)) return 'changed';
  const initialLiveness = getOwnerLiveness(owner);
  if (initialLiveness === 'alive') return 'owner-present';
  if (initialLiveness !== 'dead') return 'owner-unknown';

  const recoveryPath = `${lockPath}.recovery-${owner.token}`;
  try {
    fs.linkSync(lockPath, recoveryPath);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') return 'changed';
    if (code === 'EEXIST') return 'marker-exists';
    return 'unsupported';
  }

  const recoveryIdentity = readFileIdentity(recoveryPath);
  let result: RecoveryResult = 'changed';
  let lockRemoved = false;
  try {
    if (
      !recoveryIdentity ||
      !sameFileIdentity(lockPath, recoveryPath) ||
      !sameLockOwner(readLockOwner(lockPath), owner) ||
      !sameLockOwner(readLockOwner(recoveryPath), owner)
    ) {
      result = 'changed';
    } else {
      const confirmedLiveness = getOwnerLiveness(owner);
      if (confirmedLiveness === 'alive') {
        result = 'owner-present';
      } else if (confirmedLiveness !== 'dead') {
        result = 'owner-unknown';
      } else if (
        sameFileIdentity(lockPath, recoveryPath) &&
        sameLockOwner(readLockOwner(lockPath), owner)
      ) {
        try {
          fs.unlinkSync(lockPath);
          lockRemoved = true;
          result = 'recovered';
        } catch (error) {
          result = (error as NodeJS.ErrnoException).code === 'ENOENT' ? 'changed' : 'unsupported';
        }
      }
    }
  } finally {
    const markerIdentity = readFileIdentity(recoveryPath);
    if (
      recoveryIdentity &&
      markerIdentity &&
      recoveryIdentity.dev === markerIdentity.dev &&
      recoveryIdentity.ino === markerIdentity.ino &&
      sameLockOwner(readLockOwner(recoveryPath), owner)
    ) {
      try {
        fs.unlinkSync(recoveryPath);
      } catch {
        // A leftover marker is ambiguous and will cause later writers to fail closed.
      }
    }
  }

  return lockRemoved ? 'recovered' : result;
}

function acquireLock(lockPath: string, timeoutMs = LOCK_TIMEOUT_MS): () => void {
  const token = randomBytes(16).toString('hex');
  const owner: LockOwner = {
    pid: process.pid,
    token,
    startedAt: new Date().toISOString(),
    hostname: os.hostname()
  };
  const deadline = process.hrtime.bigint() + BigInt(timeoutMs) * 1_000_000n;

  let lastOwnerPid: number | undefined;
  let lastReason = 'The owner record could not be validated.';
  for (;;) {
    let descriptor: number | undefined;
    try {
      descriptor = fs.openSync(lockPath, 'wx', 0o600);
      fs.writeSync(descriptor, `${JSON.stringify(owner)}\n`, undefined, 'utf-8');
      fs.fsyncSync(descriptor);
      fs.closeSync(descriptor);
      descriptor = undefined;
      return () => {
        const currentOwner = readLockOwner(lockPath);
        if (!sameLockOwner(currentOwner, owner)) return;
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

      const currentOwner = readLockOwner(lockPath);
      lastOwnerPid = currentOwner?.pid;
      if (!currentOwner) {
        lastReason = 'The lock owner record is missing or invalid.';
      } else if (currentOwner.hostname !== os.hostname()) {
        lastReason = 'The lock owner is recorded on another host.';
      } else {
        const liveness = getOwnerLiveness(currentOwner);
        if (liveness === 'alive') {
          lastReason = 'The recorded PID is present or may have been reused.';
        } else if (liveness === 'unknown') {
          lastReason = 'The operating system could not confirm whether the owner process is absent.';
        } else {
          const recovery = tryRecoverStaleLock(lockPath, currentOwner);
          if (recovery === 'recovered' || recovery === 'changed') continue;
          if (recovery === 'owner-present') {
            lastReason = 'The recorded PID became present or may have been reused during recovery.';
          } else if (recovery === 'owner-unknown') {
            lastReason = 'The operating system could not reconfirm that the owner process is absent.';
          } else if (recovery === 'marker-exists') {
            lastReason = 'A recovery marker already exists, so recovery may be active or interrupted.';
          } else {
            lastReason = 'The filesystem could not establish safe exclusive recovery.';
          }
        }
      }

      if (process.hrtime.bigint() >= deadline) {
        throw new CoordinationManifestLockTimeoutError(lockPath, lastOwnerPid, lastReason);
      }
      Atomics.wait(WAIT_SIGNAL, 0, 0, LOCK_RETRY_MS);
    }
  }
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
