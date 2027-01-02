import semver from 'semver';
import type { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import chalk from 'chalk';
import { linkModule, resolveLinkTarget } from './link';
import { unlinkModule } from './unlink';
import {
  loadExtensionsConfig,
  resolveExtensionsProjectRoot,
  type LinkedModuleRecord,
} from '../utils/extensions-config';
import { resolveDownloadsDirectory } from '../utils/downloads-directory';

export const LINKED_MODULE_LIST_FORMAT = 'augx-linked-modules';
export const LINKED_MODULE_LIST_SCHEMA_VERSION = 1;

const MODULE_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)+$/;

export interface LinkedModuleListEntry {
  id: string;
  version: string;
}

interface LinkedModuleListDocument {
  format: typeof LINKED_MODULE_LIST_FORMAT;
  schemaVersion: typeof LINKED_MODULE_LIST_SCHEMA_VERSION;
  modules: LinkedModuleListEntry[];
}

export interface ExportLinkedModulesOptions {
  directory?: string;
  projectRoot?: string;
  downloadsDirectoryResolver?: () => string;
  writeContents?: (descriptor: number, contents: string) => void;
  now?: () => Date;
}

export interface ExportLinkedModulesResult {
  outputPath: string;
  moduleCount: number;
}

export interface ImportLinkedModulesResult {
  newlyLinked: string[];
  alreadyLinked: number;
}

export interface ImportLinkedModulesDependencies {
  readFile?: (filePath: string) => string;
  link?: (moduleId: string, options: { version?: string }, projectRoot: string) => Promise<void>;
  unlink?: (moduleId: string, options: { force?: boolean }, projectRoot: string) => Promise<void>;
}

export interface ImportRollbackDetails {
  failedModule?: string;
  rolledBack: string[];
  remainingLinked: LinkedModuleListEntry[];
  resultingStateReadable: boolean;
}

export class LinkedModuleImportError extends Error {
  readonly details: ImportRollbackDetails;

  constructor(message: string, details: ImportRollbackDetails) {
    super(message);
    this.name = 'LinkedModuleImportError';
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isCanonicalModuleId(value: string): boolean {
  return MODULE_ID_PATTERN.test(value);
}

function canonicalVersion(value: string, description: string): string {
  const valid = semver.valid(value);
  if (valid === null || valid !== value) {
    throw new Error(`${description} must be a canonical exact semantic version.`);
  }
  return valid;
}

function linkedRecordsToEntries(records: readonly LinkedModuleRecord[]): LinkedModuleListEntry[] {
  const seen = new Set<string>();
  const entries = records.map((record, index) => {
    if (!isCanonicalModuleId(record.name)) {
      throw new Error(`Linked module record ${index + 1} has an invalid canonical module identifier.`);
    }
    if (seen.has(record.name)) {
      throw new Error(`Linked module configuration contains duplicate module ID ${record.name}.`);
    }
    seen.add(record.name);
    return {
      id: record.name,
      version: canonicalVersion(record.version, `Linked module ${record.name} version`),
    };
  });

  return entries.sort((left, right) => left.id < right.id ? -1 : left.id > right.id ? 1 : 0);
}

function linkedModuleListFilename(date: Date): string {
  const timestamp = date.toISOString().slice(0, 19).replace('T', '-').replace(/:/g, '-');
  return `augx-linked-modules-${timestamp}.json`;
}

export function serializeLinkedModuleList(records: readonly LinkedModuleRecord[]): string {
  const document: LinkedModuleListDocument = {
    format: LINKED_MODULE_LIST_FORMAT,
    schemaVersion: LINKED_MODULE_LIST_SCHEMA_VERSION,
    modules: linkedRecordsToEntries(records),
  };
  return `${JSON.stringify(document, null, 2)}\n`;
}

function loadValidLinkedConfig(projectRoot: string) {
  const loaded = loadExtensionsConfig(projectRoot);
  if (!loaded.valid) {
    throw new Error(`Invalid linked-module configuration: ${loaded.error || 'unknown validation error'}`);
  }
  return loaded;
}

function writeExclusiveFile(
  outputPath: string,
  contents: string,
  writeContents: (descriptor: number, contents: string) => void
): void {
  let descriptor: number | undefined;
  let created = false;
  let cleanupError: string | undefined;

  try {
    descriptor = fs.openSync(outputPath, 'wx', 0o600);
    created = true;
    writeContents(descriptor, contents);
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the write or close error.
      }
    }
    if (created) {
      try {
        fs.unlinkSync(outputPath);
      } catch (cleanupFailure) {
        cleanupError = errorMessage(cleanupFailure);
      }
    }

    const code = isRecord(error) && typeof error.code === 'string' ? error.code : undefined;
    if (code === 'EEXIST') {
      throw new Error(`Output file already exists: ${outputPath}. Choose another destination.`);
    }

    const cleanupDetail = cleanupError ? ` The partial output could not be removed: ${cleanupError}.` : '';
    throw new Error(`Could not write linked-module list to ${outputPath}: ${errorMessage(error)}.${cleanupDetail}`);
  }
}

