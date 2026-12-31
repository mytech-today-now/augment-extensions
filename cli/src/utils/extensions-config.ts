import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import semver from 'semver';

export interface LinkedModuleRecord {
  name: string;
  version: string;
  type?: string;
  description?: string;
  pinnedAt?: string;
  [key: string]: unknown;
}

export interface ExtensionsConfig {
  version?: string;
  modules: LinkedModuleRecord[];
  settings?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface LoadedExtensionsConfig {
  exists: boolean;
  valid: boolean;
  config: ExtensionsConfig;
  error?: string;
}

export interface ExtensionsConfigTransaction {
  readonly configPath: string;
  readonly loaded: LoadedExtensionsConfig;
  readonly initialContents?: string;
  commit(config: ExtensionsConfig): void;
  replaceContents(contents: string): void;
  restoreIfCurrent(expectedContents: string | undefined, replacementContents: string): boolean;
}

export interface ExtensionsConfigTransactionOptions {
  lockTimeoutMs?: number;
}

export class ExtensionsConfigTransactionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ExtensionsConfigTransactionError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

interface ExtensionsConfigLockOwner {
  pid: number;
  token: string;
  startedAt: string;
}

const EXTENSIONS_CONFIG_LOCK_TIMEOUT_MS = 10_000;
const EXTENSIONS_CONFIG_LOCK_RETRY_MS = 20;
const EXTENSIONS_CONFIG_LOCK_WAIT = new Int32Array(new SharedArrayBuffer(4));
const EXTENSIONS_CONFIG_RENAME_RETRY_CODES = new Set(['EACCES', 'EBUSY', 'EPERM']);
const EXTENSIONS_CONFIG_RENAME_MAX_RETRIES = 5;
const EXTENSIONS_CONFIG_RENAME_RETRY_MS = 25;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateExtensionsConfig(value: unknown): { config?: ExtensionsConfig; error?: string } {
  if (!isRecord(value)) {
    return { error: 'expected object in .augment/extensions.json' };
  }

  if (value.version !== undefined && typeof value.version !== 'string') {
    return { error: 'config version must be a string when present' };
  }

  if (value.settings !== undefined && !isRecord(value.settings)) {
    return { error: 'config settings must be an object when present' };
  }

  if (!Array.isArray(value.modules)) {
    return { error: 'expected modules array in .augment/extensions.json' };
  }

  for (const [index, module] of value.modules.entries()) {
    const recordNumber = index + 1;
    if (!isRecord(module)) {
      return { error: `invalid module record ${recordNumber}: expected an object` };
    }

    if (typeof module.name !== 'string' || module.name.trim() === '') {
      return { error: `invalid module record ${recordNumber}: name must be a nonempty string` };
    }

    if (typeof module.version !== 'string' || module.version.trim() === '') {
      return { error: `invalid module record ${recordNumber}: version must be a nonempty string` };
    }

    if (module.type !== undefined && typeof module.type !== 'string') {
      return { error: `invalid module record ${recordNumber}: type must be a string when present` };
    }

    if (module.description !== undefined && typeof module.description !== 'string') {
      return { error: `invalid module record ${recordNumber}: description must be a string when present` };
    }

    if (
      module.pinnedAt !== undefined &&
      (typeof module.pinnedAt !== 'string' || module.pinnedAt.trim() === '')
    ) {
      return { error: `invalid module record ${recordNumber}: pinnedAt must be a nonempty string when present` };
    }
  }

  return {
    config: {
      ...value,
      modules: value.modules as LinkedModuleRecord[]
    }
  };
}

/**
 * Resolve the nearest linked-module manifest without crossing a Git repository boundary.
 */
export function resolveExtensionsProjectRoot(startDirectory: string = process.cwd()): string {
  const resolvedStart = path.resolve(startDirectory);
  let currentDirectory = resolvedStart;
  let reachedBoundary = false;

  while (!reachedBoundary) {
    if (fs.existsSync(path.join(currentDirectory, '.augment', 'extensions.json'))) {
      return currentDirectory;
    }

    const parentDirectory = path.dirname(currentDirectory);
    reachedBoundary =
      parentDirectory === currentDirectory ||
      fs.existsSync(path.join(currentDirectory, '.git'));
    if (!reachedBoundary) currentDirectory = parentDirectory;
  }

  return resolvedStart;
}

export function getExtensionsConfigPath(projectRoot: string = process.cwd()): string {
  return path.join(resolveExtensionsProjectRoot(projectRoot), '.augment', 'extensions.json');
}

function readExtensionsConfig(configPath: string): { loaded: LoadedExtensionsConfig; contents?: string } {
  if (!fs.existsSync(configPath)) {
    return {
      loaded: {
        exists: false,
        valid: true,
        config: { modules: [] }
      }
    };
  }

  try {
    const contents = fs.readFileSync(configPath, 'utf-8');
    const parsed: unknown = JSON.parse(contents);
    const validation = validateExtensionsConfig(parsed);
    if (!validation.config) {
      return {
        contents,
        loaded: {
          exists: true,
          valid: false,
          config: { modules: [] },
          error: validation.error
        }
      };
    }

    return {
      contents,
      loaded: {
        exists: true,
        valid: true,
        config: validation.config
      }
    };
  } catch (error) {
    return {
      loaded: {
        exists: true,
        valid: false,
        config: { modules: [] },
        error: error instanceof SyntaxError
          ? 'invalid JSON in .augment/extensions.json'
          : error instanceof Error ? error.message : String(error)
      }
    };
  }
}

export function loadExtensionsConfig(projectRoot: string = process.cwd()): LoadedExtensionsConfig {
  return readExtensionsConfig(getExtensionsConfigPath(projectRoot)).loaded;
}

function readExtensionsConfigLockOwner(lockPath: string): ExtensionsConfigLockOwner | undefined {
  try {
    const owner: unknown = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    if (
      typeof owner === 'object' && owner !== null && !Array.isArray(owner) &&
      typeof (owner as Record<string, unknown>).pid === 'number' &&
      typeof (owner as Record<string, unknown>).token === 'string'
    ) {
      return owner as ExtensionsConfigLockOwner;
    }
  } catch {
    // A lock may be between exclusive creation and owner-record persistence.
  }
  return undefined;
}

function lockRecoveryMessage(configPath: string, lockPath: string, ownerPid?: number): string {
  const owner = ownerPid ? ` The recorded owner process is ${ownerPid}.` : '';
  return `Could not acquire the extension configuration lock for ${configPath}.${owner} Check whether the owner process is still running. If it has stopped, inspect ${lockPath} and remove that exact lock file before retrying.`;
}

function prepareExtensionsConfigLock(configPath: string): string {
  const directory = path.dirname(configPath);
  const lockPath = `${configPath}.lock`;
  try {
    fs.mkdirSync(directory, { recursive: true });
  } catch {
    throw new ExtensionsConfigTransactionError(`Could not prepare the extension configuration lock for ${configPath}. Check the project directory permissions and retry.`);
  }
  return lockPath;
}

function tryCreateExtensionsConfigLock(
  configPath: string,
  lockPath: string,
  owner: ExtensionsConfigLockOwner
): (() => void) | undefined {
  let descriptor: number | undefined;
  try {
    descriptor = fs.openSync(lockPath, 'wx', 0o600);
    fs.writeSync(descriptor, `${JSON.stringify(owner)}\n`, undefined, 'utf-8');
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    return () => {
      const currentOwner = readExtensionsConfigLockOwner(lockPath);
      if (currentOwner?.token !== owner.token) {
        throw new ExtensionsConfigTransactionError(`The extension configuration lock at ${lockPath} changed ownership. Inspect it before retrying.`);
      }
      try {
        fs.unlinkSync(lockPath);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
          throw new ExtensionsConfigTransactionError(`The configuration transaction finished, but its lock at ${lockPath} could not be removed. Confirm no command is using it before removing that exact file.`);
        }
      }
    };
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the sanitized lock failure below.
      }
      const currentOwner = readExtensionsConfigLockOwner(lockPath);
      if (currentOwner?.token === owner.token) {
        try {
          fs.unlinkSync(lockPath);
        } catch {
          // Keep the configuration untouched and report the lock path below.
        }
      }
    }

    if ((error as NodeJS.ErrnoException).code === 'EEXIST') return undefined;
    throw new ExtensionsConfigTransactionError(`Could not create the extension configuration lock at ${lockPath} for ${configPath}. Check the project directory permissions and retry.`);
  }
}

