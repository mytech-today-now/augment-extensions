/**
 * Beads ↔ Coordination Sync Utility
 *
 * Reads the Beads compatibility export and updates the derived coordination
 * manifest only after the complete snapshot has passed validation.
 */

import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import type { ExportBlock, MirrorsBlock } from '../types/coordination-export';

interface BeadsTask {
  id: string;
  title: string;
  status: string;
  priority: number;
  spec?: string;
  spec_id?: string;
  rules?: string[];
  blocked_by?: string[];
}

interface CoordinationManifest {
  version: string;
  lastUpdated: string;
  specs: Record<string, any>;
  tasks: Record<string, any>;
  rules: Record<string, any>;
  files: Record<string, any>;
  export?: ExportBlock;
  mirrors?: MirrorsBlock;
  [unknownKey: string]: unknown;
}

interface BeadsSyncOptions {
  allowEmptySnapshot?: boolean;
}

interface DependencyReference {
  sourceId: string;
  targetId: string;
}

const VALID_TASK_STATUSES = new Set([
  'open',
  'in_progress',
  'blocked',
  'deferred',
  'closed',
  'pinned',
  'hooked'
]);

const VALID_DEPENDENCY_TYPES = new Set([
  'blocks',
  'parent-child',
  'conditional-blocks',
  'waits-for',
  'related',
  'discovered-from',
  'replies-to',
  'relates-to',
  'duplicates',
  'supersedes',
  'authored-by',
  'assigned-to',
  'approved-by',
  'attests',
  'tracks',
  'until',
  'caused-by',
  'validates',
  'delegated-from'
]);

const SNAPSHOT_INCOMPLETE_MESSAGE = 'Beads snapshot is incomplete; coordination was not changed.';
const EMPTY_SNAPSHOT_REJECTED_MESSAGE = 'Empty Beads export; coordination unchanged. Approval clears task entries.';

export class BeadsSnapshotIncompleteError extends Error {
  constructor() {
    super(SNAPSHOT_INCOMPLETE_MESSAGE);
    this.name = 'BeadsSnapshotIncompleteError';
  }
}

export class EmptySnapshotApprovalRequiredError extends Error {
  constructor() {
    super(EMPTY_SNAPSHOT_REJECTED_MESSAGE);
    this.name = 'EmptySnapshotApprovalRequiredError';
  }
}

export class CoordinationPersistenceError extends Error {
  readonly operationCode = 'AUGX_BEADS_SYNC_PERSIST_FAILED';

  constructor() {
    super('Coordination manifest persistence failed.');
    this.name = 'CoordinationPersistenceError';
  }
}

/**
 * Return safe, stable terminal text for expected snapshot and persistence
 * errors. Never include source records or raw operating-system errors.
 */
