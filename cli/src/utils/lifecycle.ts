import * as fs from 'fs';
import * as path from 'path';
import semver from 'semver';
import { constants as fsConstants, readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, renameSync, rmSync, realpathSync, lstatSync, unlinkSync, openSync, closeSync } from 'fs';
import { createHash, randomUUID } from 'crypto';
import { discoverModules, compareSemanticVersions, findModule } from './module-system';
import {
  loadExtensionsConfig,
  withExtensionsConfigTransaction,
  writeExtensionsConfigContentsAtomically,
  type ExtensionsConfig,
  type LinkedModuleRecord
} from './extensions-config';
import {
  type LifecycleArchive,
  type LifecycleArtifact,
  type LifecycleBackup,
  type LifecycleBackupFile,
  type LifecycleFixId,
  type LifecycleIssue,
  type LifecycleOperation,
  type LifecycleOperationName,
  type LifecycleOperationStatus,
  type LifecycleSeverity,
  type LifecycleSnapshot,
  type LifecycleStatus,
} from '../types/lifecycle';
import {
  DEFAULT_ZIP_CREATE_LIMITS,
  checksumFile,
  createZipArchiveFromDirectory,
  extractZipArchiveSafely,
  ZipArchiveCreationLimitError,
  type ZipExtractConflict,
  type ZipExtractResult,
  type ZipArchiveResult,
} from './zip-archive';

const LIFECYCLE_SCHEMA_VERSION = 1;
const LIFECYCLE_ROOT_DIR = 'lifecycle';
const LIFECYCLE_BACKUP_DIR = 'backups';
const LIFECYCLE_RESTORE_RECOVERY_DIR = 'restore-recovery';
const LIFECYCLE_ARCHIVE_DIR = 'archives';
const LIFECYCLE_REPORT_DIR = 'reports';
const LIFECYCLE_ARTIFACT_FILE = 'lifecycle.json';
const AI_PROMPTS_DIR = 'ai-prompts';
const COMMAND_HELP_PATH = path.join('.augment', 'COMMAND_HELP.md');
const AUGMENT_RULES_DIR = path.join('.augment', 'rules');
const CORE_RULE_BACKUP_PATHS = [
  path.join(AUGMENT_RULES_DIR, 'character-count-management.md'),
  path.join(AUGMENT_RULES_DIR, 'no-em-dash.md'),
];
const AUGMENT_CONFIG_PATH = path.join('.augment', 'extensions.json');
const VERSION_FILE_PATH = path.join('package.json');
const LIFECYCLE_APPLICATION_NAME = 'augment-extensions';
const LIFECYCLE_STATUS_VALUES: LifecycleStatus[] = [
  'not-installed',
  'installation-detected',
  'installation-in-progress',
  'installation-completed',
  'installation-partially-completed',
  'installation-failed',
  'upgrade-available',
  'upgrade-in-progress',
  'rollback-available',
  'rollback-in-progress',
  'uninstallation-pending-confirmation',
  'uninstallation-in-progress',
  'uninstallation-partially-completed',
  'uninstallation-completed',
  'diagnostic-analysis-in-progress',
  'repair-available',
  'repair-in-progress',
  'recovery-required',
];
const LIFECYCLE_OPERATION_NAME_VALUES: LifecycleOperationName[] = [
  'init',
  'update',
  'upgrade',
  'migrate',
  'self-remove',
  'repair',
  'rollback',
  'diagnose',
  'report',
];
const LIFECYCLE_OPERATION_STATUS_VALUES: LifecycleOperationStatus[] = [
  'running',
  'succeeded',
  'failed',
];

export class LifecycleArchiveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LifecycleArchiveError';
  }
}

export class LifecycleRepairError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LifecycleRepairError';
  }
}

export class LifecycleBackupError extends Error {
  constructor(field: string, outcome: 'rejected' | 'restore failed for validated file' = 'rejected') {
    super(
      `Lifecycle backup ${outcome}: ${field}. Inspect .augment/lifecycle/backups and retain a verified backup for manual recovery into a new directory.`
    );
    this.name = 'LifecycleBackupError';
  }
}

export class LifecycleBackupPartialRecoveryError extends Error {
  readonly recoveryPath: string;
  readonly affectedPaths: string[];

  constructor(recoveryPath: string, affectedPaths: string[]) {
    super(
      `Lifecycle backup restore failed with partial recovery for ${affectedPaths.join(', ')}. ` +
        `Durable pre-restore files are retained at ${recoveryPath}. Inspect that recovery directory and manually recover its files.`
    );
    this.name = 'LifecycleBackupPartialRecoveryError';
    this.recoveryPath = recoveryPath;
    this.affectedPaths = affectedPaths;
  }
}

export class LifecycleBackupRecoveryCleanupError extends Error {
  readonly recoveryPath: string;

  constructor(
    recoveryPath: string,
    outcome: 'failed but returned all targets to their pre-restore state' | 'committed all backup files'
  ) {
    super(
      `Lifecycle backup restore ${outcome}, but recovery files could not be removed: ${recoveryPath}. ` +
        'Inspect and remove that exact recovery directory after confirming the project state.'
    );
    this.name = 'LifecycleBackupRecoveryCleanupError';
    this.recoveryPath = recoveryPath;
  }
}

class LifecycleOutputPathError extends Error {
  constructor(pathValue: string) {
    super(
      `Refusing lifecycle output through an unsafe path: ${pathValue}. ` +
        'Replace linked or inaccessible output components with regular in-project directories and retry.'
    );
    this.name = 'LifecycleOutputPathError';
  }
}

export interface LifecycleArtifactInspection {
  exists: boolean;
  valid: boolean;
  artifact: LifecycleArtifact | null;
  issues: LifecycleIssue[];
  artifactPath: string;
  error?: string;
}

function nowIso(): string {
  return new Date().toISOString();
}

function readPackageVersion(): string {
  const packagePath = path.join(__dirname, '../../../package.json');
  const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'));
  return typeof packageJson.version === 'string' ? packageJson.version : '0.0.0';
}

function lifecycleRoot(projectRoot: string): string {
  return path.join(projectRoot, '.augment', LIFECYCLE_ROOT_DIR);
}

export function getLifecycleArtifactPath(projectRoot: string): string {
  return path.join(projectRoot, '.augment', LIFECYCLE_ARTIFACT_FILE);
}

export function getLifecycleBackupRoot(projectRoot: string): string {
  return path.join(lifecycleRoot(projectRoot), LIFECYCLE_BACKUP_DIR);
}

export function getLifecycleArchiveRoot(projectRoot: string): string {
  return path.join(lifecycleRoot(projectRoot), LIFECYCLE_ARCHIVE_DIR);
}

export function getLifecycleReportRoot(projectRoot: string): string {
  return path.join(lifecycleRoot(projectRoot), LIFECYCLE_REPORT_DIR);
}

interface LifecycleOutputRoots {
  projectRoot: string;
  displayProjectRoot: string;
  augmentRoot: string;
  lifecycleRoot: string;
  backupRoot: string;
  archiveRoot: string;
  reportRoot: string;
}

function validateLifecycleOutputPath(
  projectRoot: string,
  displayProjectRoot: string,
  relativePath: string,
  expectedType: 'file' | 'directory',
  allowMissing: boolean
): string {
  const targetPath = path.resolve(projectRoot, relativePath);
  if (!isStrictlyWithinPath(projectRoot, targetPath)) {
    throw new LifecycleOutputPathError(path.join(displayProjectRoot, relativePath));
  }

  const segments = path.relative(projectRoot, targetPath).split(path.sep).filter(Boolean);
  let currentPath = projectRoot;
  for (let index = 0; index < segments.length; index += 1) {
    currentPath = path.join(currentPath, segments[index]);
    const isTarget = index === segments.length - 1;
    let stats: ReturnType<typeof lstatSync>;
    try {
      stats = lstatSync(currentPath);
    } catch (error) {
      if (allowMissing && isMissingPathError(error)) {
        return targetPath;
      }
      throw new LifecycleOutputPathError(path.join(displayProjectRoot, relativePath));
    }

    if (
      stats.isSymbolicLink() ||
      (isTarget
        ? expectedType === 'directory'
          ? !stats.isDirectory()
          : !stats.isFile()
        : !stats.isDirectory())
    ) {
      throw new LifecycleOutputPathError(path.join(displayProjectRoot, relativePath));
    }

    try {
      const resolvedPath = realpathSync(currentPath);
      if (!isStrictlyWithinPath(projectRoot, resolvedPath)) {
        throw new Error('Lifecycle output path escapes the project');
      }
      currentPath = resolvedPath;
    } catch {
      throw new LifecycleOutputPathError(path.join(displayProjectRoot, relativePath));
    }
  }

  return targetPath;
}

function resolveLifecycleOutputRoots(projectRoot: string): LifecycleOutputRoots {
  const displayProjectRoot = path.resolve(projectRoot);
  let resolvedProjectRoot: string;
  try {
    resolvedProjectRoot = realpathSync(projectRoot);
    if (!fs.statSync(resolvedProjectRoot).isDirectory()) {
      throw new Error('Selected project root is not a directory');
    }
  } catch {
    throw new LifecycleOutputPathError(displayProjectRoot);
  }

  const roots: LifecycleOutputRoots = {
    projectRoot: resolvedProjectRoot,
    displayProjectRoot,
    augmentRoot: path.join(resolvedProjectRoot, '.augment'),
    lifecycleRoot: path.join(resolvedProjectRoot, '.augment', LIFECYCLE_ROOT_DIR),
    backupRoot: path.join(resolvedProjectRoot, '.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR),
    archiveRoot: path.join(resolvedProjectRoot, '.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_ARCHIVE_DIR),
    reportRoot: path.join(resolvedProjectRoot, '.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_REPORT_DIR),
  };

  for (const relativePath of [
    '.augment',
    path.join('.augment', LIFECYCLE_ROOT_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_ARCHIVE_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_REPORT_DIR),
  ]) {
    validateLifecycleOutputPath(resolvedProjectRoot, displayProjectRoot, relativePath, 'directory', true);
  }
  validateLifecycleOutputPath(
    resolvedProjectRoot,
    displayProjectRoot,
    path.join('.augment', LIFECYCLE_ARTIFACT_FILE),
    'file',
    true
  );

  return roots;
}

function ensureLifecycleDirectory(roots: LifecycleOutputRoots, relativePath: string): string {
  const segments = relativePath.split(path.sep).filter(Boolean);
  let currentRelativePath = '';
  let currentPath = roots.projectRoot;
  for (const segment of segments) {
    currentRelativePath = currentRelativePath ? path.join(currentRelativePath, segment) : segment;
    currentPath = path.join(currentPath, segment);
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      currentRelativePath,
      'directory',
      true
    );
    try {
      mkdirSync(currentPath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
        throw new LifecycleOutputPathError(path.join(roots.displayProjectRoot, currentRelativePath));
      }
    }
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      currentRelativePath,
      'directory',
      false
    );
  }
  return currentPath;
}

function ensureLifecycleDirectories(projectRoot: string): LifecycleOutputRoots {
  const roots = resolveLifecycleOutputRoots(projectRoot);
  for (const relativePath of [
    '.augment',
    path.join('.augment', LIFECYCLE_ROOT_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_ARCHIVE_DIR),
    path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_REPORT_DIR),
  ]) {
    ensureLifecycleDirectory(roots, relativePath);
  }
  return roots;
}

function stableClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

function safeReadJson(filePath: string): any | null {
  try {
    return JSON.parse(readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

function writeJsonAtomic(filePath: string, data: unknown, validateOutput?: () => void): void {
  const tempPath = `${filePath}.${randomUUID()}.tmp`;
  let tempCreated = false;
  let tempDescriptor: number | undefined;
  try {
    validateOutput?.();
    tempDescriptor = openSync(tempPath, 'wx');
    tempCreated = true;
    writeFileSync(tempDescriptor, `${JSON.stringify(data, null, 2)}\n`, 'utf-8');
    closeSync(tempDescriptor);
    tempDescriptor = undefined;
    validateOutput?.();
    renameSync(tempPath, filePath);
    tempCreated = false;
  } catch (error) {
    if (tempDescriptor !== undefined) {
      try {
        closeSync(tempDescriptor);
      } catch {
        // Preserve the original filesystem error.
      }
    }
    if (tempCreated) {
      try {
        validateOutput?.();
        unlinkSync(tempPath);
      } catch {
        // Leave an untrusted-path temporary file alone if the output root changed.
      }
    }
    throw error;
  }
}

function normalizeLinkedModuleRecord(entry: unknown): LinkedModuleRecord {
  if (typeof entry === 'string') {
    return { name: entry, version: '0.0.0' };
  }

  const objectEntry = (entry ?? {}) as Record<string, unknown>;
  const name = typeof objectEntry.name === 'string'
    ? objectEntry.name
    : typeof objectEntry.id === 'string'
      ? objectEntry.id
      : '(unknown)';
  const version = typeof objectEntry.version === 'string' ? objectEntry.version : '0.0.0';

  return {
    ...objectEntry,
    name,
    version,
  } as LinkedModuleRecord;
}

function snapshotExtensionsConfig(projectRoot: string, fallback?: LifecycleArtifact): LifecycleArtifact['extensionsConfig'] {
  const loaded = loadExtensionsConfig(projectRoot);
  if (loaded.exists && loaded.valid) {
    return stableClone({
      ...loaded.config,
      modules: Array.isArray(loaded.config.modules)
        ? loaded.config.modules.map((entry) => normalizeLinkedModuleRecord(entry))
        : []
    });
  }

  if (fallback) {
    return stableClone(fallback.extensionsConfig);
  }

  return { modules: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isLifecycleStatusValue(value: unknown): value is LifecycleStatus {
  return typeof value === 'string' && LIFECYCLE_STATUS_VALUES.includes(value as LifecycleStatus);
}

function isLifecycleOperationNameValue(value: unknown): value is LifecycleOperationName {
  return typeof value === 'string' && LIFECYCLE_OPERATION_NAME_VALUES.includes(value as LifecycleOperationName);
}

function isLifecycleOperationStatusValue(value: unknown): value is LifecycleOperationStatus {
  return typeof value === 'string' && LIFECYCLE_OPERATION_STATUS_VALUES.includes(value as LifecycleOperationStatus);
}

function hasLifecycleValidationIssue(issues: LifecycleIssue[]): boolean {
  return issues.some((issue) => issue.id.startsWith('lifecycle-artifact-'));
}

function validateLifecycleArtifactData(
  artifactPath: string,
  parsed: unknown
): { artifact: LifecycleArtifact | null; issues: LifecycleIssue[] } {
  const issues: LifecycleIssue[] = [];

  if (!isRecord(parsed)) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact is corrupted',
        'The lifecycle artifact could not be parsed as a JSON object.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will replace the corrupted copy after confirmation.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
    return { artifact: null, issues };
  }

  const schemaVersion = parsed.schemaVersion;
  if (schemaVersion !== LIFECYCLE_SCHEMA_VERSION) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-unsupported-schema',
        'critical',
        'Lifecycle artifact schema is unsupported',
        typeof schemaVersion === 'number'
          ? `The lifecycle artifact uses schema version ${schemaVersion}, but this CLI supports ${LIFECYCLE_SCHEMA_VERSION}.`
          : 'The lifecycle artifact is missing a supported schema version.',
        artifactPath,
        true,
        'Export a diagnostic report, then regenerate the artifact with the current CLI.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A new artifact will be generated using the supported schema.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`, `Observed schema version: ${String(schemaVersion)}`]
      )
    );
  }

  const application = parsed.application;
  if (!isRecord(application) || typeof application.name !== 'string' || typeof application.version !== 'string') {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact metadata is incomplete',
        'The lifecycle artifact is missing application metadata.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will replace the incomplete copy after confirmation.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
  } else if (application.name !== LIFECYCLE_APPLICATION_NAME) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-wrong-identity',
        'critical',
        'Lifecycle artifact belongs to a different application',
        `The artifact application name is ${application.name}, not ${LIFECYCLE_APPLICATION_NAME}.`,
        artifactPath,
        true,
        'Review the diagnostic report and refresh the artifact only if this project owns the file.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'The artifact will be rebuilt for this project after confirmation.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`, `Observed application name: ${application.name}`]
      )
    );
  }

  if (typeof parsed.projectRoot !== 'string') {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact is missing the project root',
        'The lifecycle artifact does not record the project root path.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will include the missing project root.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
  } else {
    const resolvedProjectRoot = path.resolve(parsed.projectRoot);
    const currentProjectRoot = path.resolve(path.dirname(artifactPath), '..');
    if (resolvedProjectRoot !== currentProjectRoot) {
      issues.push(
        buildIssue(
          'artifact-project-mismatch',
          'warning',
          'Lifecycle artifact was created for a different project root',
          `The artifact records ${resolvedProjectRoot}, but the current project root is ${currentProjectRoot}.`,
          artifactPath,
          false,
          'Review the report before using the artifact for restoration.',
          'medium',
          true,
          ['read lifecycle artifact'],
          false,
          'The diagnostic report will keep the mismatch visible for review.',
          'refresh-artifact',
          [`Artifact project root: ${resolvedProjectRoot}`, `Current project root: ${currentProjectRoot}`]
        )
      );
    }
  }

  if (!isLifecycleStatusValue(parsed.status)) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact status is invalid',
        'The lifecycle artifact records an unknown status value.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will contain a supported status.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`, `Observed status: ${String(parsed.status)}`]
      )
    );
  }

  const lastOperation = parsed.lastOperation;
  if (!isRecord(lastOperation) || !isLifecycleOperationNameValue(lastOperation.name) || !isLifecycleOperationStatusValue(lastOperation.status) || typeof lastOperation.startedAt !== 'string') {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact operation history is incomplete',
        'The lifecycle artifact is missing a valid last operation record.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will include a valid last operation record.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
  }

  if (!isRecord(parsed.extensionsConfig) || !Array.isArray(parsed.extensionsConfig.modules)) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact configuration snapshot is incomplete',
        'The lifecycle artifact is missing the captured extensions configuration.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will include a captured configuration snapshot.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
  }

  if (!Array.isArray(parsed.backups) || !Array.isArray(parsed.archives) || !Array.isArray(parsed.issues)) {
    issues.push(
      buildIssue(
        'lifecycle-artifact-corrupted',
        'critical',
        'Lifecycle artifact collections are incomplete',
        'The lifecycle artifact is missing one or more collection fields.',
        artifactPath,
        true,
        'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
        'high',
        true,
        ['read lifecycle artifact'],
        true,
        'A repaired lifecycle artifact will include complete collection fields.',
        'refresh-artifact',
        [`Checked path: ${artifactPath}`]
      )
    );
  }

  if (issues.some((issue) => issue.severity === 'critical')) {
    return { artifact: null, issues };
  }

  const record = parsed as Record<string, unknown>;
  const currentProjectRoot = path.resolve(path.dirname(artifactPath), '..');
  const applicationRecord = isRecord(record.application) ? record.application : undefined;
  const lastOperationRecord = isRecord(record.lastOperation) ? record.lastOperation : undefined;
  const extensionsConfigRecord = isRecord(record.extensionsConfig) ? record.extensionsConfig : undefined;
  const backupRecords = Array.isArray(record.backups) ? record.backups : [];
  const archiveRecords = Array.isArray(record.archives) ? record.archives : [];
  const issueRecords = Array.isArray(record.issues) ? record.issues : [];
  const extensionModules =
    extensionsConfigRecord && Array.isArray(extensionsConfigRecord.modules)
      ? (extensionsConfigRecord.modules as unknown[])
      : [];

  const artifact = {
    ...record,
    schemaVersion: LIFECYCLE_SCHEMA_VERSION,
    application: {
      name: applicationRecord && typeof applicationRecord.name === 'string' ? applicationRecord.name : LIFECYCLE_APPLICATION_NAME,
      version: applicationRecord && typeof applicationRecord.version === 'string' ? applicationRecord.version : readPackageVersion(),
    },
    projectRoot: typeof record.projectRoot === 'string' ? path.resolve(record.projectRoot) : currentProjectRoot,
    status: isLifecycleStatusValue(record.status) ? record.status : 'recovery-required',
    createdAt: typeof record.createdAt === 'string' ? record.createdAt : nowIso(),
    updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : nowIso(),
    lastOperation: {
      name: lastOperationRecord && isLifecycleOperationNameValue(lastOperationRecord.name) ? lastOperationRecord.name : 'diagnose',
      status: lastOperationRecord && isLifecycleOperationStatusValue(lastOperationRecord.status) ? lastOperationRecord.status : 'failed',
      startedAt: lastOperationRecord && typeof lastOperationRecord.startedAt === 'string' ? lastOperationRecord.startedAt : nowIso(),
      finishedAt: lastOperationRecord && typeof lastOperationRecord.finishedAt === 'string' ? lastOperationRecord.finishedAt : undefined,
      error: lastOperationRecord && typeof lastOperationRecord.error === 'string' ? lastOperationRecord.error : undefined,
    },
    extensionsConfig: {
      ...(extensionsConfigRecord ?? {}),
      modules: extensionModules.map((entry: unknown) => normalizeLinkedModuleRecord(entry)),
    },
    backups: backupRecords as LifecycleBackup[],
    archives: archiveRecords as LifecycleArchive[],
    issues: issueRecords as LifecycleIssue[],
    notes: isStringArray(record.notes) ? record.notes : undefined,
  } as LifecycleArtifact;

  return { artifact, issues };
}

export function inspectLifecycleArtifact(projectRoot: string): LifecycleArtifactInspection {
  const artifactPath = getLifecycleArtifactPath(projectRoot);
  if (!existsSync(artifactPath)) {
    return {
      exists: false,
      valid: true,
      artifact: null,
      issues: [],
      artifactPath,
    };
  }

  try {
    const parsed = JSON.parse(readFileSync(artifactPath, 'utf-8'));
    const validation = validateLifecycleArtifactData(artifactPath, parsed);
    const hasFatalValidationIssue = validation.issues.some((issue) => issue.severity === 'critical');

    return {
      exists: true,
      valid: !hasFatalValidationIssue && validation.artifact !== null,
      artifact: validation.artifact,
      issues: validation.issues,
      artifactPath,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      exists: true,
      valid: false,
      artifact: null,
      artifactPath,
      error: message,
      issues: [
        buildIssue(
          'lifecycle-artifact-corrupted',
          'critical',
          'Lifecycle artifact is corrupted',
          'The lifecycle artifact could not be parsed as JSON.',
          artifactPath,
          true,
          'Export a diagnostic report, then rebuild the artifact from a verified installation or backup.',
          'high',
          true,
          ['read lifecycle artifact'],
          true,
          'A repaired lifecycle artifact will replace the corrupted copy after confirmation.',
          'refresh-artifact',
          [`Checked path: ${artifactPath}`, `Parse error: ${message}`]
        ),
      ],
    };
  }
}

