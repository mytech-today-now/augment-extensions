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

export function loadExtensionsConfig(projectRoot: string = process.cwd()): LoadedExtensionsConfig {
  const configPath = getExtensionsConfigPath(projectRoot);

  if (!fs.existsSync(configPath)) {
    return {
      exists: false,
      valid: true,
      config: { modules: [] }
    };
  }

  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    const validation = validateExtensionsConfig(parsed);
    if (!validation.config) {
      return {
        exists: true,
        valid: false,
        config: { modules: [] },
        error: validation.error
      };
    }

    return {
      exists: true,
      valid: true,
      config: validation.config
    };
  } catch (error) {
    return {
      exists: true,
      valid: false,
      config: { modules: [] },
      error: error instanceof SyntaxError
        ? 'invalid JSON in .augment/extensions.json'
        : error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Persist the supplied manifest bytes with a same-volume atomic rename.
 * Existing permission bits are copied where the platform supports them; a new
 * file uses mode 0666 subject to the process umask. The temporary file inherits
 * the containing directory's ACLs. This helper does not parse or repair JSON.
 * Callers that mutate a loaded manifest must pass its unknown keys through;
 * explicit initialization overwrite is the intentional reset path.
 */
export function writeExtensionsConfigContentsAtomically(configPath: string, contents: string): void {
  const configDir = path.dirname(configPath);
  fs.mkdirSync(configDir, { recursive: true });

  let mode = 0o666;
  let preserveExistingMode = false;
  try {
    const existing = fs.lstatSync(configPath);
    if (existing.isSymbolicLink() || !existing.isFile()) {
      throw new Error('linked-module config is not a regular file');
    }
    mode = existing.mode & 0o777;
    preserveExistingMode = true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }

  const temporaryDirectory = fs.mkdtempSync(path.join(configDir, '.extensions-config-'));
  const temporaryPath = path.join(temporaryDirectory, path.basename(configPath));

  try {
    fs.writeFileSync(temporaryPath, contents, { encoding: 'utf-8', mode });
    if (preserveExistingMode) fs.chmodSync(temporaryPath, mode);
    fs.renameSync(temporaryPath, configPath);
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

  const loaded = loadExtensionsConfig(projectRoot);
  if (!loaded.valid) {
    throw new Error(`Invalid extensions config: ${loaded.error || 'unknown error'}`);
  }

  const config = loaded.config;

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

  writeExtensionsConfigAtomically(projectRoot, config);
}
