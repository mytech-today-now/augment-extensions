import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

export interface DownloadsResolverDependencies {
  homeDirectory?: string;
  environment?: NodeJS.ProcessEnv;
  executeFile?: (file: string, args: string[]) => string;
  exists?: (filePath: string) => boolean;
  readText?: (filePath: string) => string;
}

const WINDOWS_DOWNLOADS_ID = '{374DE290-123F-4565-9164-39C4925E467B}';
const WINDOWS_USER_SHELL_FOLDERS =
  'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders';

function executeFile(file: string, args: string[]): string {
  return execFileSync(file, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
    windowsHide: true,
    shell: false,
  });
}

function normalizeAbsoluteDirectory(
  directory: string,
  platform: NodeJS.Platform,
  description: string
): string {
  const pathApi = platform === 'win32' ? path.win32 : path.posix;
  const trimmed = directory.trim();
  if (!trimmed || !pathApi.isAbsolute(trimmed)) {
    throw new Error(`${description} did not resolve to an absolute directory.`);
  }
  const normalized = pathApi.normalize(trimmed);
  const root = pathApi.parse(normalized).root;
  return normalized.length > root.length ? normalized.replace(/[\\/]+$/, '') : normalized;
}

function environmentValue(
  environment: NodeJS.ProcessEnv,
  name: string
): string | undefined {
  const actualName = Object.keys(environment).find((key) => key.toLowerCase() === name.toLowerCase());
  return actualName ? environment[actualName] : undefined;
}

function resolveWindowsDownloads(
  environment: NodeJS.ProcessEnv,
  execute: (file: string, args: string[]) => string
): string {
  const systemRoot = environmentValue(environment, 'SystemRoot');
  const registryExecutable = systemRoot
    ? path.win32.join(systemRoot, 'System32', 'reg.exe')
    : 'reg.exe';

  let output: string;
  try {
    output = execute(registryExecutable, [
      'query',
      WINDOWS_USER_SHELL_FOLDERS,
      '/v',
      WINDOWS_DOWNLOADS_ID,
    ]);
  } catch {
    throw new Error('Could not read the current user Downloads folder from Windows settings.');
  }

  const escapedId = WINDOWS_DOWNLOADS_ID.replace(/[{}]/g, '\\$&');
  const match = output.replace(/^\uFEFF/, '').match(
    new RegExp(`^\\s*${escapedId}\\s+REG_(?:EXPAND_SZ|SZ)\\s+(.+?)\\s*$`, 'im')
  );
  if (!match?.[1]) {
    throw new Error('Windows settings do not contain a valid Downloads folder path.');
  }

  const expanded = match[1].replace(/%([^%]+)%/g, (_token, variable: string) => {
    const value = environmentValue(environment, variable);
    if (value === undefined) {
      throw new Error(`Windows Downloads path uses an unavailable environment variable: ${variable}.`);
    }
    return value;
  });

  return normalizeAbsoluteDirectory(expanded, 'win32', 'Windows Downloads folder');
}

function parseXdgDownloadsConfiguration(
  configText: string,
  homeDirectory: string
): string | undefined {
  const assignment = configText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => /^XDG_DOWNLOAD_DIR\s*=/.test(line));
  if (!assignment) return undefined;

  const rawValue = assignment.slice(assignment.indexOf('=') + 1).trim();
  let value: string;
  if (rawValue.startsWith('"')) {
    const closingQuote = rawValue.lastIndexOf('"');
    if (closingQuote <= 0 || rawValue.slice(closingQuote + 1).trim().replace(/^#.*/, '') !== '') {
      throw new Error('Linux Downloads folder settings contain an invalid XDG_DOWNLOAD_DIR value.');
    }
    value = rawValue.slice(1, closingQuote).replace(/\\(["\\$`])/g, '$1');
  } else if (rawValue.startsWith("'")) {
    const closingQuote = rawValue.lastIndexOf("'");
    if (closingQuote <= 0 || rawValue.slice(closingQuote + 1).trim().replace(/^#.*/, '') !== '') {
      throw new Error('Linux Downloads folder settings contain an invalid XDG_DOWNLOAD_DIR value.');
    }
    value = rawValue.slice(1, closingQuote);
  } else {
    value = rawValue.split('#', 1)[0].trim();
  }

  if (value.includes('`') || value.includes('$(')) {
    throw new Error('Linux Downloads folder settings contain unsupported shell syntax.');
  }
  value = value
    .replace(/\$\{HOME\}|\$HOME/g, homeDirectory)
    .replace(/^~(?=\/|$)/, homeDirectory);
  if (value.includes('$')) {
    throw new Error('Linux Downloads folder settings use an unsupported environment variable.');
  }

  return normalizeAbsoluteDirectory(value, 'linux', 'Linux Downloads folder');
}

function resolveLinuxDownloads(
  homeDirectory: string,
  environment: NodeJS.ProcessEnv,
  execute: (file: string, args: string[]) => string,
  exists: (filePath: string) => boolean,
  readText: (filePath: string) => string
): string {
  try {
    const configuredByHelper = execute('xdg-user-dir', ['DOWNLOAD']).trim();
    if (configuredByHelper) {
      return normalizeAbsoluteDirectory(configuredByHelper, 'linux', 'xdg-user-dir DOWNLOAD');
    }
  } catch {
    // The user-dirs file below remains the authoritative fallback when the helper is unavailable.
  }

  const configHome = environment.XDG_CONFIG_HOME || path.posix.join(homeDirectory, '.config');
  if (!path.posix.isAbsolute(configHome)) {
    throw new Error('XDG_CONFIG_HOME must be an absolute path to resolve the Linux Downloads folder.');
  }

  const configPath = path.posix.join(configHome, 'user-dirs.dirs');
  if (exists(configPath)) {
    let configText: string;
    try {
      configText = readText(configPath);
    } catch {
      throw new Error(`Could not read Linux Downloads folder settings at ${configPath}.`);
    }
    const configuredPath = parseXdgDownloadsConfiguration(configText, homeDirectory);
    if (configuredPath) return configuredPath;
  }

  return path.posix.join(homeDirectory, 'Downloads');
}

function resolveMacDownloads(execute: (file: string, args: string[]) => string): string {
  let output: string;
  try {
    output = execute('osascript', ['-e', 'POSIX path of (path to downloads folder)']);
  } catch {
    throw new Error('Could not resolve the current user Downloads folder on macOS.');
  }
  return normalizeAbsoluteDirectory(output, 'darwin', 'macOS Downloads folder');
}

/** Resolve the current user's Downloads directory using platform-specific settings. */
export function resolveDownloadsDirectory(
  platform: NodeJS.Platform = process.platform,
  dependencies: DownloadsResolverDependencies = {}
): string {
  const environment = dependencies.environment ?? process.env;
  const homeDirectory = dependencies.homeDirectory ?? os.homedir();
  const execute = dependencies.executeFile ?? executeFile;
  const exists = dependencies.exists ?? fs.existsSync;
  const readText = dependencies.readText ?? ((filePath: string) => fs.readFileSync(filePath, 'utf8'));

  if (!homeDirectory) {
    throw new Error('The current user home directory could not be resolved.');
  }

  if (platform === 'win32') {
    return resolveWindowsDownloads(environment, execute);
  }
  if (platform === 'linux') {
    normalizeAbsoluteDirectory(homeDirectory, 'linux', 'User home directory');
    return resolveLinuxDownloads(homeDirectory, environment, execute, exists, readText);
  }
  if (platform === 'darwin') {
    return resolveMacDownloads(execute);
  }

  throw new Error(`Downloads folder resolution is not supported on ${platform}.`);
}