function buildIssue(
  id: string,
  severity: LifecycleSeverity,
  title: string,
  message: string,
  pathLabel: string | undefined,
  blocksLifecycle: boolean,
  recommendedSolution: string,
  riskLevel: 'low' | 'medium' | 'high',
  reversible: boolean,
  requiredPermissions: string[],
  confirmationRequired: boolean,
  expectedResult: string,
  safeFix?: LifecycleFixId,
  evidence: string[] = []
): LifecycleIssue {
  return {
    id,
    severity,
    title,
    message,
    evidence,
    path: pathLabel,
    blocksLifecycle,
    recommendedSolution,
    riskLevel,
    reversible,
    requiredPermissions,
    confirmationRequired,
    expectedResult,
    safeFix,
  };
}

interface LifecycleBackupRoots {
  projectRoot: string;
  backupRoot: string;
}

interface StagedLifecycleBackupFile extends LifecycleBackupFile {
  targetPath: string;
  contents: Buffer;
  mode: number;
}

interface LifecycleRecoveryEntry {
  path: string;
  field: string;
  targetPath: string;
  exists: boolean;
  mode?: number;
  size?: number;
  checksum?: string;
  recoveryFilePath?: string;
  recoveryFileRelativePath?: string;
}

interface LifecycleRecoveryMaterial {
  relativeDirectoryPath: string;
  createdRecoveryRoot: boolean;
  entries: LifecycleRecoveryEntry[];
}

function isStrictlyWithinPath(rootPath: string, candidatePath: string): boolean {
  const relativePath = path.relative(rootPath, candidatePath);
  return (
    relativePath.length > 0 &&
    relativePath !== '..' &&
    !relativePath.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relativePath)
  );
}

function sameNormalizedPath(firstPath: string, secondPath: string): boolean {
  const first = path.normalize(path.resolve(firstPath));
  const second = path.normalize(path.resolve(secondPath));
  return process.platform === 'win32'
    ? first.toLowerCase() === second.toLowerCase()
    : first === second;
}

function isMissingPathError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as NodeJS.ErrnoException).code === 'ENOENT'
  );
}

function resolveLifecycleBackupRoots(projectRoot: string, allowMissing: boolean): LifecycleBackupRoots | null {
  let projectRootRealPath: string;
  try {
    projectRootRealPath = realpathSync(projectRoot);
    if (!fs.statSync(projectRootRealPath).isDirectory()) {
      throw new Error('Selected project root is not a directory');
    }
  } catch {
    throw new LifecycleBackupError('projectRoot');
  }

  let currentPath = projectRootRealPath;
  for (const segment of ['.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR]) {
    currentPath = path.join(currentPath, segment);
    let stats: ReturnType<typeof lstatSync>;
    try {
      stats = lstatSync(currentPath);
    } catch (error) {
      if (allowMissing && isMissingPathError(error)) {
        return null;
      }
      throw new LifecycleBackupError('backup.root');
    }

    if (stats.isSymbolicLink() || !stats.isDirectory()) {
      throw new LifecycleBackupError('backup.root');
    }

    try {
      const resolvedPath = realpathSync(currentPath);
      if (!isStrictlyWithinPath(projectRootRealPath, resolvedPath)) {
        throw new Error('Lifecycle backup root escapes the project');
      }
      currentPath = resolvedPath;
    } catch {
      throw new LifecycleBackupError('backup.root');
    }
  }

  return { projectRoot: projectRootRealPath, backupRoot: currentPath };
}

function validateBackupId(value: unknown, field: string): string {
  if (
    typeof value !== 'string' ||
    value.length === 0 ||
    value !== value.trim() ||
    value === '.' ||
    value === '..' ||
    /[\\/:\0]/.test(value) ||
    path.isAbsolute(value) ||
    path.win32.isAbsolute(value)
  ) {
    throw new LifecycleBackupError(field);
  }
  return value;
}

function validateBackupDirectory(
  roots: LifecycleBackupRoots,
  id: string,
  pathValue: unknown,
  field: string
): string {
  const backupId = validateBackupId(id, 'id');
  const expectedPath = path.join(roots.backupRoot, backupId);
  let expectedStats: ReturnType<typeof lstatSync>;
  try {
    expectedStats = lstatSync(expectedPath);
  } catch {
    throw new LifecycleBackupError(field);
  }
  if (expectedStats.isSymbolicLink() || !expectedStats.isDirectory()) {
    throw new LifecycleBackupError(field);
  }

  let expectedRealPath: string;
  try {
    expectedRealPath = realpathSync(expectedPath);
  } catch {
    throw new LifecycleBackupError(field);
  }
  if (!isStrictlyWithinPath(roots.backupRoot, expectedRealPath)) {
    throw new LifecycleBackupError(field);
  }

  if (typeof pathValue !== 'string' || pathValue.length === 0 || pathValue !== pathValue.trim()) {
    throw new LifecycleBackupError(field);
  }

  const segments = pathValue.split(/[\\/]+/);
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    throw new LifecycleBackupError(field);
  }

  if (path.isAbsolute(pathValue) || path.win32.isAbsolute(pathValue)) {
    if (!sameNormalizedPath(pathValue, expectedRealPath)) {
      throw new LifecycleBackupError(field);
    }
  } else {
    const normalized = path.normalize(pathValue.replace(/[\\/]+/g, path.sep));
    if (normalized !== backupId) {
      throw new LifecycleBackupError(field);
    }
  }

  return expectedRealPath;
}

function normalizeBackupFilePath(value: unknown, projectRoot: string, field: string): string {
  if (
    typeof value !== 'string' ||
    value.length === 0 ||
    value !== value.trim() ||
    value.includes(':') ||
    value.includes('\0') ||
    path.isAbsolute(value) ||
    path.win32.isAbsolute(value)
  ) {
    throw new LifecycleBackupError(field);
  }

  const segments = value.split(/[\\/]+/);
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    throw new LifecycleBackupError(field);
  }

  const normalizedPath = value.replace(/[\\/]+/g, path.sep);
  const targetPath = path.resolve(projectRoot, normalizedPath);
  if (!isStrictlyWithinPath(projectRoot, targetPath)) {
    throw new LifecycleBackupError(field);
  }
  return path.relative(projectRoot, targetPath);
}

function isLifecycleBackupRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateLifecycleBackupManifest(
  value: unknown,
  roots: LifecycleBackupRoots,
  backupPath: string,
  expectedId: string
): LifecycleBackup {
  if (!isLifecycleBackupRecord(value)) {
    throw new LifecycleBackupError('manifest');
  }

  const id = validateBackupId(value.id, 'id');
  if (id !== expectedId) {
    throw new LifecycleBackupError('id');
  }
  if (typeof value.createdAt !== 'string' || !Number.isFinite(Date.parse(value.createdAt))) {
    throw new LifecycleBackupError('createdAt');
  }
  if (typeof value.reason !== 'string') {
    throw new LifecycleBackupError('reason');
  }
  const resolvedBackupPath = validateBackupDirectory(roots, id, value.path, 'backup.path');
  if (!sameNormalizedPath(resolvedBackupPath, backupPath)) {
    throw new LifecycleBackupError('path');
  }
  if (!Array.isArray(value.files)) {
    throw new LifecycleBackupError('files');
  }

  const files: LifecycleBackupFile[] = value.files.map((entry, index) => {
    const field = `files[${index}]`;
    if (!isLifecycleBackupRecord(entry)) {
      throw new LifecycleBackupError(field);
    }
    const filePath = normalizeBackupFilePath(entry.path, roots.projectRoot, `${field}.path`);
    if (typeof entry.checksum !== 'string' || !/^[a-f0-9]{64}$/i.test(entry.checksum)) {
      throw new LifecycleBackupError(`${field}.checksum`);
    }
    if (typeof entry.size !== 'number' || !Number.isSafeInteger(entry.size) || entry.size < 0) {
      throw new LifecycleBackupError(`${field}.size`);
    }
    return { path: filePath, checksum: entry.checksum, size: entry.size };
  });

  const filePathKeys = files.map((file) => (
    process.platform === 'win32' ? file.path.toLowerCase() : file.path
  ));
  for (let index = 0; index < filePathKeys.length; index += 1) {
    for (let otherIndex = index + 1; otherIndex < filePathKeys.length; otherIndex += 1) {
      const firstPath = filePathKeys[index];
      const secondPath = filePathKeys[otherIndex];
      if (
        firstPath === secondPath ||
        firstPath.startsWith(`${secondPath}${path.sep}`) ||
        secondPath.startsWith(`${firstPath}${path.sep}`)
      ) {
        throw new LifecycleBackupError(`files[${otherIndex}].path`);
      }
    }
  }

  return {
    id,
    createdAt: value.createdAt,
    reason: value.reason,
    path: backupPath,
    files,
  };
}

function getLatestBackup(projectRoot: string): LifecycleBackup | null {
  const roots = resolveLifecycleBackupRoots(projectRoot, true);
  if (!roots) {
    return null;
  }

  let entries: string[];
  try {
    entries = fs.readdirSync(roots.backupRoot);
  } catch {
    throw new LifecycleBackupError('backup.root');
  }

  const backupDirectories: string[] = [];
  for (const entry of entries) {
    const entryPath = path.join(roots.backupRoot, entry);
    let stats: ReturnType<typeof lstatSync>;
    try {
      stats = lstatSync(entryPath);
    } catch {
      throw new LifecycleBackupError('backup.directory');
    }
    if (stats.isSymbolicLink()) {
      throw new LifecycleBackupError('backup.directory');
    }
    if (stats.isDirectory()) {
      backupDirectories.push(entry);
    }
  }

  backupDirectories.sort((first, second) => second.localeCompare(first));
  const latestId = backupDirectories[0];
  if (!latestId) {
    return null;
  }

  const backupPath = validateBackupDirectory(roots, latestId, latestId, 'backup.directory');
  const manifestPath = path.join(backupPath, 'manifest.json');
  try {
    const manifestStats = lstatSync(manifestPath);
    if (manifestStats.isSymbolicLink() || !manifestStats.isFile()) {
      throw new LifecycleBackupError('manifest.json');
    }
  } catch (error) {
    if (error instanceof LifecycleBackupError) throw error;
    throw new LifecycleBackupError('manifest.json');
  }

  const manifest = safeReadJson(manifestPath);
  if (!manifest) {
    throw new LifecycleBackupError('manifest.json');
  }
  return validateLifecycleBackupManifest(manifest, roots, backupPath, latestId);
}