export function describeBeadsSyncError(error: unknown): string {
  if (error instanceof BeadsSnapshotIncompleteError) {
    return SNAPSHOT_INCOMPLETE_MESSAGE;
  }

  if (error instanceof EmptySnapshotApprovalRequiredError) {
    return EMPTY_SNAPSHOT_REJECTED_MESSAGE;
  }

  if (error instanceof CoordinationPersistenceError) {
    return 'Manifest write failed; prior kept. [AUGX_BEADS_SYNC_PERSIST_FAILED]';
  }

  return 'Beads sync failed; coordination was not changed. [AUGX_BEADS_SYNC_FAILED]';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(record: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(record, key);
}

function isValidTaskId(value: unknown): value is string {
  return typeof value === 'string' && /^bd-[a-z0-9]+([.-][a-z0-9]+)*$/.test(value);
}

function isDateTime(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && Number.isFinite(Date.parse(value));
}

function requireString(record: Record<string, unknown>, key: string, allowEmpty = false): string {
  const value = record[key];
  if (typeof value !== 'string' || (!allowEmpty && value.trim().length === 0)) {
    throw new BeadsSnapshotIncompleteError();
  }
  return value;
}

function optionalString(record: Record<string, unknown>, key: string): string | undefined {
  if (!hasOwn(record, key)) {
    return undefined;
  }
  return requireString(record, key);
}

function optionalStringArray(record: Record<string, unknown>, key: string): string[] | undefined {
  if (!hasOwn(record, key)) {
    return undefined;
  }

  const value = record[key];
  if (!Array.isArray(value) || value.some(item => typeof item !== 'string' || item.trim().length === 0)) {
    throw new BeadsSnapshotIncompleteError();
  }
  return value as string[];
}

function validateTaskIdList(value: string[] | undefined): void {
  if (value?.some(id => !isValidTaskId(id))) {
    throw new BeadsSnapshotIncompleteError();
  }
}

function validateDependencyArray(
  value: unknown,
  containingTaskId: string,
  requiredFields: boolean,
  references: DependencyReference[]
): string[] {
  if (!Array.isArray(value)) {
    throw new BeadsSnapshotIncompleteError();
  }

  const blockedBy: string[] = [];
  for (const item of value) {
    if (!isRecord(item)) {
      throw new BeadsSnapshotIncompleteError();
    }

    const sourceId = item.issue_id === undefined && !requiredFields
      ? containingTaskId
      : item.issue_id;
    const targetId = item.depends_on_id;
    const type = item.type;

    if (!isValidTaskId(sourceId) || !isValidTaskId(targetId) || typeof type !== 'string' || !VALID_DEPENDENCY_TYPES.has(type)) {
      throw new BeadsSnapshotIncompleteError();
    }

    if (requiredFields && !isDateTime(item.created_at)) {
      throw new BeadsSnapshotIncompleteError();
    }

    if (item.created_at !== undefined && !isDateTime(item.created_at)) {
      throw new BeadsSnapshotIncompleteError();
    }

    if (item.created_by !== undefined && typeof item.created_by !== 'string') {
      throw new BeadsSnapshotIncompleteError();
    }

    references.push({ sourceId, targetId });
    if (sourceId === containingTaskId && type === 'blocks') {
      blockedBy.push(targetId);
    }
  }

  return blockedBy;
}

function validateTaskRecord(value: unknown, references: DependencyReference[]): BeadsTask {
  if (!isRecord(value)) {
    throw new BeadsSnapshotIncompleteError();
  }

  if (value._type !== undefined && value._type !== 'issue') {
    throw new BeadsSnapshotIncompleteError();
  }

  const id = value.id;
  const title = value.title;
  const status = value.status;
  const priority = value.priority;

  if (
    !isValidTaskId(id) ||
    typeof title !== 'string' || title.trim().length === 0 ||
    typeof status !== 'string' || !VALID_TASK_STATUSES.has(status) ||
    typeof priority !== 'number' || !Number.isInteger(priority) || priority < 0 || priority > 4 ||
    !isDateTime(value.created_at) ||
    !isDateTime(value.updated_at)
  ) {
    throw new BeadsSnapshotIncompleteError();
  }

  if (value.issue_type !== undefined) {
    const validIssueTypes = new Set(['bug', 'feature', 'task', 'epic', 'chore', 'decision', 'message', 'molecule', 'gate', 'spike', 'story', 'milestone']);
    if (typeof value.issue_type !== 'string' || !validIssueTypes.has(value.issue_type)) {
      throw new BeadsSnapshotIncompleteError();
    }
  }

  if (value.labels !== undefined && (!Array.isArray(value.labels) || value.labels.some(label => typeof label !== 'string'))) {
    throw new BeadsSnapshotIncompleteError();
  }

  const spec = optionalString(value, 'spec');
  const specId = optionalString(value, 'spec_id');
  const rules = optionalStringArray(value, 'rules');
  const directBlockedBy = optionalStringArray(value, 'blocked_by');
  const blocks = optionalStringArray(value, 'blocks');
  validateTaskIdList(directBlockedBy);
  validateTaskIdList(blocks);

  for (const targetId of directBlockedBy || []) {
    references.push({ sourceId: id, targetId });
  }
  for (const targetId of blocks || []) {
    references.push({ sourceId: id, targetId });
  }

  const dependencyBlockedBy = value.dependencies === undefined
    ? []
    : validateDependencyArray(value.dependencies, id, true, references);

  let legacySpec: string | undefined;
  let legacyRules: string[] | undefined;
  let legacyBlockedBy: string[] | undefined;
  let legacyDependencyBlockedBy: string[] = [];

  if (isRecord(value.metadata) && hasOwn(value.metadata, 'legacy')) {
    const legacy = value.metadata.legacy;
    if (!isRecord(legacy)) {
      throw new BeadsSnapshotIncompleteError();
    }

    legacySpec = optionalString(legacy, 'spec');
    legacyRules = optionalStringArray(legacy, 'rules');
    legacyBlockedBy = optionalStringArray(legacy, 'blocked_by');
    validateTaskIdList(legacyBlockedBy);
    for (const targetId of legacyBlockedBy || []) {
      references.push({ sourceId: id, targetId });
    }

    if (legacy.dependency_attributes !== undefined) {
      legacyDependencyBlockedBy = validateDependencyArray(
        legacy.dependency_attributes,
        id,
        false,
        references
      );
    }
  }

  return {
    id,
    title,
    status,
    priority,
    spec: spec || specId || legacySpec,
    spec_id: specId,
    rules: rules || legacyRules,
    blocked_by: [...new Set([
      ...(directBlockedBy || []),
      ...legacyBlockedBy || [],
      ...dependencyBlockedBy,
      ...legacyDependencyBlockedBy
    ])]
  };
}

/**
 * Read and validate every record from the Beads compatibility snapshot.
 * An empty readable file is complete; an absent/unreadable file is not.
 */
export function readBeadsTasks(beadsPath: string = '.beads/issues.jsonl'): BeadsTask[] {
  let content: string;
  try {
    content = fs.readFileSync(beadsPath, 'utf-8');
  } catch {
    throw new BeadsSnapshotIncompleteError();
  }

  const tasks: BeadsTask[] = [];
  const references: DependencyReference[] = [];
  const taskIds = new Set<string>();

  for (const line of content.split(/\r?\n/)) {
    if (line.trim().length === 0) {
      continue;
    }

    let entry: unknown;
    try {
      entry = JSON.parse(line);
    } catch {
      throw new BeadsSnapshotIncompleteError();
    }

    const task = validateTaskRecord(entry, references);
    if (taskIds.has(task.id)) {
      throw new BeadsSnapshotIncompleteError();
    }
    taskIds.add(task.id);
    tasks.push(task);
  }

  for (const reference of references) {
    if (!taskIds.has(reference.sourceId) || !taskIds.has(reference.targetId)) {
      throw new BeadsSnapshotIncompleteError();
    }
  }

  return tasks;
}

/**
 * Read coordination manifest
 */
export function readCoordinationManifest(manifestPath: string = '.augment/coordination.json'): CoordinationManifest {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Coordination manifest not found at ${manifestPath}`);
  }

  const manifest: unknown = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  if (!isRecord(manifest) || !isRecord(manifest.specs) || !isRecord(manifest.tasks)) {
    throw new Error('Invalid coordination manifest structure');
  }
  return manifest as CoordinationManifest;
}

/**
 * Atomically replace the coordination manifest.
 */
export function writeCoordinationManifest(manifest: CoordinationManifest, manifestPath: string = '.augment/coordination.json'): void {
  const targetPath = path.resolve(manifestPath);
  const directory = path.dirname(targetPath);
  const tempPath = path.join(
    directory,
    `.${path.basename(targetPath)}.${process.pid}.${randomBytes(8).toString('hex')}.tmp`
  );
  const serialized = `${JSON.stringify(manifest, null, 2)}\n`;

  try {
    fs.writeFileSync(tempPath, serialized, { encoding: 'utf-8', flag: 'wx' });
    fs.renameSync(tempPath, targetPath);
  } catch {
    try {
      fs.unlinkSync(tempPath);
    } catch {
      // The temporary file may not have been created or may already be gone.
    }
    throw new CoordinationPersistenceError();
  }
}

/**
 * Sync Beads tasks to coordination manifest.
 */
export function syncBeadsToCoordination(
  beadsPath: string = '.beads/issues.jsonl',
  manifestPath: string = '.augment/coordination.json',
  options: BeadsSyncOptions = {}
): { added: number; updated: number; removed: number } {
  const beadsTasks = readBeadsTasks(beadsPath);
  if (beadsTasks.length === 0 && !options.allowEmptySnapshot) {
    throw new EmptySnapshotApprovalRequiredError();
  }

  const originalManifest = readCoordinationManifest(manifestPath);
  const manifest = JSON.parse(JSON.stringify(originalManifest)) as CoordinationManifest;
  let added = 0;
  let updated = 0;
  let removed = 0;

  const beadsTaskIds = new Set(beadsTasks.map(task => task.id));

  for (const task of beadsTasks) {
    const existingTask = manifest.tasks[task.id];

    if (existingTask === undefined) {
      const specId = task.spec || task.spec_id;
      manifest.tasks[task.id] = {
        title: task.title,
        status: task.status,
        relatedSpecs: specId && hasOwn(manifest.specs, specId) ? [specId] : [],
        relatedRules: task.rules || [],
        outputFiles: [],
        dependencies: task.blocked_by || []
      };
      added++;
    } else if (!isRecord(existingTask)) {
      throw new Error('Invalid coordination task entry');
    } else if (existingTask.status !== task.status) {
      existingTask.status = task.status;
      updated++;
    }

    const specId = task.spec || task.spec_id;
    if (specId && hasOwn(manifest.specs, specId)) {
      const specEntry = manifest.specs[specId];
      if (!isRecord(specEntry)) {
        throw new Error('Invalid coordination spec entry');
      }
      const relatedTasks = specEntry.relatedTasks;
      let normalizedRelatedTasks: string[];
      if (relatedTasks === undefined) {
        normalizedRelatedTasks = [];
        specEntry.relatedTasks = normalizedRelatedTasks;
      } else if (!Array.isArray(relatedTasks) || relatedTasks.some(taskId => typeof taskId !== 'string')) {
        throw new Error('Invalid coordination task relationship list');
      } else {
        normalizedRelatedTasks = relatedTasks;
      }
      if (!normalizedRelatedTasks.includes(task.id)) {
        normalizedRelatedTasks.push(task.id);
      }
    }
  }

  for (const taskId of Object.keys(manifest.tasks)) {
    if (!beadsTaskIds.has(taskId)) {
      delete manifest.tasks[taskId];
      removed++;
    }
  }

  manifest.lastUpdated = new Date().toISOString();
  writeCoordinationManifest(manifest, manifestPath);

  return { added, updated, removed };
}