export function exportLinkedModules(options: ExportLinkedModulesOptions = {}): ExportLinkedModulesResult {
  const projectRoot = options.projectRoot ?? resolveExtensionsProjectRoot();
  const loaded = loadValidLinkedConfig(projectRoot);
  const records = linkedRecordsToEntries(loaded.config.modules);
  const destination = options.directory === undefined
    ? (options.downloadsDirectoryResolver ?? resolveDownloadsDirectory)()
    : options.directory;
  if (!destination.trim()) {
    throw new Error('Destination directory must not be empty.');
  }

  const outputDirectory = path.resolve(destination);
  const outputPath = path.join(outputDirectory, linkedModuleListFilename(options.now?.() ?? new Date()));

  try {
    fs.mkdirSync(outputDirectory, { recursive: true });
  } catch (error) {
    throw new Error(`Could not create output directory ${outputDirectory}: ${errorMessage(error)}.`);
  }

  const contents = `${JSON.stringify({
    format: LINKED_MODULE_LIST_FORMAT,
    schemaVersion: LINKED_MODULE_LIST_SCHEMA_VERSION,
    modules: records,
  }, null, 2)}\n`;
  writeExclusiveFile(
    outputPath,
    contents,
    options.writeContents ?? ((descriptor, output) => fs.writeFileSync(descriptor, output, { encoding: 'utf8' }))
  );

  return { outputPath, moduleCount: records.length };
}

export function parseLinkedModuleList(contents: string): LinkedModuleListEntry[] {
  let value: unknown;
  try {
    value = JSON.parse(contents);
  } catch {
    throw new Error('Linked-module list is not valid JSON.');
  }

  if (!isRecord(value)) {
    throw new Error('Linked-module list must contain a JSON object.');
  }
  if (value.format !== LINKED_MODULE_LIST_FORMAT) {
    throw new Error(`Unsupported linked-module list format. Expected ${LINKED_MODULE_LIST_FORMAT}.`);
  }
  if (value.schemaVersion !== LINKED_MODULE_LIST_SCHEMA_VERSION) {
    throw new Error(`Unsupported linked-module list schema version: ${String(value.schemaVersion)}.`);
  }
  if (!Array.isArray(value.modules)) {
    throw new Error('Linked-module list must contain a modules array.');
  }

  const seen = new Set<string>();
  return value.modules.map((candidate, index) => {
    const recordNumber = index + 1;
    if (!isRecord(candidate) || typeof candidate.id !== 'string' || typeof candidate.version !== 'string') {
      throw new Error(`Linked-module list entry ${recordNumber} must contain string id and version fields.`);
    }
    const { id, version } = candidate;
    if (!isCanonicalModuleId(id)) {
      throw new Error(`Linked-module list entry ${recordNumber} has an invalid module identifier.`);
    }
    if (seen.has(id)) {
      throw new Error(`Linked-module list contains duplicate module ID ${id}.`);
    }
    seen.add(id);

    canonicalVersion(version, `Linked-module list entry ${recordNumber} version`);
    let target: ReturnType<typeof resolveLinkTarget>;
    try {
      target = resolveLinkTarget(id, version);
    } catch (error) {
      throw new Error(`Linked-module list entry ${recordNumber} (${id}) cannot be linked: ${errorMessage(error)}`);
    }
    if (target.module.fullName !== id) {
      throw new Error(`Linked-module list entry ${recordNumber} must use canonical module ID ${target.module.fullName}.`);
    }
    if (target.version !== version) {
      throw new Error(`Linked-module list entry ${recordNumber} version is not an exact local module version.`);
    }
    return { id, version };
  });
}