function moduleUpgradeIssues(projectRoot: string, artifact: LifecycleArtifact | null): LifecycleIssue[] {
  const loaded = loadExtensionsConfig(projectRoot);
  if (!loaded.exists || !loaded.valid) {
    return [];
  }

  const issues: LifecycleIssue[] = [];
  const modules = Array.isArray(loaded.config.modules) ? loaded.config.modules : [];
  for (const moduleEntry of modules) {
    const normalized = normalizeLinkedModuleRecord(moduleEntry);
    const found = findModule(normalized.name);

    if (!found) {
      issues.push(
        buildIssue(
          `linked-module-missing:${normalized.name}`,
          'warning',
          `Linked module missing from repository: ${normalized.name}`,
          `The linked module ${normalized.name} no longer resolves in this checkout.`,
          normalized.name,
          false,
          'Re-link the module or remove the stale record from .augment/extensions.json.',
          'medium',
          true,
          ['read module tree'],
          true,
          'The stale record will be replaced or removed.',
          'refresh-artifact',
          [`Linked module snapshot version: ${normalized.version}`]
        )
      );
      continue;
    }

    const currentVersion = found.metadata.version;
    try {
      if (compareSemanticVersions(currentVersion, normalized.version) > 0) {
        issues.push(
          buildIssue(
            `module-upgrade-available:${normalized.name}`,
            'info',
            `Module upgrade available: ${normalized.name}`,
            `The repository now ships ${currentVersion}, which is newer than the linked version ${normalized.version}.`,
            normalized.name,
            false,
            `Run augx upgrade ${normalized.name} or augx update to refresh the linked module record.`,
            'low',
            true,
            ['read module tree', 'write .augment/extensions.json'],
            false,
            'The linked module record will match the latest local module version.',
            'refresh-artifact',
            [`Linked version: ${normalized.version}`, `Repository version: ${currentVersion}`]
          )
        );
      }
    } catch {
      continue;
    }
  }

  if (artifact && semver.valid(artifact.application.version) && semver.valid(readPackageVersion())) {
    const currentAppVersion = readPackageVersion();
    if (semver.gt(currentAppVersion, artifact.application.version)) {
      issues.push(
        buildIssue(
          'application-upgrade-available',
          'info',
          'Application upgrade available',
          `The stored lifecycle artifact records ${artifact.application.version}, but the current package is ${currentAppVersion}.`,
          getLifecycleArtifactPath(projectRoot),
          false,
          'Run the CLI upgrade path for the package, then refresh the lifecycle artifact.',
          'low',
          true,
          ['read package metadata'],
          false,
          'The lifecycle artifact will reflect the current package version.',
          'refresh-artifact',
          [`Stored application version: ${artifact.application.version}`, `Current application version: ${currentAppVersion}`]
        )
      );
    }
  }

  return issues;
}

function detectCoreIssues(
  projectRoot: string,
  artifact: LifecycleArtifact | null,
  artifactKnownPresent: boolean = Boolean(artifact)
): LifecycleIssue[] {
  const issues: LifecycleIssue[] = [];
  const configPath = path.join(projectRoot, AUGMENT_CONFIG_PATH);
  const config = loadExtensionsConfig(projectRoot);

  if (!config.exists) {
    issues.push(
      buildIssue(
        'missing-installation',
        'critical',
        'Augment Extensions is not installed',
        'No .augment/extensions.json file was found in this project.',
        AUGMENT_CONFIG_PATH,
        true,
        'Run augx init to create the project installation, or restore a retained lifecycle artifact.',
        'high',
        true,
        ['write .augment'],
        false,
        'A new .augment/extensions.json file will be created.',
        'recreate-config',
        [`Checked path: ${configPath}`]
      )
    );
    return issues;
  }

  if (!config.valid) {
    issues.push(
      buildIssue(
        'invalid-installation-config',
        'critical',
        'The installation configuration is invalid',
        config.error || 'The .augment/extensions.json file could not be parsed.',
        AUGMENT_CONFIG_PATH,
        true,
        'Restore the last backup or recreate the installation configuration from the lifecycle artifact.',
        'high',
        true,
        ['write .augment'],
        true,
        'A valid .augment/extensions.json file will replace the invalid one.',
        'restore-backup',
        [`Checked path: ${configPath}`]
      )
    );
    return issues;
  }

  const modules = Array.isArray(config.config.modules) ? config.config.modules.map(normalizeLinkedModuleRecord) : [];
  if (modules.length === 0 && !artifactKnownPresent) {
    issues.push(
      buildIssue(
        'installation-detected',
        'info',
        'Installation detected',
        'The project has a valid .augment/extensions.json file, but no lifecycle artifact has been written yet.',
        AUGMENT_CONFIG_PATH,
        false,
        'Run augx lifecycle status or augx lifecycle repair to create the canonical lifecycle artifact.',
        'low',
        true,
        ['write .augment'],
        false,
        'The lifecycle artifact will be created and the installation will be tracked.',
        'refresh-artifact',
        ['A valid configuration file exists, but no lifecycle artifact is present.']
      )
    );
  }

  const characterCountRule = path.join(projectRoot, AUGMENT_RULES_DIR, 'character-count-management.md');
  if (!existsSync(characterCountRule)) {
    issues.push(
      buildIssue(
        'missing-core-rule-character-count',
        'high',
        'Character count rule is missing',
        'The canonical .augment/rules/character-count-management.md file is absent.',
        path.join(AUGMENT_RULES_DIR, 'character-count-management.md'),
        false,
        'Run augx lifecycle repair to reinstall the core rule set.',
        'medium',
        true,
        ['write .augment/rules'],
        false,
        'The character count rule will be restored.',
        'reinstall-core-rules',
        [`Checked path: ${characterCountRule}`]
      )
    );
  }

  const emDashRule = path.join(projectRoot, AUGMENT_RULES_DIR, 'no-em-dash.md');
  if (!existsSync(emDashRule)) {
    issues.push(
      buildIssue(
        'missing-core-rule-em-dash',
        'high',
        'No-em-dash rule is missing',
        'The canonical .augment/rules/no-em-dash.md file is absent.',
        path.join(AUGMENT_RULES_DIR, 'no-em-dash.md'),
        false,
        'Run augx lifecycle repair to reinstall the core rule set.',
        'medium',
        true,
        ['write .augment/rules'],
        false,
        'The no-em-dash rule will be restored.',
        'reinstall-core-rules',
        [`Checked path: ${emDashRule}`]
      )
    );
  }

  const commandHelp = path.join(projectRoot, COMMAND_HELP_PATH);
  if (!existsSync(commandHelp)) {
    issues.push(
      buildIssue(
        'missing-command-help',
        'warning',
        'Command help reference is missing',
        'The .augment/COMMAND_HELP.md file has not been generated.',
        COMMAND_HELP_PATH,
        false,
        'Run augx lifecycle repair to regenerate command help.',
        'low',
        true,
        ['write .augment'],
        false,
        'The command help reference will be regenerated.',
        'rebuild-command-help',
        [`Checked path: ${commandHelp}`]
      )
    );
  }

  const promptsDir = path.join(projectRoot, AI_PROMPTS_DIR);
  if (!existsSync(promptsDir)) {
    issues.push(
      buildIssue(
        'missing-ai-prompts-directory',
        'warning',
        'ai-prompts directory is missing',
        'The ai-prompts source directory could not be found in the project root.',
        AI_PROMPTS_DIR,
        false,
        'Restore the directory from the repository or re-clone the checkout before continuing.',
        'medium',
        true,
        ['read repository files'],
        false,
        'The ai-prompts directory will be available again.',
        artifact?.archives.length ? 'restore-ai-prompts-directory' : undefined,
        [`Checked path: ${promptsDir}`]
      )
    );
  } else if ((artifact?.archives ?? []).length === 0) {
    issues.push(
      buildIssue(
        'missing-ai-prompts-archive',
        'info',
        'ai-prompts archive is missing',
        'The lifecycle artifact does not yet retain a ZIP archive of the ai-prompts directory.',
        AI_PROMPTS_DIR,
        false,
        'Run augx lifecycle repair to archive ai-prompts safely.',
        'low',
        true,
        ['write .augment/lifecycle'],
        false,
        'A ZIP archive of ai-prompts will be retained in the lifecycle artifact.',
        'rebuild-ai-prompts-archive',
        [`Checked path: ${promptsDir}`]
      )
    );
  }

  const backup = getLatestBackup(projectRoot);
  if (backup) {
    issues.push(
      buildIssue(
        'rollback-available',
        'info',
        'Rollback is available',
        `A backup exists at ${path.relative(projectRoot, backup.path)}`,
        path.relative(projectRoot, backup.path),
        false,
        'Run augx lifecycle rollback to restore the retained backup if the current state is not correct.',
        'low',
        true,
        ['read backup files', 'write .augment'],
        true,
        'The last known good installation state will be restored.',
        'restore-backup',
        [`Backup id: ${backup.id}`, `Backup reason: ${backup.reason}`]
      )
    );
  }

  const artifactIssues = artifact?.issues ?? [];
  for (const issue of artifactIssues) {
    if (issue.severity === 'critical' || issue.severity === 'high') {
      issues.push(issue);
    }
  }

  issues.push(...moduleUpgradeIssues(projectRoot, artifact));

  return issues;
}

function deriveLifecycleStatus(
  projectRoot: string,
  artifact: LifecycleArtifact | null,
  issues: LifecycleIssue[]
): LifecycleStatus {
  if (hasLifecycleValidationIssue(issues)) {
    return 'recovery-required';
  }

  if (!artifact) {
    const config = loadExtensionsConfig(projectRoot);
    if (!config.exists) {
      return 'not-installed';
    }
    if (!config.valid) {
      return 'installation-failed';
    }
    return 'installation-detected';
  }

  if (artifact.lastOperation.status === 'running') {
    switch (artifact.lastOperation.name) {
      case 'init':
        return 'installation-in-progress';
      case 'upgrade':
      case 'update':
        return 'upgrade-in-progress';
      case 'rollback':
        return 'rollback-in-progress';
      case 'self-remove':
        return 'uninstallation-in-progress';
      case 'repair':
        return 'repair-in-progress';
      case 'diagnose':
        return 'diagnostic-analysis-in-progress';
      default:
        return 'diagnostic-analysis-in-progress';
    }
  }

  if (artifact.lastOperation.status === 'failed') {
    if (artifact.lastOperation.name === 'self-remove') {
      return 'uninstallation-partially-completed';
    }
    if (artifact.lastOperation.name === 'rollback') {
      return 'recovery-required';
    }
    return 'recovery-required';
  }

  if (!existsSync(path.join(projectRoot, AUGMENT_CONFIG_PATH))) {
    if (artifact.backups.length > 0) {
      return 'rollback-available';
    }
    return 'recovery-required';
  }

  const config = loadExtensionsConfig(projectRoot);
  if (!config.valid) {
    return 'installation-failed';
  }

  const missingCoreFiles = issues.some((issue) =>
    issue.safeFix === 'reinstall-core-rules' || issue.safeFix === 'rebuild-command-help'
  );
  if (missingCoreFiles) {
    return 'installation-partially-completed';
  }

  if (issues.some((issue) => issue.id === 'rollback-available')) {
    return 'rollback-available';
  }

  if (issues.some((issue) => issue.id === 'application-upgrade-available' || issue.id.startsWith('module-upgrade-available'))) {
    return 'upgrade-available';
  }

  if (artifact.status === 'uninstallation-pending-confirmation') {
    return 'uninstallation-pending-confirmation';
  }

  if (artifact.status === 'uninstallation-completed') {
    return 'uninstallation-completed';
  }

  return 'installation-completed';
}