function createExtensionsConfigLockOwner(): ExtensionsConfigLockOwner {
  return {
    pid: process.pid,
    token: randomBytes(16).toString('hex'),
    startedAt: new Date().toISOString()
  };
}

function acquireExtensionsConfigLock(configPath: string, timeoutMs: number): () => void {
  const lockPath = prepareExtensionsConfigLock(configPath);
  const owner = createExtensionsConfigLockOwner();
  const deadline = Date.now() + timeoutMs;
  const maxAttempts = Math.ceil(timeoutMs / EXTENSIONS_CONFIG_LOCK_RETRY_MS) + 1;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const release = tryCreateExtensionsConfigLock(configPath, lockPath, owner);
    if (release) return release;
    if (Date.now() >= deadline) {
      throw new ExtensionsConfigTransactionError(lockRecoveryMessage(configPath, lockPath, readExtensionsConfigLockOwner(lockPath)?.pid));
    }
    Atomics.wait(EXTENSIONS_CONFIG_LOCK_WAIT, 0, 0, EXTENSIONS_CONFIG_LOCK_RETRY_MS);
  }

  throw new ExtensionsConfigTransactionError(lockRecoveryMessage(configPath, lockPath, readExtensionsConfigLockOwner(lockPath)?.pid));
}

async function acquireExtensionsConfigLockAsync(configPath: string, timeoutMs: number): Promise<() => void> {
  const lockPath = prepareExtensionsConfigLock(configPath);
  const owner = createExtensionsConfigLockOwner();
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const release = tryCreateExtensionsConfigLock(configPath, lockPath, owner);
    if (release) return release;
    await new Promise<void>((resolveDelay) => setTimeout(resolveDelay, EXTENSIONS_CONFIG_LOCK_RETRY_MS));
  }

  throw new ExtensionsConfigTransactionError(lockRecoveryMessage(configPath, lockPath, readExtensionsConfigLockOwner(lockPath)?.pid));
}