function readLinkedModuleList(
  filePath: string,
  readFile: (filePath: string) => string
): LinkedModuleListEntry[] {
  const absolutePath = path.resolve(filePath);
  let fileStat: fs.Stats;
  try {
    fileStat = fs.statSync(absolutePath);
  } catch (error) {
    throw new Error(`Could not access linked-module list ${absolutePath}: ${errorMessage(error)}.`);
  }
  if (!fileStat.isFile()) {
    throw new Error(`Linked-module import path is not a regular file: ${absolutePath}.`);
  }

  let contents: string;
  try {
    contents = readFile(absolutePath);
  } catch (error) {
    throw new Error(`Could not read linked-module list ${absolutePath}: ${errorMessage(error)}.`);
  }
  return parseLinkedModuleList(contents);
}

function assertUniqueCurrentRecords(records: readonly LinkedModuleRecord[], ids: ReadonlySet<string>): void {
  for (const id of ids) {
    const matching = records.filter((record) => record.name === id);
    if (matching.length > 1) {
      throw new Error(`Linked-module configuration contains duplicate records for ${id}. Repair the configuration before importing.`);
    }
  }
}

function remainingImportedRecords(
  entries: readonly LinkedModuleListEntry[],
  originalIds: ReadonlySet<string>,
  records: readonly LinkedModuleRecord[]
): LinkedModuleListEntry[] {
  return entries
    .filter((entry) => !originalIds.has(entry.id))
    .filter((entry) => records.some((record) => record.name === entry.id))
    .map((entry) => {
      const record = records.find((candidate) => candidate.name === entry.id);
      return { id: entry.id, version: record?.version ?? entry.version };
    });
}

async function rollbackImportedLinks(
  entries: readonly LinkedModuleListEntry[],
  originalIds: ReadonlySet<string>,
  projectRoot: string,
  unlink: NonNullable<ImportLinkedModulesDependencies['unlink']>,
  successfullyLinked: ReadonlySet<string>
): Promise<{ rolledBack: string[]; remainingLinked: LinkedModuleListEntry[]; stateReadable: boolean; errors: string[] }> {
  const loaded = loadExtensionsConfig(projectRoot);
  const candidates = loaded.valid
    ? remainingImportedRecords(entries, originalIds, loaded.config.modules)
    : entries
      .filter((entry) => !originalIds.has(entry.id) && successfullyLinked.has(entry.id))
      .map((entry) => ({ id: entry.id, version: entry.version }));
  const rolledBack: string[] = [];
  const errors: string[] = [];

  for (const candidate of [...candidates].reverse()) {
    if (candidate.version !== entries.find((entry) => entry.id === candidate.id)?.version) {
      errors.push(`${candidate.id} has a different version and was preserved.`);
      continue;
    }
    try {
      await unlink(candidate.id, {}, projectRoot);
      rolledBack.push(candidate.id);
    } catch (error) {
      errors.push(`${candidate.id}: ${errorMessage(error)}`);
    }
  }

  const finalState = loadExtensionsConfig(projectRoot);
  if (!finalState.valid) {
    return { rolledBack, remainingLinked: [], stateReadable: false, errors };
  }
  return {
    rolledBack,
    remainingLinked: remainingImportedRecords(entries, originalIds, finalState.config.modules),
    stateReadable: true,
    errors,
  };
}