function createDefaultOperation(name: LifecycleOperationName): LifecycleOperation {
  return {
    name,
    status: 'running',
    startedAt: nowIso(),
  };
}

function mergeOperations(
  existing: LifecycleOperation | undefined,
  override?: Partial<LifecycleOperation>
): LifecycleOperation {
  if (!existing) {
    return {
      name: override?.name ?? 'diagnose',
      status: override?.status ?? 'running',
      startedAt: override?.startedAt ?? nowIso(),
      finishedAt: override?.finishedAt,
      error: override?.error,
    };
  }

  return {
    ...existing,
    ...override,
  };
}

export function loadLifecycleArtifact(projectRoot: string): LifecycleArtifact | null {
  const inspection = inspectLifecycleArtifact(projectRoot);
  return inspection.valid ? inspection.artifact : null;
}

export function writeLifecycleArtifact(
  projectRoot: string,
  artifact: LifecycleArtifact,
  options: { allowOverwriteInvalidArtifact?: boolean } = {}
): LifecycleArtifact {
  const roots = ensureLifecycleDirectories(projectRoot);
  const artifactRelativePath = path.join('.augment', LIFECYCLE_ARTIFACT_FILE);
  const artifactPath = path.join(roots.augmentRoot, LIFECYCLE_ARTIFACT_FILE);
  validateLifecycleOutputPath(
    roots.projectRoot,
    roots.displayProjectRoot,
    artifactRelativePath,
    'file',
    true
  );
  if (existsSync(artifactPath) && !options.allowOverwriteInvalidArtifact) {
    const inspection = inspectLifecycleArtifact(projectRoot);
    if (inspection.exists && !inspection.valid) {
      throw new Error(
        `Refusing to overwrite an invalid lifecycle artifact without explicit recovery: ${artifactPath}`
      );
    }
  }
  writeJsonAtomic(artifactPath, artifact, () => {
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      artifactRelativePath,
      'file',
      true
    );
  });
  return artifact;
}

export function refreshLifecycleArtifact(
  projectRoot: string,
  options: {
    status?: LifecycleStatus;
    operation?: Partial<LifecycleOperation> & { name?: LifecycleOperationName };
    backup?: LifecycleBackup;
    archive?: LifecycleArchive;
    archives?: LifecycleArchive[];
    issues?: LifecycleIssue[];
    notes?: string[];
    allowOverwriteInvalidArtifact?: boolean;
  } = {}
): LifecycleArtifact {
  const inspection = inspectLifecycleArtifact(projectRoot);
  if (inspection.exists && !inspection.valid && !options.allowOverwriteInvalidArtifact) {
    throw new Error(
      `Refusing to refresh an invalid lifecycle artifact without explicit recovery: ${inspection.artifactPath}`
    );
  }

  const existing = inspection.valid ? inspection.artifact : null;
  const currentConfig = snapshotExtensionsConfig(projectRoot, existing ?? undefined);
  const currentIssues =
    options.issues ??
    (inspection.exists && !inspection.valid && options.allowOverwriteInvalidArtifact
      ? collectLifecycleIssuesWithoutArtifact(projectRoot)
      : detectLifecycleIssues(projectRoot));
  const currentStatus = options.status ?? deriveLifecycleStatus(projectRoot, existing, currentIssues);
  const operation = mergeOperations(existing?.lastOperation, options.operation);
  const backups = existing?.backups ? [...existing.backups] : [];
  const archives = existing?.archives ? [...existing.archives] : [];

  if (options.backup && !backups.some((item) => item.id === options.backup!.id)) {
    backups.push(options.backup);
  }

  for (const archive of [options.archive, ...(options.archives ?? [])]) {
    if (archive && !archives.some((item) => item.id === archive.id)) {
      archives.push(archive);
    }
  }

  const artifact: LifecycleArtifact = {
    schemaVersion: LIFECYCLE_SCHEMA_VERSION,
    application: {
      name: 'augment-extensions',
      version: readPackageVersion(),
    },
    projectRoot: path.resolve(projectRoot),
    status: currentStatus,
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
    lastOperation: operation,
    extensionsConfig: currentConfig,
    backups,
    archives,
    issues: currentIssues,
    notes: options.notes,
  };

  return writeLifecycleArtifact(projectRoot, artifact, {
    allowOverwriteInvalidArtifact: options.allowOverwriteInvalidArtifact,
  });
}

export function createLifecycleOperation(name: LifecycleOperationName): LifecycleOperation {
  return createDefaultOperation(name);
}

export function completeLifecycleOperation(
  operation: LifecycleOperation,
  status: LifecycleOperationStatus,
  error?: string
): LifecycleOperation {
  return {
    ...operation,
    status,
    finishedAt: nowIso(),
    error,
  };
}

export function createLifecycleBackup(
  projectRoot: string,
  reason: string
): LifecycleBackup {
  const roots = ensureLifecycleDirectories(projectRoot);
  const backupId = nowIso().replace(/[:.]/g, '-');
  const backupRelativePath = path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR, backupId);
  const backupDir = path.join(roots.backupRoot, backupId);
  validateLifecycleOutputPath(
    roots.projectRoot,
    roots.displayProjectRoot,
    backupRelativePath,
    'directory',
    true
  );
  try {
    mkdirSync(backupDir);
  } catch {
    throw new LifecycleOutputPathError(path.join(roots.displayProjectRoot, backupRelativePath));
  }
  validateLifecycleOutputPath(
    roots.projectRoot,
    roots.displayProjectRoot,
    backupRelativePath,
    'directory',
    false
  );

  const files: LifecycleBackupFile[] = [];
  const candidates = [
    AUGMENT_CONFIG_PATH,
    path.join('.augment', LIFECYCLE_ARTIFACT_FILE),
    COMMAND_HELP_PATH,
    path.join('.vscode', 'extensions.json'),
    ...CORE_RULE_BACKUP_PATHS,
  ];

  for (const relativePath of candidates) {
    const sourcePath = path.join(roots.projectRoot, relativePath);
    if (!existsSync(sourcePath)) {
      continue;
    }

    const targetPath = path.join(backupDir, relativePath);
    const targetDirectoryRelativePath = path.relative(roots.projectRoot, path.dirname(targetPath));
    ensureLifecycleDirectory(roots, targetDirectoryRelativePath);
    const targetRelativePath = path.relative(roots.projectRoot, targetPath);
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR),
      'directory',
      false
    );
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      targetRelativePath,
      'file',
      true
    );
    copyFileSync(sourcePath, targetPath, fsConstants.COPYFILE_EXCL);
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      targetRelativePath,
      'file',
      false
    );
    files.push({
      path: relativePath,
      checksum: checksumFile(targetPath),
      size: fs.statSync(targetPath).size,
    });
  }

  const backup: LifecycleBackup = {
    id: backupId,
    createdAt: nowIso(),
    reason,
    path: backupDir,
    files,
  };

  const manifestRelativePath = path.join(backupRelativePath, 'manifest.json');
  writeJsonAtomic(path.join(backupDir, 'manifest.json'), { ...backup, path: backupId }, () => {
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_BACKUP_DIR),
      'directory',
      false
    );
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      backupRelativePath,
      'directory',
      false
    );
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      manifestRelativePath,
      'file',
      true
    );
  });
  return backup;
}

function validatePathComponents(
  rootPath: string,
  relativePath: string,
  field: string,
  allowMissingTarget: boolean
): string {
  const targetPath = path.resolve(rootPath, relativePath);
  if (!isStrictlyWithinPath(rootPath, targetPath)) {
    throw new LifecycleBackupError(field);
  }

  const segments = path.relative(rootPath, targetPath).split(path.sep).filter(Boolean);
  let currentPath = rootPath;
  for (let index = 0; index < segments.length; index += 1) {
    currentPath = path.join(currentPath, segments[index]);
    const isTarget = index === segments.length - 1;
    let stats: ReturnType<typeof lstatSync>;
    try {
      stats = lstatSync(currentPath);
    } catch (error) {
      if (allowMissingTarget && isMissingPathError(error)) {
        return targetPath;
      }
      throw new LifecycleBackupError(field);
    }

    if (stats.isSymbolicLink() || (isTarget ? !stats.isFile() : !stats.isDirectory())) {
      throw new LifecycleBackupError(field);
    }

    try {
      const resolvedPath = realpathSync(currentPath);
      if (!isStrictlyWithinPath(rootPath, resolvedPath)) {
        throw new Error('Lifecycle backup path escapes its root');
      }
    } catch {
      throw new LifecycleBackupError(field);
    }
  }

  return targetPath;
}

function stageLifecycleBackup(projectRoot: string, backupValue: unknown): {
  backup: LifecycleBackup;
  roots: LifecycleBackupRoots;
  files: StagedLifecycleBackupFile[];
} {
  if (!isLifecycleBackupRecord(backupValue)) {
    throw new LifecycleBackupError('manifest');
  }

  const roots = resolveLifecycleBackupRoots(projectRoot, false);
  if (!roots) {
    throw new LifecycleBackupError('backup.root');
  }

  const id = validateBackupId(backupValue.id, 'id');
  const backupPath = validateBackupDirectory(roots, id, backupValue.path, 'backup.path');
  const backup = validateLifecycleBackupManifest(backupValue, roots, backupPath, id);
  const files: StagedLifecycleBackupFile[] = backup.files.map((file, index) => {
    const field = `files[${index}]`;
    const sourcePath = validatePathComponents(
      roots.backupRoot,
      path.join(backup.id, file.path),
      `${field}.path`,
      false
    );
    const targetPath = validatePathComponents(
      roots.projectRoot,
      file.path,
      `${field}.path`,
      true
    );

    let sourceStats: ReturnType<typeof lstatSync>;
    let contents: Buffer;
    try {
      sourceStats = lstatSync(sourcePath);
      contents = readFileSync(sourcePath);
    } catch {
      throw new LifecycleBackupError(`${field}.path`);
    }
    if (!sourceStats.isFile() || sourceStats.size !== file.size || contents.length !== file.size) {
      throw new LifecycleBackupError(`${field}.size`);
    }

    const checksum = createHash('sha256').update(contents).digest('hex');
    if (checksum !== file.checksum.toLowerCase()) {
      throw new LifecycleBackupError(`${field}.checksum`);
    }

    return {
      ...file,
      targetPath,
      contents,
      mode: sourceStats.mode & 0o777,
    };
  });

  return { backup, roots, files };
}

export function validateLifecycleBackup(
  projectRoot: string,
  backupValue: unknown,
  requiredPaths: readonly string[] = []
): LifecycleBackup {
  const staged = stageLifecycleBackup(projectRoot, backupValue);
  const validatedPaths = new Set(staged.files.map((file) => path.normalize(file.path)));

  for (const [index, requiredPath] of requiredPaths.entries()) {
    const normalizedPath = normalizeBackupFilePath(
      requiredPath,
      staged.roots.projectRoot,
      `requiredPaths[${index}]`
    );
    if (!validatedPaths.has(path.normalize(normalizedPath))) {
      throw new LifecycleBackupError(`requiredPaths[${index}]`);
    }
  }

  return staged.backup;
}