function createExtensionsConfigTransaction(configPath: string): ExtensionsConfigTransaction {
  const snapshot = readExtensionsConfig(configPath);
  const failPersistence = (): never => {
    throw new ExtensionsConfigTransactionError(`Could not save ${configPath}; the previous configuration was preserved. Check that the path is writable and that no other program is holding the file, then retry.`);
  };
  const validateContents = (contents: string): void => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(contents);
    } catch {
      throw new ExtensionsConfigTransactionError(`Refusing to replace ${configPath} with invalid JSON. Repair the candidate and retry.`);
    }
    const validation = validateExtensionsConfig(parsed);
    if (!validation.config) {
      throw new ExtensionsConfigTransactionError(`Refusing to replace ${configPath}: ${validation.error || 'invalid configuration'}. Correct the candidate and retry.`);
    }
  };
  const replaceContents = (contents: string): void => {
    validateContents(contents);
    try {
      writeExtensionsConfigContentsAtomically(configPath, contents);
    } catch {
      failPersistence();
    }
  };

  return {
    configPath,
    loaded: snapshot.loaded,
    initialContents: snapshot.contents,
    commit(config: ExtensionsConfig): void {
      const validation = validateExtensionsConfig(config);
      if (!validation.config) {
        throw new ExtensionsConfigTransactionError(`Refusing to save ${configPath}: ${validation.error || 'invalid configuration'}. Correct the candidate and retry.`);
      }
      replaceContents(JSON.stringify(config, null, 2));
    },
    replaceContents,
    restoreIfCurrent(expectedContents: string | undefined, replacementContents: string): boolean {
      let currentContents: string | undefined;
      try {
        currentContents = fs.readFileSync(configPath, 'utf-8');
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') return false;
      }
      if (currentContents === replacementContents) return true;
      if (currentContents !== expectedContents) return false;
      replaceContents(replacementContents);
      return true;
    }
  };
}

function renameExtensionsConfigWithRetry(sourcePath: string, destinationPath: string): void {
  for (let retry = 0; ; retry += 1) {
    try {
      fs.renameSync(sourcePath, destinationPath);
      return;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (process.platform !== 'win32' || retry >= EXTENSIONS_CONFIG_RENAME_MAX_RETRIES ||
          !EXTENSIONS_CONFIG_RENAME_RETRY_CODES.has(code || '')) {
        throw error;
      }
      Atomics.wait(EXTENSIONS_CONFIG_LOCK_WAIT, 0, 0, EXTENSIONS_CONFIG_RENAME_RETRY_MS * (retry + 1));
    }
  }
}