export async function importLinkedModules(
  filePath: string,
  projectRoot: string = resolveExtensionsProjectRoot(),
  dependencies: ImportLinkedModulesDependencies = {}
): Promise<ImportLinkedModulesResult> {
  const resolvedProjectRoot = resolveExtensionsProjectRoot(projectRoot);
  const entries = readLinkedModuleList(
    filePath,
    dependencies.readFile ?? ((absolutePath) => fs.readFileSync(absolutePath, 'utf8'))
  );
  if (entries.length === 0) {
    return { newlyLinked: [], alreadyLinked: 0 };
  }

  const initialConfig = loadValidLinkedConfig(resolvedProjectRoot);
  if (!initialConfig.exists) {
    throw new Error('Augment Extensions is not initialized. Run `augx init` before importing modules.');
  }

  const requestedIds = new Set(entries.map((entry) => entry.id));
  assertUniqueCurrentRecords(initialConfig.config.modules, requestedIds);
  const originalIds = new Set(initialConfig.config.modules.map((record) => record.name));
  const pending: LinkedModuleListEntry[] = [];
  let alreadyLinked = 0;

  for (const entry of entries) {
    const existing = initialConfig.config.modules.find((record) => record.name === entry.id);
    if (!existing) {
      pending.push(entry);
      continue;
    }
    if (existing.version !== entry.version) {
      throw new Error(
        `Import conflict for ${entry.id}: already linked at v${existing.version}, but the file requests v${entry.version}. ` +
          'Resolve the pin conflict before importing.'
      );
    }
    alreadyLinked += 1;
  }

  const link = dependencies.link ?? linkModule;
  const unlink = dependencies.unlink ?? unlinkModule;
  const successfullyLinked = new Set<string>();
  let currentModule: string | undefined;

  try {
    for (const entry of pending) {
      currentModule = entry.id;
      // The shared preflight has already matched this pin to the local version.
      // Let the normal linker re-resolve that version without turning a
      // concurrently added conflicting pin into an implicit version update.
      await link(entry.id, {}, resolvedProjectRoot);
      successfullyLinked.add(entry.id);
    }

    currentModule = undefined;
    const finalConfig = loadValidLinkedConfig(resolvedProjectRoot);
    for (const entry of entries) {
      const matches = finalConfig.config.modules.filter((record) => record.name === entry.id);
      if (matches.length !== 1 || matches[0].version !== entry.version) {
        currentModule = entry.id;
        throw new Error(`Linked state does not contain exactly one record for ${entry.id} at v${entry.version}.`);
      }
    }
  } catch (error) {
    const rollback = await rollbackImportedLinks(
      entries,
      originalIds,
      resolvedProjectRoot,
      unlink,
      successfullyLinked
    );
    const failedDetail = currentModule
      ? `Failed while linking ${currentModule}: ${errorMessage(error)}.`
      : `Import could not be completed: ${errorMessage(error)}.`;
    const rolledBackDetail = rollback.rolledBack.length > 0
      ? ` Rolled back: ${rollback.rolledBack.join(', ')}.`
      : ' No newly linked modules were rolled back.';
    const remainingDetail = rollback.stateReadable
      ? rollback.remainingLinked.length > 0
        ? ` Still linked from this import: ${rollback.remainingLinked.map((entry) => `${entry.id} (v${entry.version})`).join(', ')}.`
        : ' No newly linked modules remain.'
      : ' Current linked-module state could not be read; inspect .augment/extensions.json before retrying.';
    const rollbackErrorDetail = rollback.errors.length > 0
      ? ` Rollback notes: ${rollback.errors.join(' ')}`
      : '';
    throw new LinkedModuleImportError(
      `${failedDetail}${rolledBackDetail}${remainingDetail}${rollbackErrorDetail}`,
      {
        failedModule: currentModule,
        rolledBack: rollback.rolledBack,
        remainingLinked: rollback.remainingLinked,
        resultingStateReadable: rollback.stateReadable,
      }
    );
  }

  return {
    newlyLinked: pending.map((entry) => entry.id),
    alreadyLinked,
  };
}

export function exportLinkedModulesCommand(options: ExportLinkedModulesOptions = {}): number {
  try {
    const result = exportLinkedModules(options);
    console.log(chalk.green(`Exported ${result.moduleCount} linked module(s) to ${result.outputPath}`));
    return 0;
  } catch (error) {
    console.error(chalk.red(`Error exporting linked-module list: ${errorMessage(error)}`));
    return 1;
  }
}

export async function importLinkedModulesCommand(filePath: string): Promise<number> {
  try {
    const result = await importLinkedModules(filePath);
    console.log(
      chalk.green(
        `Imported ${result.newlyLinked.length} new linked module(s); ${result.alreadyLinked} already linked.`
      )
    );
    return 0;
  } catch (error) {
    console.error(chalk.red(`Error importing linked-module list: ${errorMessage(error)}`));
    return 1;
  }
}

export function registerLinkedModulesCommands(program: Command): void {
  const linkedModules = program
    .command('linked-modules')
    .description('Import or export the current linked-module list');

  linkedModules
    .command('export')
    .description('Export linked module IDs and exact versions to augx-linked-modules-YYYY-MM-DD-HH-MM-SS.json')
    .option(
      '--directory <folder>',
      'Output folder; defaults to the current user Downloads folder and never overwrites an existing file'
    )
    .action((options) => {
      const exitCode = exportLinkedModulesCommand({ directory: options.directory });
      if (exitCode !== 0) process.exitCode = exitCode;
    });

  linkedModules
    .command('import <file>')
    .description('Validate a linked-module list, then add its modules with safe rollback on failure')
    .action(async (filePath) => {
      const exitCode = await importLinkedModulesCommand(filePath);
      if (exitCode !== 0) process.exitCode = exitCode;
    });
}