function writeStagedLifecycleFile(
  file: StagedLifecycleBackupFile,
  projectRoot: string,
  field: string
): void {
  mkdirSync(path.dirname(file.targetPath), { recursive: true });
  validatePathComponents(projectRoot, file.path, field, true);

  const temporaryPath = path.join(
    path.dirname(file.targetPath),
    `.${path.basename(file.targetPath)}.restore-${randomUUID()}.tmp`
  );
  let temporaryFileCreated = false;
  try {
    writeFileSync(temporaryPath, file.contents, { flag: 'wx', mode: file.mode });
    temporaryFileCreated = true;
    fs.chmodSync(temporaryPath, file.mode);
    validatePathComponents(projectRoot, file.path, field, true);
    renameSync(temporaryPath, file.targetPath);
  } catch {
    if (temporaryFileCreated) {
      try {
        rmSync(temporaryPath, { force: true });
      } catch {
        // Preserve the safe restore error if temporary-file cleanup is denied.
      }
    }
    throw new LifecycleBackupError(field, 'restore failed for validated file');
  }
}

function writeDurableRecoveryFile(filePath: string, contents: Buffer): void {
  let descriptor: number | undefined;
  try {
    descriptor = openSync(filePath, 'wx', 0o600);
    writeFileSync(descriptor, contents);
    fs.fsyncSync(descriptor);
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        closeSync(descriptor);
      } catch {
        // Keep the original recovery-write failure.
      }
    }
    throw error;
  }
  closeSync(descriptor!);
}

function syncLifecycleRecoveryDirectories(projectRoot: string, recoveryDirectory: string): void {
  // Node cannot reliably open directories for flushing on Windows. Recovery file
  // contents are still fsynced there; supported platforms also flush directory entries.
  if (process.platform === 'win32') return;

  let currentPath = recoveryDirectory;
  while (currentPath === projectRoot || isStrictlyWithinPath(projectRoot, currentPath)) {
    const descriptor = openSync(currentPath, fsConstants.O_RDONLY);
    try {
      fs.fsyncSync(descriptor);
    } finally {
      closeSync(descriptor);
    }
    if (currentPath === projectRoot) return;
    currentPath = path.dirname(currentPath);
  }
  throw new Error('Lifecycle recovery directory escaped the project root');
}

function removeLifecycleRecoveryDirectory(
  roots: LifecycleOutputRoots,
  relativeDirectoryPath: string
): void {
  const directoryPath = path.join(roots.projectRoot, relativeDirectoryPath);
  validateLifecycleOutputPath(
    roots.projectRoot,
    roots.displayProjectRoot,
    relativeDirectoryPath,
    'directory',
    true
  );
  let stats: ReturnType<typeof lstatSync>;
  try {
    stats = lstatSync(directoryPath);
  } catch (error) {
    if (isMissingPathError(error)) return;
    throw error;
  }
  if (stats.isSymbolicLink() || !stats.isDirectory()) {
    throw new LifecycleOutputPathError(path.join(roots.displayProjectRoot, relativeDirectoryPath));
  }
  rmSync(directoryPath, { recursive: true });
}

function removeEmptyLifecycleRecoveryRoot(roots: LifecycleOutputRoots, wasCreated: boolean): void {
  if (!wasCreated) return;
  const relativePath = path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_RESTORE_RECOVERY_DIR);
  const rootPath = path.join(roots.projectRoot, relativePath);
  try {
    validateLifecycleOutputPath(roots.projectRoot, roots.displayProjectRoot, relativePath, 'directory', true);
    const stats = lstatSync(rootPath);
    if (stats.isSymbolicLink() || !stats.isDirectory()) {
      return;
    }
    fs.rmdirSync(rootPath);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (isMissingPathError(error) || code === 'ENOTEMPTY' || code === 'EEXIST') return;
    // The operation directory has already been removed; leaving an empty parent is harmless.
  }
}

function removeLifecycleRecoveryMaterial(
  roots: LifecycleOutputRoots,
  recovery: LifecycleRecoveryMaterial
): void {
  removeLifecycleRecoveryDirectory(roots, recovery.relativeDirectoryPath);
  removeEmptyLifecycleRecoveryRoot(roots, recovery.createdRecoveryRoot);
}