export function withExtensionsConfigTransaction<T>(
  projectRoot: string,
  operation: (transaction: ExtensionsConfigTransaction) => T,
  options: ExtensionsConfigTransactionOptions = {}
): T {
  const configPath = getExtensionsConfigPath(projectRoot);
  const release = acquireExtensionsConfigLock(
    configPath,
    options.lockTimeoutMs ?? EXTENSIONS_CONFIG_LOCK_TIMEOUT_MS
  );
  let failed = false;
  let failure: unknown;
  let result: T;
  try {
    result = operation(createExtensionsConfigTransaction(configPath));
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

export async function withExtensionsConfigTransactionAsync<T>(
  projectRoot: string,
  operation: (transaction: ExtensionsConfigTransaction) => Promise<T>,
  options: ExtensionsConfigTransactionOptions = {}
): Promise<T> {
  const configPath = getExtensionsConfigPath(projectRoot);
  const release = await acquireExtensionsConfigLockAsync(
    configPath,
    options.lockTimeoutMs ?? EXTENSIONS_CONFIG_LOCK_TIMEOUT_MS
  );
  let failed = false;
  let failure: unknown;
  let result: T;
  try {
    result = await operation(createExtensionsConfigTransaction(configPath));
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

/**
 * Persist the supplied manifest bytes with a same-volume atomic rename.
 * Existing permission bits are copied where the platform supports them; a new
 * file uses mode 0666 subject to the process umask. The temporary file inherits
 * the containing directory's ACLs. This helper does not parse or repair JSON.
 * Callers that mutate a loaded manifest must pass its unknown keys through;
 * explicit initialization overwrite is the intentional reset path.
 */
export function writeExtensionsConfigContentsAtomically(
  configPath: string,
  contents: string,
  modeOverride?: number
): void {
  const configDir = path.dirname(configPath);
  fs.mkdirSync(configDir, { recursive: true });

  let mode = modeOverride === undefined ? 0o666 : modeOverride & 0o777;
  let preserveExistingMode = modeOverride !== undefined;
  try {
    const existing = fs.lstatSync(configPath);
    if (existing.isSymbolicLink() || !existing.isFile()) {
      throw new Error('linked-module config is not a regular file');
    }
    if (modeOverride === undefined) {
      mode = existing.mode & 0o777;
      preserveExistingMode = true;
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }

  const temporaryDirectory = fs.mkdtempSync(path.join(configDir, '.extensions-config-'));
  const temporaryPath = path.join(temporaryDirectory, path.basename(configPath));

  try {
    fs.writeFileSync(temporaryPath, contents, { encoding: 'utf-8', mode });
    if (preserveExistingMode) fs.chmodSync(temporaryPath, mode);
    renameExtensionsConfigWithRetry(temporaryPath, configPath);
  } catch (error) {
    try {
      fs.rmSync(temporaryDirectory, { recursive: true, force: true });
    } catch {
      // Keep the original config intact if temporary-file cleanup also fails.
    }
    throw error;
  }

  try {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
  } catch {
    // The config is committed; a leftover empty temporary directory is harmless.
  }
}

export function writeExtensionsConfigAtomically(projectRoot: string, config: ExtensionsConfig): void {
  writeExtensionsConfigContentsAtomically(
    getExtensionsConfigPath(projectRoot),
    JSON.stringify(config, null, 2)
  );
}

/** Serialize and atomically replace `.augment/extensions.json`. */
export function writeExtensionsConfig(projectRoot: string, config: ExtensionsConfig): void {
  writeExtensionsConfigAtomically(projectRoot, config);
}

export function pinModuleVersion(
  moduleName: string,
  version: string,
  projectRoot: string = process.cwd()
): void {
  if (semver.valid(version) === null) {
    throw new Error(`Invalid pinned version "${version}". Expected an exact semantic version.`);
  }

  withExtensionsConfigTransaction(projectRoot, (transaction) => {
    if (!transaction.loaded.valid) {
      throw new Error(`Invalid extensions config: ${transaction.loaded.error || 'unknown error'}`);
    }

    const config = transaction.loaded.config;
    const existingIndex = config.modules.findIndex((module) => module.name === moduleName);
    const pinnedAt = new Date().toISOString();

    if (existingIndex >= 0) {
      config.modules[existingIndex] = {
        ...config.modules[existingIndex],
        name: moduleName,
        version,
        pinnedAt
      };
    } else {
      config.modules.push({
        name: moduleName,
        version,
        pinnedAt
      });
    }

    transaction.commit(config);
  });
}