function createLifecycleRecoveryMaterial(
  roots: LifecycleOutputRoots,
  stagedFiles: StagedLifecycleBackupFile[]
): LifecycleRecoveryMaterial {
  const recoveryRootRelativePath = path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_RESTORE_RECOVERY_DIR);
  let createdRecoveryRoot = false;
  let operationDirectoryCreated = false;
  const relativeDirectoryPath = path.join(recoveryRootRelativePath, randomUUID());
  const directoryPath = path.join(roots.projectRoot, relativeDirectoryPath);

  try {
    try {
      lstatSync(path.join(roots.projectRoot, recoveryRootRelativePath));
    } catch (error) {
      if (isMissingPathError(error)) createdRecoveryRoot = true;
      else throw error;
    }
    ensureLifecycleDirectory(roots, recoveryRootRelativePath);
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      relativeDirectoryPath,
      'directory',
      true
    );
    mkdirSync(directoryPath);
    operationDirectoryCreated = true;
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      relativeDirectoryPath,
      'directory',
      false
    );

    const entries: LifecycleRecoveryEntry[] = [];
    for (const [index, file] of stagedFiles.entries()) {
      const field = `files[${index}].path`;
      const targetPath = validatePathComponents(roots.projectRoot, file.path, field, true);
      let targetStats: ReturnType<typeof lstatSync>;
      try {
        targetStats = lstatSync(targetPath);
      } catch (error) {
        if (isMissingPathError(error)) {
          entries.push({ path: file.path, field, targetPath, exists: false });
          continue;
        }
        throw new LifecycleBackupError(field, 'restore failed for validated file');
      }
      if (targetStats.isSymbolicLink() || !targetStats.isFile()) {
        throw new LifecycleBackupError(field);
      }

      let contents: Buffer;
      try {
        contents = readFileSync(targetPath);
      } catch {
        throw new LifecycleBackupError(field, 'restore failed for validated file');
      }
      const recoveryFileRelativePath = path.join(relativeDirectoryPath, `${index}.bin`);
      const recoveryFilePath = path.join(roots.projectRoot, recoveryFileRelativePath);
      validateLifecycleOutputPath(
        roots.projectRoot,
        roots.displayProjectRoot,
        recoveryFileRelativePath,
        'file',
        true
      );
      writeDurableRecoveryFile(recoveryFilePath, contents);
      validateLifecycleOutputPath(
        roots.projectRoot,
        roots.displayProjectRoot,
        recoveryFileRelativePath,
        'file',
        false
      );
      entries.push({
        path: file.path,
        field,
        targetPath,
        exists: true,
        mode: targetStats.mode & 0o777,
        size: contents.length,
        checksum: createHash('sha256').update(contents).digest('hex'),
        recoveryFilePath,
        recoveryFileRelativePath,
      });
    }

    const manifestPathRelative = path.join(relativeDirectoryPath, 'manifest.json');
    const manifestPath = path.join(roots.projectRoot, manifestPathRelative);
    const manifest = {
      schemaVersion: 1,
      createdAt: nowIso(),
      files: entries.map((entry) => ({
        path: entry.path,
        exists: entry.exists,
        ...(entry.exists
          ? {
              mode: entry.mode,
              size: entry.size,
              checksum: entry.checksum,
              recoveryFile: entry.recoveryFileRelativePath,
            }
          : {}),
      })),
    };
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      manifestPathRelative,
      'file',
      true
    );
    writeDurableRecoveryFile(manifestPath, Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`));
    validateLifecycleOutputPath(
      roots.projectRoot,
      roots.displayProjectRoot,
      manifestPathRelative,
      'file',
      false
    );
    syncLifecycleRecoveryDirectories(roots.projectRoot, directoryPath);
    return { relativeDirectoryPath, createdRecoveryRoot, entries };
  } catch (error) {
    if (operationDirectoryCreated) {
      try {
        removeLifecycleRecoveryDirectory(roots, relativeDirectoryPath);
      } catch {
        // Do not mutate project targets if recovery preparation was incomplete.
      }
    }
    try {
      removeEmptyLifecycleRecoveryRoot(roots, createdRecoveryRoot);
    } catch {
      // Preserve the preparation error; no project target has been changed.
    }
    if (error instanceof LifecycleBackupError || error instanceof LifecycleOutputPathError) throw error;
    throw new LifecycleBackupError('pre-restore recovery material', 'restore failed for validated file');
  }
}

function restoreLifecycleRecoveryEntry(
  roots: LifecycleOutputRoots,
  entry: LifecycleRecoveryEntry
): void {
  const targetPath = validatePathComponents(roots.projectRoot, entry.path, entry.field, true);
  if (!entry.exists) {
    let targetStats: ReturnType<typeof lstatSync>;
    try {
      targetStats = lstatSync(targetPath);
    } catch (error) {
      if (isMissingPathError(error)) return;
      throw error;
    }
    if (targetStats.isSymbolicLink() || !targetStats.isFile()) {
      throw new LifecycleBackupError(entry.field);
    }
    unlinkSync(targetPath);
    return;
  }

  const recoveryFileRelativePath = entry.recoveryFileRelativePath!;
  validateLifecycleOutputPath(
    roots.projectRoot,
    roots.displayProjectRoot,
    recoveryFileRelativePath,
    'file',
    false
  );
  const recoveryStats = lstatSync(entry.recoveryFilePath!);
  if (recoveryStats.isSymbolicLink() || !recoveryStats.isFile()) {
    throw new LifecycleBackupError(entry.field);
  }
  const contents = readFileSync(entry.recoveryFilePath!);
  const checksum = createHash('sha256').update(contents).digest('hex');
  if (contents.length !== entry.size || checksum !== entry.checksum) {
    throw new LifecycleBackupError(entry.field);
  }

  if (entry.path === AUGMENT_CONFIG_PATH) {
    validatePathComponents(roots.projectRoot, entry.path, entry.field, true);
    writeExtensionsConfigContentsAtomically(entry.targetPath, contents.toString('utf-8'), entry.mode);
    return;
  }

  writeStagedLifecycleFile(
    {
      path: entry.path,
      targetPath,
      contents,
      mode: entry.mode!,
      size: entry.size!,
      checksum: entry.checksum!,
    },
    roots.projectRoot,
    entry.field
  );
}

export function restoreLifecycleBackup(
  projectRoot: string,
  backup: LifecycleBackup,
  options: { paths?: readonly string[] } = {}
): LifecycleBackup {
  const stagedAll = stageLifecycleBackup(projectRoot, backup);
  const staged = options.paths
    ? {
        ...stagedAll,
        files: options.paths.map((requestedPath, index) => {
          const normalizedPath = normalizeBackupFilePath(
            requestedPath,
            stagedAll.roots.projectRoot,
            `paths[${index}]`
          );
          const match = stagedAll.files.find((file) => path.normalize(file.path) === path.normalize(normalizedPath));
          if (!match) throw new LifecycleBackupError(`paths[${index}]`);
          return match;
        }),
      }
    : stagedAll;
  return withExtensionsConfigTransaction(staged.roots.projectRoot, (transaction) => {
    const recoveryRoots = resolveLifecycleOutputRoots(staged.roots.projectRoot);
    const recovery = createLifecycleRecoveryMaterial(recoveryRoots, staged.files);
    const committedEntries: LifecycleRecoveryEntry[] = [];
    let failedIndex = 0;
    try {
      for (const [index, file] of staged.files.entries()) {
        failedIndex = index;
        const field = `files[${index}].path`;
        validatePathComponents(staged.roots.projectRoot, file.path, field, true);
        if (file.path === AUGMENT_CONFIG_PATH) {
          transaction.replaceContents(file.contents.toString('utf-8'));
        } else {
          writeStagedLifecycleFile(file, staged.roots.projectRoot, field);
        }
        committedEntries.push(recovery.entries[index]);
      }
    } catch {
      const compensationFailures: string[] = [];
      for (const entry of committedEntries.slice().reverse()) {
        try {
          restoreLifecycleRecoveryEntry(recoveryRoots, entry);
        } catch {
          compensationFailures.push(entry.path);
        }
      }
      if (compensationFailures.length > 0) {
        throw new LifecycleBackupPartialRecoveryError(
          recovery.relativeDirectoryPath,
          compensationFailures
        );
      }
      try {
        removeLifecycleRecoveryMaterial(recoveryRoots, recovery);
      } catch {
        throw new LifecycleBackupRecoveryCleanupError(
          recovery.relativeDirectoryPath,
          'failed but returned all targets to their pre-restore state'
        );
      }
      throw new LifecycleBackupError(`files[${failedIndex}].path`, 'restore failed for validated file');
    }

    try {
      removeLifecycleRecoveryMaterial(recoveryRoots, recovery);
    } catch {
      throw new LifecycleBackupRecoveryCleanupError(recovery.relativeDirectoryPath, 'committed all backup files');
    }
    return staged.backup;
  });
}

export function restoreExtensionsConfigFromArtifact(projectRoot: string): LifecycleArtifact | null {
  return withExtensionsConfigTransaction(projectRoot, (transaction) => {
    const inspection = inspectLifecycleArtifact(projectRoot);
    if (!inspection.valid || !inspection.artifact) {
      return null;
    }
    if (transaction.loaded.exists && transaction.loaded.valid) {
      return null;
    }

    ensureLifecycleDirectories(projectRoot);
    const config: ExtensionsConfig = {
      ...stableClone(inspection.artifact.extensionsConfig),
      modules: Array.isArray(inspection.artifact.extensionsConfig.modules)
        ? inspection.artifact.extensionsConfig.modules.map((entry) => normalizeLinkedModuleRecord(entry))
        : [],
    };

    transaction.commit(config);
    return refreshLifecycleArtifact(projectRoot, {
      status: 'installation-completed',
      operation: {
        name: 'repair',
        status: 'succeeded',
        startedAt: nowIso(),
        finishedAt: nowIso(),
      },
      notes: ['Restored .augment/extensions.json from the retained lifecycle artifact.'],
    });
  });
}

function resolveAiPromptsArchiveSource(projectRoot: string): string {
  const promptsDir = path.join(projectRoot, AI_PROMPTS_DIR);
  let promptsStat: ReturnType<typeof lstatSync>;

  try {
    promptsStat = lstatSync(promptsDir);
  } catch {
    throw new LifecycleArchiveError(
      `Source directory not found or inaccessible: ${promptsDir}. Create an in-project ai-prompts directory and retry.`
    );
  }

  if (promptsStat.isSymbolicLink()) {
    throw new LifecycleArchiveError(
      `Refusing to archive ai-prompts through a symbolic link or junction: ${promptsDir}. ` +
        'Replace it with a regular in-project directory and retry.'
    );
  }

  if (!promptsStat.isDirectory()) {
    throw new LifecycleArchiveError(
      `Refusing to archive ai-prompts because the source is not a directory: ${promptsDir}. ` +
        'Create a regular in-project directory and retry.'
    );
  }

  let resolvedProjectRoot: string;
  let resolvedPromptsDir: string;
  try {
    resolvedProjectRoot = realpathSync(projectRoot);
    resolvedPromptsDir = realpathSync(promptsDir);
  } catch {
    throw new LifecycleArchiveError(
      `Could not resolve the ai-prompts source path: ${promptsDir}. ` +
        'Check that the project and source directory are accessible, then retry.'
    );
  }

  const relativeSourcePath = path.relative(resolvedProjectRoot, resolvedPromptsDir);
  if (
    relativeSourcePath.length === 0 ||
    relativeSourcePath === '..' ||
    relativeSourcePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativeSourcePath)
  ) {
    throw new LifecycleArchiveError(
      `Refusing to archive ai-prompts because its resolved source is outside the project root: ${promptsDir}. ` +
        'Replace it with a regular directory inside the project and retry.'
    );
  }

  return resolvedPromptsDir;
}

export async function createAiPromptsArchive(
  projectRoot: string,
  reason: string
): Promise<LifecycleArchive> {
  const resolvedPromptsDir = resolveAiPromptsArchiveSource(projectRoot);
  let roots: LifecycleOutputRoots;
  try {
    roots = resolveLifecycleOutputRoots(projectRoot);
  } catch (error) {
    if (error instanceof LifecycleOutputPathError) {
      throw new LifecycleArchiveError(error.message);
    }
    throw error;
  }
  const archiveId = nowIso().replace(/[:.]/g, '-');
  const archiveRelativePath = path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_ARCHIVE_DIR, `${archiveId}.zip`);
  const archivePath = path.join(roots.archiveRoot, `${archiveId}.zip`);
  let archiveResult: ZipArchiveResult;
  try {
    archiveResult = await createZipArchiveFromDirectory(resolvedPromptsDir, archivePath, {
      rootFolder: AI_PROMPTS_DIR,
      createOutputDirectory: false,
      prepareOutputDirectory: () => {
        const preparedRoots = ensureLifecycleDirectories(projectRoot);
        if (!sameNormalizedPath(preparedRoots.projectRoot, roots.projectRoot)) {
          throw new LifecycleOutputPathError(roots.displayProjectRoot);
        }
        roots = preparedRoots;
      },
      validateOutputDirectory: () => {
        validateLifecycleOutputPath(
          roots.projectRoot,
          roots.displayProjectRoot,
          path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_ARCHIVE_DIR),
          'directory',
          false
        );
        validateLifecycleOutputPath(
          roots.projectRoot,
          roots.displayProjectRoot,
          archiveRelativePath,
          'file',
          true
        );
      },
    });
  } catch (error) {
    if (error instanceof LifecycleOutputPathError) {
      throw new LifecycleArchiveError(error.message);
    }
    if (error instanceof ZipArchiveCreationLimitError) {
      throw new LifecycleArchiveError(
        `Could not create the ai-prompts archive from ${path.join(projectRoot, AI_PROMPTS_DIR)} because it exceeds ` +
          'safe archive limits (10,000 files, 64 MiB per file, 512 MiB total, 128 MiB ZIP, and 1,000:1 compression ratio). ' +
          'Back up this directory before moving or reducing files, then retry. Existing lifecycle archives were preserved.'
      );
    }
    throw new LifecycleArchiveError(
      `Could not create the ai-prompts archive from ${path.join(projectRoot, AI_PROMPTS_DIR)}. ` +
        'Review the source for nested symbolic links, check the archive destination, and retry.'
    );
  }

  return {
    id: archiveId,
    createdAt: nowIso(),
    path: archiveResult.path,
    checksum: archiveResult.checksum,
    source: reason,
  };
}

async function streamFileChecksum(filePath: string): Promise<string> {
  const hash = createHash('sha256');
  for await (const chunk of fs.createReadStream(filePath)) {
    hash.update(chunk as Buffer);
  }
  return hash.digest('hex');
}

async function fingerprintAiPromptsTree(projectRoot: string): Promise<string> {
  const promptsRoot = path.join(projectRoot, AI_PROMPTS_DIR);
  let rootStat: ReturnType<typeof lstatSync>;
  try {
    rootStat = lstatSync(promptsRoot);
  } catch (error) {
    if (isMissingPathError(error)) {
      return '[]';
    }
    throw new LifecycleArchiveError(`Could not inspect the current ai-prompts directory: ${promptsRoot}.`);
  }

  if (rootStat.isSymbolicLink() || !rootStat.isDirectory()) {
    throw new LifecycleArchiveError(
      `Refusing to verify ai-prompts through an unsafe source path: ${promptsRoot}. ` +
        'Replace it with a regular in-project directory and retry.'
    );
  }

  const entries: Array<{
    path: string;
    type: 'directory' | 'file';
    mode: number;
    size?: number;
    absolutePath?: string;
  }> = [];
  let fileCount = 0;
  let totalBytes = 0;
  const visit = async (directoryPath: string, relativeDirectory: string): Promise<void> => {
    const names = fs.readdirSync(directoryPath).sort((left, right) => left.localeCompare(right));
    for (const name of names) {
      const entryPath = path.join(directoryPath, name);
      const relativePath = relativeDirectory ? `${relativeDirectory}/${name}` : name;
      const stat = lstatSync(entryPath);
      if (stat.isSymbolicLink()) {
        throw new LifecycleArchiveError(
          `Refusing to verify ai-prompts through a nested symbolic link: ${path.join(promptsRoot, relativePath)}.`
        );
      }
      if (stat.isDirectory()) {
        entries.push({ path: relativePath, type: 'directory', mode: stat.mode & 0o777 });
        await visit(entryPath, relativePath);
      } else if (stat.isFile()) {
        if (
          fileCount >= DEFAULT_ZIP_CREATE_LIMITS.maxEntries ||
          stat.size > DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes ||
          stat.size > DEFAULT_ZIP_CREATE_LIMITS.maxTotalBytes - totalBytes
        ) {
          throw new LifecycleArchiveError(
            `Cannot preserve the current ai-prompts tree because it exceeds safe archive limits ` +
              `(10,000 files, 64 MiB per file, and 512 MiB total). No prompt files were changed.`
          );
        }
        fileCount += 1;
        totalBytes += stat.size;
        entries.push({
          path: relativePath,
          type: 'file',
          mode: stat.mode & 0o777,
          size: stat.size,
          absolutePath: entryPath,
        });
      } else {
        throw new LifecycleArchiveError(
          `Refusing to verify ai-prompts because it contains a non-regular entry: ${path.join(promptsRoot, relativePath)}.`
        );
      }
    }
  };

  await visit(promptsRoot, '');
  const fingerprintEntries: Array<Record<string, string | number>> = [];
  for (const entry of entries) {
    if (entry.type === 'directory') {
      fingerprintEntries.push({ path: entry.path, type: entry.type, mode: entry.mode });
      continue;
    }
    fingerprintEntries.push({
      path: entry.path,
      type: entry.type,
      mode: entry.mode,
      size: entry.size ?? 0,
      checksum: await streamFileChecksum(entry.absolutePath!),
    });
  }
  return JSON.stringify(fingerprintEntries);
}

function sameArchiveConflicts(
  expected: readonly ZipExtractConflict[],
  actual: readonly ZipExtractConflict[]
): boolean {
  const normalize = (conflicts: readonly ZipExtractConflict[]): string => JSON.stringify(
    conflicts
      .map((conflict) => ({ path: conflict.path, reason: conflict.reason, replaceable: conflict.replaceable }))
      .sort((left, right) => left.path.localeCompare(right.path))
  );
  return normalize(expected) === normalize(actual);
}

function lifecycleArchiveRestoreFailure(error: unknown, backup?: LifecycleArchive): LifecycleArchiveError {
  let message = error instanceof Error ? error.message : String(error);
  if (
    message.startsWith('Archive exceeds safe restore limits; existing files were preserved.') &&
    !message.includes('The retained archive is available for selective manual recovery')
  ) {
    message += '\nThe retained archive is available for selective manual recovery into a new directory.';
  }
  if (backup) {
    message += `\nPre-restore ai-prompts archive retained at ${backup.path} (SHA-256 ${backup.checksum}).`;
  }
  return new LifecycleArchiveError(message);
}

export async function inspectAiPromptsArchiveRestore(
  zipPath: string,
  destinationDir: string
): Promise<ZipExtractResult & { conflicts: ZipExtractConflict[] }> {
  try {
    const plan = await extractZipArchiveSafely(zipPath, destinationDir, { dryRun: true });
    return { ...plan, conflicts: plan.conflicts ?? [] };
  } catch (error) {
    throw lifecycleArchiveRestoreFailure(error);
  }
}

export async function restoreAiPromptsArchive(
  zipPath: string,
  destinationDir: string,
  options: {
    force?: boolean;
    expectedConflicts?: readonly ZipExtractConflict[];
  } = {}
): Promise<ZipExtractResult & { preRestoreArchive?: LifecycleArchive }> {
  let preRestoreArchive: LifecycleArchive | undefined;
  let originalTreeFingerprint: string | undefined;
  try {
    let expectedConflicts = options.expectedConflicts;
    if (expectedConflicts === undefined) {
      expectedConflicts = (await inspectAiPromptsArchiveRestore(zipPath, destinationDir)).conflicts;
    }

    if (expectedConflicts?.some((conflict) => !conflict.replaceable)) {
      const blockedPaths = expectedConflicts
        .filter((conflict) => !conflict.replaceable)
        .map((conflict) => `${conflict.path} (${conflict.reason})`);
      throw new LifecycleArchiveError(
        `Cannot restore ai-prompts because destination paths cannot be replaced safely: ${blockedPaths.join(', ')}.`
      );
    }
    if (!options.force && expectedConflicts?.length) {
      throw new LifecycleArchiveError(
        `Refusing to overwrite existing ai-prompts files without confirmation or --force: ` +
          `${expectedConflicts.map((conflict) => conflict.path).join(', ')}.`
      );
    }

    if (options.force && expectedConflicts?.length) {
      originalTreeFingerprint = await fingerprintAiPromptsTree(destinationDir);
      preRestoreArchive = await createAiPromptsArchive(destinationDir, 'pre-restore lifecycle recovery');
      if (checksumFile(preRestoreArchive.path) !== preRestoreArchive.checksum) {
        throw new LifecycleArchiveError(
          `Could not verify the pre-restore ai-prompts archive at ${preRestoreArchive.path}; no prompt files were changed.`
        );
      }
      if (await fingerprintAiPromptsTree(destinationDir) !== originalTreeFingerprint) {
        throw new LifecycleArchiveError(
          `ai-prompts changed while its pre-restore archive was being created; no prompt files were changed.`
        );
      }
    }

    const result = await extractZipArchiveSafely(zipPath, destinationDir, {
      force: options.force === true,
      beforeCommit: async ({ conflicts }) => {
        if (expectedConflicts && !sameArchiveConflicts(expectedConflicts, conflicts)) {
          throw new LifecycleArchiveError(
            'ai-prompts destination conflicts changed after confirmation; no archive files were committed.'
          );
        }
        if (
          originalTreeFingerprint !== undefined &&
          await fingerprintAiPromptsTree(destinationDir) !== originalTreeFingerprint
        ) {
          throw new LifecycleArchiveError(
            'ai-prompts changed after its pre-restore archive was created; no archive files were committed.'
          );
        }
      },
    });
    return { ...result, ...(preRestoreArchive ? { preRestoreArchive } : {}) };
  } catch (error) {
    throw lifecycleArchiveRestoreFailure(error, preRestoreArchive);
  }
}

function collectLifecycleIssues(
  projectRoot: string,
  inspection: LifecycleArtifactInspection
): LifecycleIssue[] {
  const issues: LifecycleIssue[] = [...inspection.issues];
  const artifact = inspection.artifact;

  issues.push(...detectCoreIssues(projectRoot, artifact, inspection.exists));

  if (artifact) {
    for (const issue of artifact.issues) {
      if (issue.severity === 'critical' || issue.severity === 'high') {
        issues.push(issue);
      }
    }
  }

  issues.push(...moduleUpgradeIssues(projectRoot, artifact));

  const deduped = new Map<string, LifecycleIssue>();
  for (const issue of issues) {
    if (!deduped.has(issue.id)) {
      deduped.set(issue.id, issue);
    }
  }

  return Array.from(deduped.values());
}

function collectLifecycleIssuesWithoutArtifact(projectRoot: string): LifecycleIssue[] {
  return collectLifecycleIssues(projectRoot, {
    exists: false,
    valid: true,
    artifact: null,
    issues: [],
    artifactPath: getLifecycleArtifactPath(projectRoot),
  });
}

function createDiagnosticArtifact(
  projectRoot: string,
  inspection: LifecycleArtifactInspection,
  status: LifecycleStatus,
  issues: LifecycleIssue[]
): LifecycleArtifact {
  const now = nowIso();
  const artifact = inspection.artifact;

  return {
    schemaVersion: LIFECYCLE_SCHEMA_VERSION,
    application: {
      name: LIFECYCLE_APPLICATION_NAME,
      version: readPackageVersion(),
    },
    projectRoot: path.resolve(projectRoot),
    status,
    createdAt: artifact?.createdAt ?? now,
    updatedAt: now,
    lastOperation: artifact?.lastOperation ?? {
      name: 'diagnose',
      status: 'failed',
      startedAt: now,
      finishedAt: now,
      error: inspection.error ?? 'Lifecycle artifact validation failed.',
    },
    extensionsConfig: artifact?.extensionsConfig ?? snapshotExtensionsConfig(projectRoot),
    backups: artifact?.backups ?? [],
    archives: artifact?.archives ?? [],
    issues,
    notes: artifact?.notes,
  };
}

export function createLifecycleSnapshotFromArtifact(
  projectRoot: string,
  artifact: LifecycleArtifact,
  issues: LifecycleIssue[]
): LifecycleSnapshot {
  const repairableIssues = issues.filter((issue) => Boolean(issue.safeFix));
  const latestBackup = getLatestBackup(projectRoot);
  const status = deriveLifecycleStatus(projectRoot, artifact, issues);

  return {
    status,
    issues,
    repairableIssues,
    backupCount: artifact.backups.length,
    archiveCount: artifact.archives.length,
    installedModuleCount: Array.isArray(artifact.extensionsConfig.modules)
      ? artifact.extensionsConfig.modules.length
      : 0,
    rollbackAvailable: Boolean(latestBackup),
    upgradeAvailable: issues.some((issue) => issue.id === 'application-upgrade-available' || issue.id.startsWith('module-upgrade-available')),
    artifact,
  };
}

export function detectLifecycleIssues(projectRoot: string): LifecycleIssue[] {
  return collectLifecycleIssues(projectRoot, inspectLifecycleArtifact(projectRoot));
}

export function buildLifecycleSnapshot(
  projectRoot: string,
  options: { persist?: boolean } = {}
): LifecycleSnapshot {
  const inspection = inspectLifecycleArtifact(projectRoot);
  const issues = collectLifecycleIssues(projectRoot, inspection);
  const status = deriveLifecycleStatus(projectRoot, inspection.artifact, issues);

  let artifact: LifecycleArtifact;
  if (inspection.exists && !inspection.valid) {
    artifact = createDiagnosticArtifact(projectRoot, inspection, status, issues);
  } else if (options.persist === false) {
    if (inspection.artifact) {
      artifact = {
        ...inspection.artifact,
        status,
        extensionsConfig: snapshotExtensionsConfig(projectRoot, inspection.artifact),
        issues,
      };
    } else {
      const now = nowIso();
      artifact = {
        schemaVersion: LIFECYCLE_SCHEMA_VERSION,
        application: {
          name: LIFECYCLE_APPLICATION_NAME,
          version: readPackageVersion(),
        },
        projectRoot: path.resolve(projectRoot),
        status,
        createdAt: now,
        updatedAt: now,
        lastOperation: {
          name: 'diagnose',
          status: 'succeeded',
          startedAt: now,
          finishedAt: now,
        },
        extensionsConfig: snapshotExtensionsConfig(projectRoot),
        backups: [],
        archives: [],
        issues,
      };
    }
  } else {
    artifact = refreshLifecycleArtifact(projectRoot, {
      status,
      operation: {
        name: 'diagnose',
        status: 'succeeded',
        startedAt: nowIso(),
        finishedAt: nowIso(),
      },
      issues,
      allowOverwriteInvalidArtifact: true,
    });
  }

  return createLifecycleSnapshotFromArtifact(projectRoot, artifact, issues);
}

export function exportLifecycleReport(snapshot: LifecycleSnapshot): Record<string, unknown> {
  return {
    schemaVersion: LIFECYCLE_SCHEMA_VERSION,
    generatedAt: nowIso(),
    status: snapshot.status,
    installedModuleCount: snapshot.installedModuleCount,
    backupCount: snapshot.backupCount,
    archiveCount: snapshot.archiveCount,
    upgradeAvailable: snapshot.upgradeAvailable,
    rollbackAvailable: snapshot.rollbackAvailable,
    issues: snapshot.issues.map((issue) => ({
      ...issue,
      evidence: issue.evidence.map((value) =>
        value.includes('\\') || value.includes('/') ? '<redacted-path>' : value
      ),
    })),
  };
}

export function writeLifecycleReportFile(
  projectRoot: string,
  snapshot: LifecycleSnapshot,
  outputPath?: string
): string {
  const roots = ensureLifecycleDirectories(projectRoot);
  const reportId = nowIso().replace(/[:.]/g, '-');
  const reportPath = outputPath
    ? path.resolve(projectRoot, outputPath)
    : path.join(roots.reportRoot, `${reportId}.json`);
  const reportRelativePath = path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_REPORT_DIR, `${reportId}.json`);
  writeJsonAtomic(reportPath, exportLifecycleReport(snapshot), outputPath
    ? undefined
    : () => {
        validateLifecycleOutputPath(
          roots.projectRoot,
          roots.displayProjectRoot,
          path.join('.augment', LIFECYCLE_ROOT_DIR, LIFECYCLE_REPORT_DIR),
          'directory',
          false
        );
        validateLifecycleOutputPath(
          roots.projectRoot,
          roots.displayProjectRoot,
          reportRelativePath,
          'file',
          true
        );
      });
  return reportPath;
}

export function listSafeFixes(snapshot: LifecycleSnapshot): LifecycleFixId[] {
  return Array.from(new Set(snapshot.repairableIssues.map((issue) => issue.safeFix).filter(Boolean))) as LifecycleFixId[];
}

export function getLatestLifecycleBackup(projectRoot: string): LifecycleBackup | null {
  return getLatestBackup(projectRoot);
}
