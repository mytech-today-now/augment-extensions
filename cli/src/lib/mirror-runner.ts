/**
 * Mirror runner for `augx link --mirror`.
 *
 * Materializes a resolved module's `rules/` content into the native rule
 * locations of each requested target tool. Symlinks are attempted first;
 * the runner falls back to a deterministic copy when symlink creation is
 * unavailable (Windows without Developer Mode, restricted filesystems).
 *
 * The runner persists every materialized destination under
 * `.augment/coordination.json#mirrors[<moduleId>]` so that subsequent
 * `augx link` and `augx unlink` invocations can honor the recorded mode
 * and prune stale entries.
 *
 * See: openspec/specs/cross-platform/mirror-hook.md
 * See: openspec/specs/cross-platform/coordination-export-block.md
 */

import * as fs from 'fs';
import { createHash, randomBytes } from 'crypto';
import * as path from 'path';
import type { ResolvedModule } from '../adapters/types';
import type {
  MirrorEntry,
  MirrorMode,
  MirrorTool,
} from '../types/coordination-export';
import { isMirrorMode, isMirrorTool, MIRROR_TOOLS } from '../types/coordination-export';
import { ADAPTERS } from '../adapters';
import { aggregate, assessDrift, buildExportMeta } from './export-runner';
import { hasBeadsMcpServer, loadBeadsMcpSnippet } from './mcp-detection';
import { DEFAULT_EXPORT_IGNORE } from '../types/coordination-export';
import { extractEmbeddedHash } from './source-hash';
import {
  persistMirrorEntriesIfCurrent,
  readMirrorManifest,
  type MirrorManifest,
} from './mirror-coordination';

/** Errno codes that mark a permission/feature gap and trigger copy fallback. */
const SYMLINK_FALLBACK_CODES: ReadonlySet<string> = new Set([
  'EPERM',
  'EACCES',
  'ENOSYS',
  'EOPNOTSUPP',
]);

/** Return `true` when `err` is the normal "path does not exist" failure. */
function isMissingPathError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as NodeJS.ErrnoException).code === 'ENOENT'
  );
}

/** Read the directory entry at `targetAbs` without following symlinks. */
function lstatIfPresent(targetAbs: string): fs.Stats | undefined {
  try {
    return fs.lstatSync(targetAbs);
  } catch (err) {
    if (isMissingPathError(err)) {
      return undefined;
    }
    throw err;
  }
}

/** SHA-256 digest for a Buffer or UTF-8 string. */
function digestBytes(data: Buffer | string): string {
  return createHash('sha256').update(data).digest('hex');
}

/** Digest a tracked source file as it exists on disk. */
function digestFile(sourceAbs: string): string {
  return digestBytes(fs.readFileSync(sourceAbs));
}

/** Digest generated copy-mode content using the same LF normalization as writes. */
function digestGeneratedContent(content: string): string {
  return digestBytes(content.replace(/\r\n?/g, '\n'));
}

/** Resolve the project root to a stable path for containment checks. */
function resolveProjectRoot(projectRoot: string): string {
  try {
    return fs.realpathSync(projectRoot);
  } catch {
    return path.resolve(projectRoot);
  }
}

/** Refuse to operate on paths that resolve outside the project root. */
function assertContainedPath(
  projectRoot: string,
  absPath: string,
  label: string
): void {
  const rootAbs = resolveProjectRoot(projectRoot);
  const candidateAbs = path.resolve(absPath);
  const rel = path.relative(rootAbs, candidateAbs);
  if (rel.length === 0 || (!rel.startsWith('..') && !path.isAbsolute(rel))) {
    return;
  }
  throw new Error(`Refusing to write ${label} outside project root: ${candidateAbs}`);
}

/** Forward-slash backup path under `.augment/mirror-backups/`. */
function generatedBackupPath(projectRoot: string, targetAbs: string): string {
  const rel = relativeForward(projectRoot, targetAbs).split('/').filter(Boolean);
  return path.join(projectRoot, '.augment', 'mirror-backups', ...rel);
}

/** Result of materializing a single (sourceAbs, targetAbs) pair. */
export interface MaterializeResult {
  mode: MirrorMode;
  /** True when the target already existed and matched the source. */
  reused: boolean;
}

export interface MaterializeOptions {
  /** When set, force this mode instead of attempting symlink-first. */
  recordedMode?: MirrorMode;
  /** When true, refuse to overwrite an unknown existing target. */
  safeOverwrite?: boolean;
}

/**
 * Materialize a single source file at the given target path. Tries symlink
 * first unless `recordedMode === 'copy'`, then falls back to copy on the
 * permission errnos catalogued in `SYMLINK_FALLBACK_CODES`. Idempotent: an
 * existing target whose contents match the source is left alone.
 */
export function materializeFile(
  sourceAbs: string,
  targetAbs: string,
  options: MaterializeOptions = {}
): MaterializeResult {
  fs.mkdirSync(path.dirname(targetAbs), { recursive: true });

  if (lstatIfPresent(targetAbs)) {
    const decision = reconcileExistingTarget(sourceAbs, targetAbs, options);
    if (decision.reused) {
      return decision;
    }
    fs.unlinkSync(targetAbs);
  }

  if (options.recordedMode === 'copy') {
    fs.copyFileSync(sourceAbs, targetAbs);
    return { mode: 'copy', reused: false };
  }

  try {
    fs.symlinkSync(sourceAbs, targetAbs, 'file');
    return { mode: 'symlink', reused: false };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code ?? '';
    if (!SYMLINK_FALLBACK_CODES.has(code)) {
      throw err;
    }
    fs.copyFileSync(sourceAbs, targetAbs);
    return { mode: 'copy', reused: false };
  }
}

/**
 * Decide whether an existing target can be left in place. A symlink that
 * resolves to `sourceAbs` is reused as-is; a copy whose bytes match the
 * source is reused as a copy. Anything else is replaced.
 */
function reconcileExistingTarget(
  sourceAbs: string,
  targetAbs: string,
  _options: MaterializeOptions
): MaterializeResult {
  const stat = fs.lstatSync(targetAbs);
  if (stat.isSymbolicLink()) {
    const linkDest = fs.readlinkSync(targetAbs);
    const resolved = path.isAbsolute(linkDest)
      ? linkDest
      : path.resolve(path.dirname(targetAbs), linkDest);
    if (path.resolve(resolved) === path.resolve(sourceAbs)) {
      return { mode: 'symlink', reused: true };
    }
    return { mode: 'symlink', reused: false };
  }
  if (stat.isFile() && filesEqual(sourceAbs, targetAbs)) {
    return { mode: 'copy', reused: true };
  }
  return { mode: 'copy', reused: false };
}

/** Byte-equality check used to keep idempotent copy materialization. */
function filesEqual(a: string, b: string): boolean {
  const sa = fs.statSync(a);
  const sb = fs.statSync(b);
  if (sa.size !== sb.size) {
    return false;
  }
  return fs.readFileSync(a).equals(fs.readFileSync(b));
}

/** Project-root-relative forward-slash path used in `mirrors[]` entries. */
export function relativeForward(projectRoot: string, absPath: string): string {
  const rel = path.relative(projectRoot, absPath);
  return rel.split(path.sep).join('/');
}

/**
 * Compose the per-module aggregated body emitted by single-file mirror
 * targets (cursor, windsurf, copilot). Uses the shared `aggregate`
 * function so a mirror file for one module is structurally identical to
 * an `augx export` output that happens to contain only that module.
 */
export function renderSingleModuleFile(
  module: ResolvedModule,
  tool: MirrorTool,
  options: {
    augxVersion: string;
    projectRoot: string;
    ignorePatterns: readonly string[];
    now: () => string;
  }
): string {
  const adapter = ADAPTERS[tool];
  const mcpSnippet = hasBeadsMcpServer(options.projectRoot)
    ? loadBeadsMcpSnippet(options.projectRoot)
    : undefined;
  const meta = buildExportMeta({
    modules: [module],
    ignorePatterns: [...options.ignorePatterns],
    augxVersion: options.augxVersion,
    mcpSnippet,
    now: options.now,
  });
  return aggregate(adapter, meta, [module]);
}

/**
 * Produce the desired `MirrorEntry[]` for one module under one tool. For
 * claude-code, returns one entry per rule file (directory mirror). For the
 * single-file tools (cursor / windsurf / copilot), returns exactly one
 * entry pointing at the per-module aggregated file.
 */
export function computeDesiredEntries(
  projectRoot: string,
  module: ResolvedModule,
  tool: MirrorTool
): Array<{ sourceAbs: string; targetAbs: string; entry: Omit<MirrorEntry, 'mode'> }> {
  const adapter = ADAPTERS[tool];
  if (tool === 'claude-code') {
    const baseDir = adapter.mirrorPath(projectRoot, module.id);
    return module.rulesFiles.map((file) => {
      const sourceAbs = path.join(module.rootPath, file.relativePath);
      const targetAbs = path.join(baseDir, ...file.relativePath.split('/'));
      return {
        sourceAbs,
        targetAbs,
        entry: {
          tool,
          sourcePath: relativeForward(projectRoot, sourceAbs),
          targetPath: relativeForward(projectRoot, targetAbs),
        },
      };
    });
  }
  const targetAbs = adapter.mirrorPath(projectRoot, module.id);
  return [
    {
      sourceAbs: module.rootPath,
      targetAbs,
      entry: {
        tool,
        sourcePath: relativeForward(projectRoot, module.rootPath),
        targetPath: relativeForward(projectRoot, targetAbs),
      },
    },
  ];
}

/** Inputs threaded through `mirrorModule` for a single tool. */
export interface MirrorToolContext {
  projectRoot: string;
  augxVersion: string;
  ignorePatterns: readonly string[];
  now: () => string;
  force?: boolean;
  verbose?: boolean;
  /** Existing mirror entries from `mirrors[<moduleId>]`, keyed by targetPath. */
  recordedByTarget: Map<string, MirrorEntry>;
  /** Optional logger; defaults to a no-op. */
  log?: (message: string) => void;
  /** Commit linked-module and coordination metadata inside the mirror transaction. */
  commit?: (result: MirrorModuleResult) => void;
  /** Skip Claude Code's include stub when refreshing already-recorded targets. */
  manageClaudeIncludeStub?: boolean;
}

/** Returned by `mirrorModule` for caller persistence. */
export interface MirrorModuleResult {
  /** Final `MirrorEntry[]` for this module across all tools, sorted. */
  entries: MirrorEntry[];
  /** Tools that produced a CLAUDE.md include stub for this module. */
  claudeStubsAdded: boolean;
}

/**
 * Materialize one module across every requested tool. All targets, the
 * Claude include stub, and the optional metadata commit share one rollback
 * boundary.
 */
export function mirrorModule(
  module: ResolvedModule,
  tools: readonly MirrorTool[],
  ctx: MirrorToolContext
): MirrorModuleResult {
  recoverMirrorOperations(ctx.projectRoot, [module.id]);
  const log = ctx.log ?? (() => {});
  const planned: PlannedMirrorAction[] = [];
  const desiredKeys = new Set<string>();
  let claudeStub = false;

  // Plan and validate the full target set before creating directories or files.
  for (const tool of tools) {
    if (tool === 'claude-code') {
      claudeStub = ctx.manageClaudeIncludeStub !== false;
      for (const item of computeDesiredEntries(ctx.projectRoot, module, tool)) {
        const recorded = ctx.recordedByTarget.get(item.entry.targetPath);
        const materialization = planMaterialization(ctx, item.sourceAbs, item.targetAbs, recorded);
        desiredKeys.add(`${tool}\0${item.entry.targetPath}`);
        planned.push({ kind: 'materialize', item, materialization });
      }
      continue;
    }

    const [single] = computeDesiredEntries(ctx.projectRoot, module, tool);
    const content = renderSingleModuleFile(module, tool, {
      augxVersion: ctx.augxVersion,
      projectRoot: ctx.projectRoot,
      ignorePatterns: ctx.ignorePatterns,
      now: ctx.now,
    });
    const generated = planGeneratedFile(single.targetAbs, content, {
      projectRoot: ctx.projectRoot,
      safeOverwrite: !ctx.force,
      expectedDigest: ctx.recordedByTarget.get(single.entry.targetPath)?.sourceDigest,
    });
    desiredKeys.add(`${tool}\0${single.entry.targetPath}`);
    planned.push({ kind: 'generated', item: single, content, generated });
  }

  const pruned: PlannedMirrorAction[] = [];
  for (const [targetPath, recorded] of ctx.recordedByTarget) {
    if (!tools.includes(recorded.tool)) continue;
    if (desiredKeys.has(`${recorded.tool}\0${targetPath}`)) continue;
    const absTarget = path.resolve(ctx.projectRoot, ...targetPath.split('/'));
    const absSource = path.resolve(ctx.projectRoot, ...recorded.sourcePath.split('/'));
    assertContainedPath(ctx.projectRoot, absTarget, 'mirror target');
    const state = planTrackedRemoval(absSource, absTarget, recorded, ctx.projectRoot);
    if (state === 'remove') {
      pruned.push({ kind: 'prune', targetAbs: absTarget, recorded, before: snapshotPath(absTarget) });
    } else if (ctx.verbose && state === 'hand-edited') {
      log(`  ${recorded.tool} kept (hand-edited) ${targetPath}`);
    }
  }

  const stubPlan = claudeStub ? planClaudeIncludeStub(ctx.projectRoot, module.id) : undefined;
  const actions = [...planned, ...pruned];
  const snapshots = new Map<string, FileSnapshot>();
  for (const action of actions) {
    const abs = action.kind === 'prune' ? action.targetAbs : action.item.targetAbs;
    const before = action.kind === 'prune'
      ? action.before
      : action.kind === 'materialize'
        ? action.materialization.before
        : action.generated.before;
    snapshots.set(abs, before);
  }
  if (stubPlan) snapshots.set(stubPlan.targetAbs, stubPlan.before);

  const journalTargets: MirrorOperationJournalTarget[] = [];
  for (const action of actions) {
    if (action.kind === 'materialize' && !action.materialization.reused) {
      const sourceDigest = digestFile(action.item.sourceAbs);
      const expectedAfter: JournalExpectedState[] = action.materialization.recordedMode === 'copy'
        ? [{ kind: 'file', digest: sourceDigest }]
        : [
            { kind: 'symlink', sourcePath: action.item.entry.sourcePath },
            { kind: 'file', digest: sourceDigest },
          ];
      journalTargets.push({
        kind: 'mirror-target',
        tool: action.item.entry.tool,
        sourcePath: action.item.entry.sourcePath,
        targetPath: action.item.entry.targetPath,
        before: snapshotForRecovery(action.materialization.before),
        expectedAfter,
      });
    } else if (action.kind === 'generated' && action.generated.needsWrite) {
      journalTargets.push({
        kind: 'mirror-target',
        tool: action.item.entry.tool,
        sourcePath: action.item.entry.sourcePath,
        targetPath: action.item.entry.targetPath,
        before: snapshotForRecovery(action.generated.before),
        expectedAfter: [{ kind: 'file', digest: digestGeneratedContent(action.content) }],
      });
    } else if (action.kind === 'prune') {
      journalTargets.push({
        kind: 'mirror-target',
        tool: action.recorded.tool,
        sourcePath: action.recorded.sourcePath,
        targetPath: action.recorded.targetPath,
        before: snapshotForRecovery(action.before),
        expectedAfter: [{ kind: 'missing' }],
      });
    }
  }
  if (stubPlan?.changed) {
    journalTargets.push({
      kind: 'claude-stub',
      targetPath: relativeForward(ctx.projectRoot, stubPlan.targetAbs),
      before: snapshotForRecovery(stubPlan.before),
      expectedAfter: [{ kind: 'file', digest: digestBytes(stubPlan.after) }],
    });
  }

  let journalHandle: MirrorOperationJournalHandle | undefined;
  let operationJournal: MirrorOperationJournal | undefined;
  if (journalTargets.length > 0) {
    operationJournal = {
      schemaVersion: 1,
      kind: 'mirror-operation',
      moduleId: module.id,
      createdAt: new Date().toISOString(),
      priorEntries: [...ctx.recordedByTarget.values()].sort(compareMirrorEntries),
      targets: journalTargets,
    };
    journalHandle = persistMirrorOperationJournal(ctx.projectRoot, operationJournal);
  }

  const expected = new Map<string, ExpectedPathState>();
  const entries: MirrorEntry[] = [];
  let commitSucceeded = false;
  try {
    for (const action of actions) {
      if (action.kind === 'materialize') {
        assertSafeParentDirectories(ctx.projectRoot, action.item.targetAbs);
        assertSnapshotUnchanged(action.item.targetAbs, snapshots.get(action.item.targetAbs)!);
        const result = applyMaterialization(action.item.sourceAbs, action.item.targetAbs, action.materialization);
        const entry: MirrorEntry = { ...action.item.entry, mode: result.mode };
        if (result.mode === 'copy') entry.sourceDigest = digestFile(action.item.sourceAbs);
        entries.push(entry);
        if (!result.reused) {
          expected.set(action.item.targetAbs, {
            kind: result.mode === 'symlink' ? 'symlink' : 'file',
            sourceAbs: action.item.sourceAbs,
            digest: result.mode === 'copy' ? digestFile(action.item.targetAbs) : undefined,
          });
        }
        if (ctx.verbose) {
          log(`  ${action.item.entry.tool} ${result.reused ? 'reused' : 'wrote'} ${result.mode} ${action.item.entry.targetPath}`);
        }
      } else if (action.kind === 'generated') {
        assertSafeParentDirectories(ctx.projectRoot, action.item.targetAbs);
        assertSnapshotUnchanged(action.item.targetAbs, snapshots.get(action.item.targetAbs)!);
        const result = applyGeneratedFile(action.generated);
        entries.push({
          ...action.item.entry,
          mode: 'copy',
          sourceDigest: digestFile(action.item.targetAbs),
        });
        if (result.status === 'written') {
          expected.set(action.item.targetAbs, { kind: 'file', digest: digestFile(action.item.targetAbs) });
        }
        if (ctx.verbose) {
          const suffix = result.backupPath
            ? ` (backup ${relativeForward(ctx.projectRoot, result.backupPath)})`
            : '';
          log(`  ${action.item.entry.tool} ${result.status === 'noop' ? 'reused' : 'wrote'} copy ${action.item.entry.targetPath}${suffix}`);
        }
      } else {
        assertSafeParentDirectories(ctx.projectRoot, action.targetAbs);
        assertSnapshotUnchanged(action.targetAbs, snapshots.get(action.targetAbs)!);
        const removed = removeTrackedTarget(
          path.resolve(ctx.projectRoot, ...action.recorded.sourcePath.split('/')),
          action.targetAbs,
          action.recorded.mode,
          action.recorded.sourceDigest
        );
        if (removed) {
          expected.set(action.targetAbs, { kind: 'missing' });
        } else {
          snapshots.set(action.targetAbs, snapshotPath(action.targetAbs));
        }
      }
    }

    if (stubPlan?.changed) {
      assertSafeParentDirectories(ctx.projectRoot, stubPlan.targetAbs);
      assertSnapshotUnchanged(stubPlan.targetAbs, snapshots.get(stubPlan.targetAbs)!);
      applyClaudeIncludeStub(stubPlan);
      expected.set(stubPlan.targetAbs, { kind: 'file', digest: digestBytes(stubPlan.after) });
    }

    entries.sort(compareMirrorEntries);
    const result = { entries, claudeStubsAdded: claudeStub };
    if (journalHandle && operationJournal) {
      operationJournal = { ...operationJournal, attemptedEntries: entries };
      updateMirrorOperationJournal(ctx.projectRoot, journalHandle, operationJournal);
    }
    ctx.commit?.(result);
    commitSucceeded = true;
    if (journalHandle) removeMirrorOperationJournal(ctx.projectRoot, journalHandle);
    return result;
  } catch (error) {
    if (commitSucceeded) throw error;
    const rollbackFailures: Array<{ absPath: string; before: FileSnapshot; reason: string }> = [];
    for (const [abs, snapshot] of [...snapshots.entries()].reverse()) {
      try {
        restorePathSnapshot(abs, snapshot, expected.get(abs));
      } catch (rollbackError) {
        rollbackFailures.push({
          absPath: abs,
          before: snapshot,
          reason: rollbackError instanceof Error ? rollbackError.message : String(rollbackError),
        });
      }
    }
    pruneEmptyDirsBottomUp(ctx.projectRoot, new Set([...snapshots.keys()].map((p) => path.dirname(p))));
    if (rollbackFailures.length > 0) {
      const detail = error instanceof Error ? error.message : String(error);
      let recoveryPath: string;
      try {
        recoveryPath = persistMirrorRecoveryRecord(
          ctx.projectRoot,
          module.id,
          detail,
          rollbackFailures,
          expected
        );
      } catch (recoveryError) {
        const recoveryDetail = recoveryError instanceof Error ? recoveryError.message : String(recoveryError);
        throw new Error(
          `${detail}. Mirror rollback was incomplete for ${rollbackFailures.map((failure) => relativeForward(ctx.projectRoot, failure.absPath)).join(', ')}; ` +
            `unable to save a recovery record (${recoveryDetail}). Preserve those targets and restore their previous state from the source files or backups before retrying.`
        );
      }
      throw new Error(
        `${detail}. Mirror rollback was incomplete for ${rollbackFailures.map((failure) => relativeForward(ctx.projectRoot, failure.absPath)).join(', ')}; ` +
          `a recovery record was saved at ${relativeForward(ctx.projectRoot, recoveryPath)}. Follow its recoveryInstructions before retrying.`
      );
    }
    if (journalHandle) {
      try {
        removeMirrorOperationJournal(ctx.projectRoot, journalHandle);
      } catch {
        throw new Error(
          `Mirror targets were restored, but the recovery journal remains at ${relativeForward(ctx.projectRoot, journalHandle.absPath)}. Preserve it and inspect that path before retrying.`
        );
      }
    }
    throw error;
  }
}

export interface CopyMirrorRefreshRecord {
  tool: MirrorTool;
  targetPath: string;
}

export interface CopyMirrorRefreshFailure extends CopyMirrorRefreshRecord {
  message: string;
}

export interface CopyMirrorRefreshResult {
  refreshed: CopyMirrorRefreshRecord[];
  unchanged: CopyMirrorRefreshRecord[];
  failed: CopyMirrorRefreshFailure[];
}

export interface CopyMirrorRefreshOptions {
  projectRoot: string;
  augxVersion: string;
  ignorePatterns?: readonly string[];
  now?: () => string;
}

/**
 * Refresh only recorded copy-mode targets for a resolved module.
 * Symlinks are not inspected or rewritten. Each target and its new digest
 * are committed in one mirror transaction so a retry remains safe.
 */
export function refreshCopyMirrors(
  module: ResolvedModule,
  options: CopyMirrorRefreshOptions
): CopyMirrorRefreshResult {
  const result: CopyMirrorRefreshResult = { refreshed: [], unchanged: [], failed: [] };
  try {
    recoverMirrorOperations(options.projectRoot, [module.id]);
  } catch (error) {
    result.failed.push({
      tool: 'claude-code',
      targetPath: '.augment/mirror-recovery',
      message: error instanceof Error
        ? error.message
        : 'Mirror recovery is blocked. Preserve current targets and inspect .augment/mirror-recovery before retrying.',
    });
    return result;
  }

  let initialEntries: unknown;
  try {
    initialEntries = readMirrorManifest(options.projectRoot).manifest.mirrors?.[module.id];
  } catch (error) {
    result.failed.push({
      tool: 'claude-code',
      targetPath: '.augment/coordination.json',
      message: error instanceof Error ? error.message : String(error),
    });
    return result;
  }

  if (initialEntries === undefined) return result;
  if (!Array.isArray(initialEntries)) {
    result.failed.push({
      tool: 'claude-code',
      targetPath: '.augment/coordination.json',
      message: `Invalid mirrors[${module.id}] record. Restore a valid mirror record, then retry the update.`,
    });
    return result;
  }

  const entries: MirrorEntry[] = [];
  for (const rawEntry of initialEntries as unknown[]) {
    if (
      typeof rawEntry !== 'object' || rawEntry === null || Array.isArray(rawEntry) ||
      !isMirrorTool((rawEntry as Record<string, unknown>).tool) ||
      typeof (rawEntry as Record<string, unknown>).sourcePath !== 'string' ||
      typeof (rawEntry as Record<string, unknown>).targetPath !== 'string' ||
      !isMirrorMode((rawEntry as Record<string, unknown>).mode) ||
      ((rawEntry as Record<string, unknown>).sourceDigest !== undefined &&
        typeof (rawEntry as Record<string, unknown>).sourceDigest !== 'string')
    ) {
      result.failed.push({
        tool: 'claude-code',
        targetPath: '.augment/coordination.json',
        message: `Invalid mirror entry for ${module.id}. Restore a valid mirror record, then retry the update.`,
      });
      return result;
    }
    entries.push(rawEntry as MirrorEntry);
  }

  const desiredByKey = new Map<string, ReturnType<typeof computeDesiredEntries>[number]>();
  for (const tool of MIRROR_TOOLS) {
    for (const item of computeDesiredEntries(options.projectRoot, module, tool)) {
      desiredByKey.set(mirrorEntryKey(item.entry as MirrorEntry), item);
    }
  }

  const copyEntries = entries.filter((entry) => entry.mode === 'copy');
  const targetCounts = new Map<string, number>();
  for (const entry of entries) {
    const targetKey = mirrorTargetKey(entry);
    targetCounts.set(targetKey, (targetCounts.get(targetKey) ?? 0) + 1);
  }

  for (const entry of copyEntries) {
    const record = { tool: entry.tool, targetPath: entry.targetPath };
    const targetKey = mirrorTargetKey(entry);
    if ((targetCounts.get(targetKey) ?? 0) > 1) {
      result.failed.push({ ...record, message: 'Duplicate mirror target record. Run augx link to reconcile mirror ownership.' });
      continue;
    }

    const desired = desiredByKey.get(mirrorEntryKey(entry));
    if (!desired) {
      result.failed.push({
        ...record,
        message: `This target no longer matches a current module rule. Run "augx link ${module.id} --mirror ${entry.tool}" to reconcile it.`,
      });
      continue;
    }

    try {
      const manifest = readMirrorManifest(options.projectRoot).manifest;
      const currentEntries = manifest.mirrors?.[module.id] ?? [];
      if (!Array.isArray(currentEntries)) throw new Error(`Invalid mirrors[${module.id}] record.`);
      const currentEntry = currentEntries.find((candidate) =>
        candidate.tool === entry.tool && candidate.targetPath === entry.targetPath
      );
      if (!currentEntry || !mirrorEntryEquals(currentEntry, entry)) {
        throw new Error('Mirror ownership changed during update. Run the update again to retry safely.');
      }

      const targetAbs = path.resolve(options.projectRoot, ...entry.targetPath.split('/'));
      assertContainedPath(options.projectRoot, targetAbs, 'mirror target');
      assertSafeParentDirectories(options.projectRoot, targetAbs);
      const targetStat = lstatIfPresent(targetAbs);
      if (targetStat?.isSymbolicLink() || (targetStat && !targetStat.isFile())) {
        throw new Error(`Refusing to replace non-copy mirror target ${entry.targetPath}. Restore the recorded copy, then retry.`);
      }
      const beforeDigest = targetStat ? digestFile(targetAbs) : undefined;
      if (beforeDigest !== undefined && entry.sourceDigest !== undefined && beforeDigest !== entry.sourceDigest) {
        throw new Error(`Refusing to overwrite hand-edited mirror target ${entry.targetPath}. ${copyMirrorRelinkAction(module.id, entry.tool)}`);
      }
      if (beforeDigest !== undefined && entry.tool !== 'claude-code' && entry.sourceDigest === undefined) {
        throw new Error(`Cannot verify ownership of ${entry.targetPath} because its copy digest is missing. ${copyMirrorRelinkAction(module.id, entry.tool)}`);
      }

      let moduleForTarget = module;
      if (entry.tool === 'claude-code') {
        const rule = module.rulesFiles.find((file) =>
          path.resolve(module.rootPath, ...file.relativePath.split('/')) === desired.sourceAbs
        );
        if (!rule) throw new Error(`Current module source is missing for ${entry.targetPath}. Run augx link to reconcile the mirror.`);
        moduleForTarget = { ...module, rulesFiles: [rule] };
      }

      const augxEntrySet = currentEntries as MirrorEntry[];
      const previousDigest = beforeDigest;
      const updated = mirrorModule(moduleForTarget, [entry.tool], {
        projectRoot: options.projectRoot,
        augxVersion: options.augxVersion,
        ignorePatterns: options.ignorePatterns ?? DEFAULT_EXPORT_IGNORE,
        now: options.now ?? (() => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')),
        recordedByTarget: new Map([[entry.targetPath, entry]]),
        manageClaudeIncludeStub: false,
        commit: (mirrorResult) => {
          const replacements = new Map(mirrorResult.entries.map((nextEntry) => [mirrorTargetKey(nextEntry), nextEntry]));
          const nextEntries = augxEntrySet
            .filter((oldEntry) => !replacements.has(mirrorTargetKey(oldEntry)))
            .concat(mirrorResult.entries)
            .sort(compareMirrorEntries);
          persistMirrorEntriesIfCurrent(options.projectRoot, module.id, augxEntrySet, nextEntries);
        },
      });

      const updatedEntry = updated.entries.find((candidate) => candidate.targetPath === entry.targetPath);
      if (!updatedEntry) throw new Error(`Mirror runner did not reconcile ${entry.targetPath}.`);
      const afterStat = lstatIfPresent(targetAbs);
      const afterDigest = afterStat?.isFile() ? digestFile(targetAbs) : undefined;
      if (beforeDigest !== afterDigest || previousDigest !== updatedEntry.sourceDigest) {
        result.refreshed.push(record);
      } else {
        result.unchanged.push(record);
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      const action = /hand-edit|drift|ownership|digest|non-copy/i.test(detail)
        ? copyMirrorRelinkAction(module.id, entry.tool)
        : `Retry with "augx update --module ${module.id}" after resolving the file error.`;
      const actionAlreadyIncluded = /augx (link|update) /.test(detail);
      result.failed.push({
        ...record,
        message: detail.includes(entry.targetPath)
          ? `${detail}${actionAlreadyIncluded ? '' : ` ${action}`}`
          : `${detail} Target: ${entry.targetPath}.${actionAlreadyIncluded ? '' : ` ${action}`}`,
      });
    }
  }

  return result;
}

function mirrorEntryKey(entry: Pick<MirrorEntry, 'tool' | 'sourcePath' | 'targetPath'>): string {
  return `${entry.tool}\0${entry.sourcePath}\0${entry.targetPath}`;
}

function mirrorTargetKey(entry: Pick<MirrorEntry, 'tool' | 'targetPath'>): string {
  return `${entry.tool}\0${entry.targetPath}`;
}

function mirrorEntryEquals(left: MirrorEntry, right: MirrorEntry): boolean {
  return left.tool === right.tool &&
    left.sourcePath === right.sourcePath &&
    left.targetPath === right.targetPath &&
    left.mode === right.mode &&
    left.sourceDigest === right.sourceDigest;
}

function copyMirrorRelinkAction(moduleId: string, tool: MirrorTool): string {
  if (tool === 'claude-code') {
    return `Review or restore the target, then run "augx link ${moduleId} --mirror ${tool}".`;
  }
  return `Review the target, then run "augx link ${moduleId} --mirror ${tool} --force" to back it up before replacement.`;
}

type PlannedMirrorAction =
  | {
      kind: 'materialize';
      item: ReturnType<typeof computeDesiredEntries>[number];
      materialization: PlannedMaterialization;
    }
  | {
      kind: 'generated';
      item: ReturnType<typeof computeDesiredEntries>[number];
      content: string;
      generated: PlannedGeneratedFile;
    }
  | { kind: 'prune'; targetAbs: string; recorded: MirrorEntry; before: FileSnapshot };

/**
 * Delete a materialized target if it still matches what `augx link` wrote
 * (an unmodified symlink or content-equal copy). Returns `true` when the
 * destination was removed; returns `false` when the file appears to be
 * hand-edited, in which case the caller leaves it in place.
 */
export function removeTrackedTarget(
  sourceAbs: string,
  targetAbs: string,
  recordedMode: MirrorMode,
  sourceDigest?: string
): boolean {
  const state = planTrackedRemoval(sourceAbs, targetAbs, {
    mode: recordedMode,
    sourceDigest,
  });
  if (state === 'absent' || state === 'remove') {
    if (state === 'remove') fs.unlinkSync(targetAbs);
    return true;
  }
  return false;
}

type PlannedMaterialization = {
  reused: boolean;
  mode: MirrorMode;
  recordedMode?: MirrorMode;
  before: FileSnapshot;
};

function planMaterialization(
  ctx: MirrorToolContext,
  sourceAbs: string,
  targetAbs: string,
  recorded?: MirrorEntry
): PlannedMaterialization {
  assertContainedPath(ctx.projectRoot, targetAbs, 'mirror target');
  assertSafeParentDirectories(ctx.projectRoot, targetAbs);

  const before = snapshotPath(targetAbs);
  if (before.kind === 'missing') {
    return { reused: false, mode: recorded?.mode ?? 'symlink', recordedMode: recorded?.mode, before };
  }

  if (!recorded) {
    throw new Error(
      `Refusing to overwrite untracked mirror target ${relativeForward(ctx.projectRoot, targetAbs)}.`
    );
  }

  const currentMode = trackedTargetMode(sourceAbs, targetAbs);
  if (currentMode !== undefined) {
    return { reused: true, mode: currentMode, recordedMode: recorded.mode, before };
  }

  const recordedSource = path.resolve(ctx.projectRoot, ...recorded.sourcePath.split('/'));
  const trackedState = planTrackedRemoval(
    recordedSource,
    targetAbs,
    recorded,
    ctx.projectRoot
  );
  if (trackedState !== 'remove') {
    throw new Error(
      `Refusing to overwrite hand-edited mirror target ${relativeForward(ctx.projectRoot, targetAbs)}.`
    );
  }
  return { reused: false, mode: recorded.mode, recordedMode: recorded.mode, before };
}

function trackedTargetMode(sourceAbs: string, targetAbs: string): MirrorMode | undefined {
  const stat = lstatIfPresent(targetAbs);
  if (!stat) return undefined;
  if (stat.isSymbolicLink()) {
    const linkDest = fs.readlinkSync(targetAbs);
    const resolved = path.isAbsolute(linkDest)
      ? linkDest
      : path.resolve(path.dirname(targetAbs), linkDest);
    return path.resolve(resolved) === path.resolve(sourceAbs) ? 'symlink' : undefined;
  }
  if (stat.isFile() && fs.existsSync(sourceAbs) && fs.statSync(sourceAbs).isFile() && filesEqual(sourceAbs, targetAbs)) {
    return 'copy';
  }
  return undefined;
}

function applyMaterialization(
  sourceAbs: string,
  targetAbs: string,
  plan: PlannedMaterialization
): MaterializeResult {
  if (plan.reused) return { mode: plan.mode, reused: true };
  fs.mkdirSync(path.dirname(targetAbs), { recursive: true });
  const stageAbs = stagingPath(targetAbs);
  try {
    if (plan.recordedMode === 'copy') {
      fs.copyFileSync(sourceAbs, stageAbs);
      plan.mode = 'copy';
    } else {
      try {
        fs.symlinkSync(sourceAbs, stageAbs, 'file');
        plan.mode = 'symlink';
      } catch (err) {
        const code = (err as NodeJS.ErrnoException).code ?? '';
        if (!SYMLINK_FALLBACK_CODES.has(code)) throw err;
        fs.copyFileSync(sourceAbs, stageAbs);
        plan.mode = 'copy';
      }
    }
    if (lstatIfPresent(targetAbs)) fs.unlinkSync(targetAbs);
    fs.renameSync(stageAbs, targetAbs);
    return { mode: plan.mode, reused: false };
  } catch (error) {
    removeIfPresent(stageAbs);
    throw error;
  }
}

type RemovalPlan = 'absent' | 'remove' | 'hand-edited';

function planTrackedRemoval(
  sourceAbs: string,
  targetAbs: string,
  recorded: Pick<MirrorEntry, 'mode' | 'sourceDigest'>,
  projectRoot?: string
): RemovalPlan {
  const stat = lstatIfPresent(targetAbs);
  if (!stat) return 'absent';
  if (stat.isSymbolicLink()) {
    const linkDest = fs.readlinkSync(targetAbs);
    const resolved = path.isAbsolute(linkDest)
      ? linkDest
      : path.resolve(path.dirname(targetAbs), linkDest);
    return path.resolve(resolved) === path.resolve(sourceAbs) ? 'remove' : 'hand-edited';
  }
  if (recorded.mode === 'copy' && stat.isFile()) {
    if (recorded.sourceDigest !== undefined) {
      return digestFile(targetAbs) === recorded.sourceDigest ? 'remove' : 'hand-edited';
    }
    // Older copy records have no digest. Read their source only when its real
    // path stays inside this project; package sources may live outside it.
    if (projectRoot && !isContainedSourcePath(projectRoot, sourceAbs)) return 'hand-edited';
    return fs.existsSync(sourceAbs) && fs.statSync(sourceAbs).isFile() && filesEqual(sourceAbs, targetAbs)
      ? 'remove'
      : 'hand-edited';
  }
  return 'hand-edited';
}

function isContainedSourcePath(projectRoot: string, sourceAbs: string): boolean {
  let rootAbs: string;
  let sourceRealPath: string;
  try {
    rootAbs = resolveProjectRoot(projectRoot);
    sourceRealPath = fs.realpathSync(sourceAbs);
  } catch {
    return false;
  }
  const relative = path.relative(rootAbs, sourceRealPath);
  return relative === '' || (
    relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)
  );
}

interface FileSnapshot {
  kind: 'missing' | 'file' | 'symlink';
  data?: Buffer;
  linkDest?: string;
  mode?: number;
}

interface ExpectedPathState {
  kind: 'missing' | 'file' | 'symlink';
  digest?: string;
  sourceAbs?: string;
  linkDest?: string;
}

interface JournalExpectedState {
  kind: 'missing' | 'file' | 'symlink';
  digest?: string;
  sourcePath?: string;
  linkDest?: string;
}

interface MirrorOperationJournalTarget {
  kind: 'mirror-target' | 'claude-stub';
  tool?: MirrorTool;
  sourcePath?: string;
  targetPath: string;
  before: Record<string, unknown>;
  expectedAfter: JournalExpectedState[];
}

interface MirrorOperationJournal {
  schemaVersion: 1;
  kind: 'mirror-operation';
  moduleId: string;
  createdAt: string;
  priorEntries: MirrorEntry[];
  attemptedEntries?: MirrorEntry[];
  targets: MirrorOperationJournalTarget[];
}

interface MirrorOperationJournalHandle {
  absPath: string;
  content: string;
}

function snapshotPath(absPath: string): FileSnapshot {
  const stat = lstatIfPresent(absPath);
  if (!stat) return { kind: 'missing' };
  if (stat.isSymbolicLink()) {
    return { kind: 'symlink', linkDest: fs.readlinkSync(absPath), mode: stat.mode & 0o777 };
  }
  if (stat.isFile()) {
    return { kind: 'file', data: fs.readFileSync(absPath), mode: stat.mode & 0o777 };
  }
  throw new Error(`Refusing to modify non-file mirror target: ${absPath}`);
}

function snapshotsEqual(a: FileSnapshot, b: FileSnapshot): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === 'missing') return true;
  if (a.kind === 'symlink') return a.linkDest === b.linkDest;
  return a.data?.equals(b.data ?? Buffer.alloc(0)) === true;
}

function expectedStateMatches(absPath: string, expected: ExpectedPathState): boolean {
  const current = snapshotPath(absPath);
  if (current.kind !== expected.kind) return false;
  if (current.kind === 'missing') return true;
  if (current.kind === 'symlink') {
    if (expected.sourceAbs) {
      const resolved = path.isAbsolute(current.linkDest!)
        ? current.linkDest!
        : path.resolve(path.dirname(absPath), current.linkDest!);
      return path.resolve(resolved) === path.resolve(expected.sourceAbs);
    }
    return current.linkDest === expected.linkDest;
  }
  return expected.digest !== undefined && digestBytes(current.data!) === expected.digest;
}

function assertSnapshotUnchanged(absPath: string, snapshot: FileSnapshot): void {
  if (!snapshotsEqual(snapshotPath(absPath), snapshot)) {
    throw new Error(`Mirror target changed during materialization: ${absPath}`);
  }
}

function restorePathSnapshot(
  absPath: string,
  before: FileSnapshot,
  expected?: ExpectedPathState
): void {
  const current = snapshotPath(absPath);
  if (snapshotsEqual(current, before)) return;
  const safeToRestore = current.kind === 'missing' || (expected !== undefined && expectedStateMatches(absPath, expected));
  if (!safeToRestore) {
    throw new Error(`Preserving changed target during rollback: ${absPath}`);
  }

  if (before.kind === 'missing') {
    if (current.kind !== 'missing') fs.unlinkSync(absPath);
    return;
  }

  const stageAbs = stagingPath(absPath);
  try {
    if (before.kind === 'symlink') {
      fs.symlinkSync(before.linkDest!, stageAbs, 'file');
    } else {
      fs.writeFileSync(stageAbs, before.data!, { mode: before.mode });
    }
    if (lstatIfPresent(absPath)) fs.unlinkSync(absPath);
    fs.renameSync(stageAbs, absPath);
  } catch (error) {
    removeIfPresent(stageAbs);
    throw error;
  }
}

function persistMirrorRecoveryRecord(
  projectRoot: string,
  moduleId: string,
  operationError: string,
  failures: readonly { absPath: string; before: FileSnapshot; reason: string }[],
  expected: ReadonlyMap<string, ExpectedPathState>
): string {
  const recoveryDir = path.join(projectRoot, '.augment', 'mirror-recovery');
  assertContainedPath(projectRoot, recoveryDir, 'mirror recovery record');
  assertSafeParentDirectories(projectRoot, path.join(recoveryDir, 'placeholder.json'));
  fs.mkdirSync(recoveryDir, { recursive: true });
  const safeModuleId = moduleId.replace(/[^a-zA-Z0-9._-]+/g, '-') || 'module';
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const recordPath = path.join(
    recoveryDir,
    `${safeModuleId}-${timestamp}-${randomBytes(5).toString('hex')}.json`
  );
  const partialTargets = failures.map((failure) => {
    let current: unknown;
    try {
      current = snapshotForRecovery(snapshotPath(failure.absPath));
    } catch (error) {
      current = { kind: 'unavailable', reason: error instanceof Error ? error.message : String(error) };
    }
    return {
      targetPath: relativeForward(projectRoot, failure.absPath),
      rollbackError: failure.reason,
      previous: snapshotForRecovery(failure.before),
      current,
      expectedAfterWrite: expected.get(failure.absPath),
    };
  });
  const recoveryInstructions = [
    'Inspect each partialTargets entry and preserve any current content that contains user edits.',
    'For previous.kind=file, restore the exact previous bytes by base64-decoding previous.contentBase64 to targetPath and apply previous.mode when present.',
    'For previous.kind=symlink, recreate the symlink at targetPath using previous.linkDest as its destination.',
    'For previous.kind=missing, remove the target only when current still matches this failed augx materialization.',
    'Review existing generated backups before retrying augx link so no user backup is replaced.',
  ];
  const content = `${JSON.stringify({
    schemaVersion: 1,
    moduleId,
    createdAt: new Date().toISOString(),
    operationError,
    recoveryInstructions,
    partialTargets,
  }, null, 2)}\n`;
  const stagePath = stagingPath(recordPath);
  try {
    fs.writeFileSync(stagePath, content, { encoding: 'utf-8', flag: 'wx' });
    fs.renameSync(stagePath, recordPath);
  } catch (error) {
    removeIfPresent(stagePath);
    throw error;
  }
  return recordPath;
}

function snapshotForRecovery(snapshot: FileSnapshot): Record<string, unknown> {
  if (snapshot.kind === 'file') {
    return {
      kind: snapshot.kind,
      contentBase64: snapshot.data?.toString('base64'),
      mode: snapshot.mode,
    };
  }
  if (snapshot.kind === 'symlink') {
    return { kind: snapshot.kind, linkDest: snapshot.linkDest, mode: snapshot.mode };
  }
  return { kind: snapshot.kind };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function canonicalizeJson(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalizeJson);
  if (!isPlainRecord(value)) return value;
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(value).sort()) result[key] = canonicalizeJson(value[key]);
  return result;
}

function mirrorEntriesEqual(left: readonly MirrorEntry[], right: readonly MirrorEntry[]): boolean {
  const sortEntries = (entries: readonly MirrorEntry[]) =>
    [...entries].sort(compareMirrorEntries);
  return JSON.stringify(canonicalizeJson(sortEntries(left))) ===
    JSON.stringify(canonicalizeJson(sortEntries(right)));
}

function isSafeModuleId(value: string): boolean {
  return value.split('/').every((segment) =>
    segment.length > 0 && segment !== '.' && segment !== '..' && /^[A-Za-z0-9._@-]+$/.test(segment)
  );
}

function resolveJournalRelativePath(projectRoot: string, value: unknown): string | undefined {
  if (
    typeof value !== 'string' || value.length === 0 || value.includes('\\') || value.includes('\0') ||
    path.isAbsolute(value) || value.split('/').some((segment) => !segment || segment === '.' || segment === '..')
  ) return undefined;

  const absPath = path.resolve(projectRoot, ...value.split('/'));
  const relative = path.relative(path.resolve(projectRoot), absPath);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return undefined;
  return absPath;
}

/**
 * Resolve the recorded module source without imposing project-root containment.
 * Installed module files commonly live beside the CLI package, outside the
 * consuming project. Callers use this path only to verify symlink provenance;
 * mutation targets continue to use `resolveJournalRelativePath`.
 */
function resolveJournalSourcePath(projectRoot: string, value: unknown): string | undefined {
  if (
    typeof value !== 'string' || value.length === 0 || value.includes('\\') || value.includes('\0') ||
    path.isAbsolute(value) || path.win32.isAbsolute(value) ||
    value.split('/').some((segment) => !segment || segment === '.')
  ) return undefined;
  return path.resolve(projectRoot, ...value.split('/'));
}

function isMirrorTargetPath(projectRoot: string, moduleId: string, tool: MirrorTool, targetAbs: string): boolean {
  const adapterTarget = path.resolve(ADAPTERS[tool].mirrorPath(projectRoot, moduleId));
  if (tool !== 'claude-code') return targetAbs === adapterTarget;
  const relative = path.relative(adapterTarget, targetAbs);
  return relative.length > 0 && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function parseJournalSnapshot(value: unknown): FileSnapshot | undefined {
  if (!isPlainRecord(value) || typeof value.kind !== 'string') return undefined;
  const mode = value.mode;
  if (mode !== undefined && (typeof mode !== 'number' || !Number.isInteger(mode) || mode < 0 || mode > 0o777)) {
    return undefined;
  }
  if (value.kind === 'missing') return { kind: 'missing' };
  if (value.kind === 'symlink' && typeof value.linkDest === 'string') {
    return { kind: 'symlink', linkDest: value.linkDest, mode: mode as number | undefined };
  }
  if (value.kind === 'file' && typeof value.contentBase64 === 'string') {
    const data = Buffer.from(value.contentBase64, 'base64');
    if (data.toString('base64') !== value.contentBase64) return undefined;
    return { kind: 'file', data, mode: mode as number | undefined };
  }
  return undefined;
}

function parseJournalExpectedState(
  projectRoot: string,
  value: unknown
): JournalExpectedState | undefined {
  if (!isPlainRecord(value) || typeof value.kind !== 'string') return undefined;
  if (value.kind === 'missing') return { kind: 'missing' };
  if (value.kind === 'file' && typeof value.digest === 'string' && /^[a-f0-9]{64}$/i.test(value.digest)) {
    return { kind: 'file', digest: value.digest.toLowerCase() };
  }
  if (value.kind === 'symlink' && resolveJournalSourcePath(projectRoot, value.sourcePath)) {
    return { kind: 'symlink', sourcePath: value.sourcePath as string };
  }
  return undefined;
}

function parseJournalEntries(
  projectRoot: string,
  moduleId: string,
  value: unknown
): MirrorEntry[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const entries: MirrorEntry[] = [];
  const targets = new Set<string>();
  for (const candidate of value) {
    if (!isPlainRecord(candidate) || !isMirrorTool(candidate.tool) || !isMirrorMode(candidate.mode)) return undefined;
    if (typeof candidate.sourcePath !== 'string' || typeof candidate.targetPath !== 'string') return undefined;
    if (!resolveJournalSourcePath(projectRoot, candidate.sourcePath)) return undefined;
    const targetAbs = resolveJournalRelativePath(projectRoot, candidate.targetPath);
    if (!targetAbs || !isMirrorTargetPath(projectRoot, moduleId, candidate.tool, targetAbs)) return undefined;
    if (candidate.sourceDigest !== undefined && typeof candidate.sourceDigest !== 'string') return undefined;
    if (targets.has(candidate.targetPath)) return undefined;
    targets.add(candidate.targetPath);
    entries.push(candidate as unknown as MirrorEntry);
  }
  return entries;
}

function parseMirrorOperationJournal(
  projectRoot: string,
  value: unknown
): MirrorOperationJournal | undefined {
  if (
    !isPlainRecord(value) || value.schemaVersion !== 1 || value.kind !== 'mirror-operation' ||
    typeof value.moduleId !== 'string' || !isSafeModuleId(value.moduleId) ||
    typeof value.createdAt !== 'string' || !Array.isArray(value.targets)
  ) return undefined;

  const priorEntries = parseJournalEntries(projectRoot, value.moduleId, value.priorEntries);
  if (!priorEntries) return undefined;
  const attemptedEntries = value.attemptedEntries === undefined
    ? undefined
    : parseJournalEntries(projectRoot, value.moduleId, value.attemptedEntries);
  if (value.attemptedEntries !== undefined && !attemptedEntries) return undefined;

  const targets: MirrorOperationJournalTarget[] = [];
  const targetPaths = new Set<string>();
  for (const candidate of value.targets) {
    if (!isPlainRecord(candidate) || typeof candidate.kind !== 'string' || typeof candidate.targetPath !== 'string') {
      return undefined;
    }
    const targetAbs = resolveJournalRelativePath(projectRoot, candidate.targetPath);
    const before = parseJournalSnapshot(candidate.before);
    if (!targetAbs || !before || !Array.isArray(candidate.expectedAfter) || candidate.expectedAfter.length === 0) {
      return undefined;
    }
    if (targetPaths.has(candidate.targetPath)) return undefined;
    targetPaths.add(candidate.targetPath);

    const expectedAfter: JournalExpectedState[] = [];
    for (const expectedCandidate of candidate.expectedAfter) {
      const expected = parseJournalExpectedState(projectRoot, expectedCandidate);
      if (!expected) return undefined;
      expectedAfter.push(expected);
    }

    if (candidate.kind === 'mirror-target') {
      if (
        !isMirrorTool(candidate.tool) || typeof candidate.sourcePath !== 'string' ||
        !resolveJournalSourcePath(projectRoot, candidate.sourcePath) ||
        !isMirrorTargetPath(projectRoot, value.moduleId, candidate.tool, targetAbs)
      ) return undefined;
      if (expectedAfter.some((state) => state.kind === 'symlink' && state.sourcePath !== candidate.sourcePath)) {
        return undefined;
      }
      const relatedEntries = [...priorEntries, ...(attemptedEntries ?? [])]
        .filter((entry) => entry.targetPath === candidate.targetPath);
      if (relatedEntries.some((entry) => entry.tool !== candidate.tool || entry.sourcePath !== candidate.sourcePath)) {
        return undefined;
      }
      targets.push({
        kind: 'mirror-target',
        tool: candidate.tool,
        sourcePath: candidate.sourcePath,
        targetPath: candidate.targetPath,
        before: snapshotForRecovery(before),
        expectedAfter,
      });
    } else if (candidate.kind === 'claude-stub') {
      if (
        candidate.targetPath !== 'CLAUDE.md' || candidate.tool !== undefined || candidate.sourcePath !== undefined ||
        expectedAfter.some((state) => state.kind !== 'file')
      ) return undefined;
      targets.push({
        kind: 'claude-stub',
        targetPath: candidate.targetPath,
        before: snapshotForRecovery(before),
        expectedAfter,
      });
    } else {
      return undefined;
    }
  }
  if (targets.length === 0) return undefined;

  return {
    schemaVersion: 1,
    kind: 'mirror-operation',
    moduleId: value.moduleId,
    createdAt: value.createdAt,
    priorEntries,
    attemptedEntries,
    targets,
  };
}

function ensureMirrorRecoveryDirectory(projectRoot: string, create: boolean): string | undefined {
  const augmentDir = path.join(projectRoot, '.augment');
  const recoveryDir = path.join(augmentDir, 'mirror-recovery');
  let blockedPath = '.augment/mirror-recovery';
  try {
    let augmentStat = lstatIfPresent(augmentDir);
    if (!augmentStat) {
      if (!create) return undefined;
      fs.mkdirSync(augmentDir);
      augmentStat = fs.lstatSync(augmentDir);
    }
    if (!augmentStat.isDirectory() || augmentStat.isSymbolicLink()) {
      blockedPath = '.augment';
      throw new Error('unsafe parent');
    }

    let recoveryStat = lstatIfPresent(recoveryDir);
    if (!recoveryStat) {
      if (!create) return undefined;
      fs.mkdirSync(recoveryDir);
      recoveryStat = fs.lstatSync(recoveryDir);
    }
    if (!recoveryStat.isDirectory() || recoveryStat.isSymbolicLink()) {
      throw new Error('unsafe directory');
    }
    assertSafeParentDirectories(projectRoot, path.join(recoveryDir, 'placeholder.json'));
    return recoveryDir;
  } catch {
    throw new Error(
      `Mirror recovery cannot safely access ${blockedPath}. Preserve mirror targets, inspect that path, and retry after it is a regular project directory.`
    );
  }
}

function writeMirrorJournalFile(
  projectRoot: string,
  handle: MirrorOperationJournalHandle,
  content: string,
  expectedCurrent: string | undefined
): void {
  const relativeJournal = relativeForward(projectRoot, handle.absPath);
  let stagePath: string | undefined;
  try {
    const recoveryDir = ensureMirrorRecoveryDirectory(projectRoot, true)!;
    if (path.dirname(path.resolve(handle.absPath)) !== path.resolve(recoveryDir)) throw new Error('invalid location');
    const currentStat = lstatIfPresent(handle.absPath);
    if (expectedCurrent === undefined) {
      if (currentStat) throw new Error('journal already exists');
    } else {
      if (!currentStat || !currentStat.isFile() || currentStat.isSymbolicLink()) throw new Error('journal changed');
      if (fs.readFileSync(handle.absPath, 'utf-8') !== expectedCurrent) throw new Error('journal changed');
    }

    stagePath = path.join(
      recoveryDir,
      `.${path.basename(handle.absPath)}.${process.pid}-${randomBytes(6).toString('hex')}.tmp`
    );
    const descriptor = fs.openSync(stagePath, 'wx', 0o600);
    try {
      fs.writeSync(descriptor, content, 0, 'utf-8');
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
    fs.renameSync(stagePath, handle.absPath);
    handle.content = content;
  } catch {
    if (stagePath) {
      try { removeIfPresent(stagePath); } catch { /* Preserve the original safe diagnostic. */ }
    }
    throw new Error(
      `Could not persist mirror recovery journal at ${relativeJournal}. Preserve current targets and inspect the recovery directory before retrying.`
    );
  }
}

function persistMirrorOperationJournal(
  projectRoot: string,
  journal: MirrorOperationJournal
): MirrorOperationJournalHandle {
  let recoveryDir: string | undefined;
  try {
    recoveryDir = ensureMirrorRecoveryDirectory(projectRoot, true);
  } catch {
    throw new Error(
      `Could not create a mirror recovery journal under .augment/mirror-recovery. No mirror targets were changed; inspect that path and retry.`
    );
  }
  if (!recoveryDir) {
    throw new Error('Could not create a mirror recovery journal under .augment/mirror-recovery. No mirror targets were changed; inspect that path and retry.');
  }
  const safeModuleId = journal.moduleId.replace(/[^a-zA-Z0-9._-]+/g, '-') || 'module';
  const absPath = path.join(
    recoveryDir,
    `operation-${safeModuleId}-${process.pid}-${randomBytes(8).toString('hex')}.json`
  );
  const handle: MirrorOperationJournalHandle = { absPath, content: '' };
  const content = `${JSON.stringify(journal, null, 2)}\n`;
  writeMirrorJournalFile(projectRoot, handle, content, undefined);
  return handle;
}

function updateMirrorOperationJournal(
  projectRoot: string,
  handle: MirrorOperationJournalHandle,
  journal: MirrorOperationJournal
): void {
  const content = `${JSON.stringify(journal, null, 2)}\n`;
  writeMirrorJournalFile(projectRoot, handle, content, handle.content);
}

function removeMirrorOperationJournal(projectRoot: string, handle: MirrorOperationJournalHandle): void {
  const relativeJournal = relativeForward(projectRoot, handle.absPath);
  try {
    const stat = lstatIfPresent(handle.absPath);
    if (!stat) return;
    if (!stat.isFile() || stat.isSymbolicLink() || fs.readFileSync(handle.absPath, 'utf-8') !== handle.content) {
      throw new Error('changed journal');
    }
    fs.unlinkSync(handle.absPath);
  } catch {
    throw new Error(
      `Mirror recovery journal ${relativeJournal} could not be safely removed. Preserve it and inspect that path before retrying.`
    );
  }
}

function journalExpectedMatchesSnapshot(
  projectRoot: string,
  absPath: string,
  current: FileSnapshot,
  expected: JournalExpectedState
): boolean {
  if (expected.kind !== current.kind) return false;
  if (expected.kind === 'missing') return true;
  if (expected.kind === 'file') {
    return current.kind === 'file' && digestBytes(current.data ?? Buffer.alloc(0)) === expected.digest;
  }
  if (current.kind !== 'symlink') return false;
  if (expected.sourcePath) {
    const sourceAbs = resolveJournalSourcePath(projectRoot, expected.sourcePath);
    if (!sourceAbs) return false;
    const resolved = path.isAbsolute(current.linkDest!)
      ? current.linkDest!
      : path.resolve(path.dirname(absPath), current.linkDest!);
    return path.resolve(resolved) === path.resolve(sourceAbs);
  }
  return current.linkDest === expected.linkDest;
}

function journalExpectedPathState(
  projectRoot: string,
  expected: JournalExpectedState
): ExpectedPathState {
  if (expected.kind === 'symlink' && expected.sourcePath) {
    return {
      kind: 'symlink',
      sourceAbs: resolveJournalSourcePath(projectRoot, expected.sourcePath),
    };
  }
  return {
    kind: expected.kind,
    digest: expected.digest,
    linkDest: expected.linkDest,
  };
}

function journalSnapshotTargetPath(
  projectRoot: string,
  moduleId: string,
  target: MirrorOperationJournalTarget
): string | undefined {
  const targetAbs = resolveJournalRelativePath(projectRoot, target.targetPath);
  if (!targetAbs) return undefined;
  if (target.kind === 'claude-stub') {
    return target.targetPath === 'CLAUDE.md' ? targetAbs : undefined;
  }
  if (!target.tool || !target.sourcePath) return undefined;
  if (!resolveJournalSourcePath(projectRoot, target.sourcePath)) return undefined;
  return isMirrorTargetPath(projectRoot, moduleId, target.tool, targetAbs) ? targetAbs : undefined;
}

function mirrorRecoveryBlocked(
  journalPath: string,
  reason: string,
  targetPath?: string
): Error {
  const location = targetPath ? ` Target: ${targetPath}.` : '';
  return new Error(
    `Mirror recovery is blocked at ${journalPath}: ${reason}.${location} Preserve current targets and ownership, inspect this journal and .augment/coordination.json, then retry after reconciling them.`
  );
}

function readJournalManifest(projectRoot: string, journalPath: string): MirrorManifest {
  const manifestPath = path.join(projectRoot, '.augment', 'coordination.json');
  try {
    const stat = lstatIfPresent(manifestPath);
    if (stat && (!stat.isFile() || stat.isSymbolicLink())) {
      throw new Error('unsafe manifest path');
    }
    return readMirrorManifest(projectRoot).manifest;
  } catch {
    throw mirrorRecoveryBlocked(journalPath, 'mirror ownership could not be safely read');
  }
}

function recoverOneMirrorOperation(
  projectRoot: string,
  journalPath: string,
  handle: MirrorOperationJournalHandle,
  journal: MirrorOperationJournal
): void {
  const manifest = readJournalManifest(projectRoot, journalPath);
  const mirrorsValue = manifest.mirrors ?? {};
  if (!isPlainRecord(mirrorsValue)) {
    throw mirrorRecoveryBlocked(journalPath, 'mirror ownership has an unrecognized format');
  }

  const currentEntries = parseJournalEntries(projectRoot, journal.moduleId, mirrorsValue[journal.moduleId] ?? []);
  if (!currentEntries) throw mirrorRecoveryBlocked(journalPath, 'module mirror ownership has an unrecognized format');
  const priorOwnershipMatches = mirrorEntriesEqual(currentEntries, journal.priorEntries);
  const committedOwnershipMatches = journal.attemptedEntries !== undefined &&
    mirrorEntriesEqual(currentEntries, journal.attemptedEntries);

  const mirrorTargets = new Set(
    journal.targets.filter((target) => target.kind === 'mirror-target').map((target) => target.targetPath)
  );
  for (const [otherModuleId, otherEntries] of Object.entries(mirrorsValue)) {
    if (otherModuleId === journal.moduleId) continue;
    if (!Array.isArray(otherEntries)) {
      throw mirrorRecoveryBlocked(journalPath, 'another module ownership record cannot be verified');
    }
    for (const entry of otherEntries) {
      if (isPlainRecord(entry) && typeof entry.targetPath === 'string' && mirrorTargets.has(entry.targetPath)) {
        throw mirrorRecoveryBlocked(journalPath, `another module (${otherModuleId}) claims a mirror target`, entry.targetPath);
      }
    }
  }

  if (!priorOwnershipMatches && !committedOwnershipMatches) {
    throw mirrorRecoveryBlocked(journalPath, 'module mirror ownership changed after the operation');
  }

  const inspected: Array<{
    target: MirrorOperationJournalTarget;
    absPath: string;
    before: FileSnapshot;
    current: FileSnapshot;
    expectedMatch?: JournalExpectedState;
  }> = [];
  for (const target of journal.targets) {
    const targetAbs = journalSnapshotTargetPath(projectRoot, journal.moduleId, target);
    if (!targetAbs) {
      throw mirrorRecoveryBlocked(journalPath, 'the journal contains a target outside its module mirror path', target.targetPath);
    }
    try {
      assertSafeParentDirectories(projectRoot, targetAbs);
      const before = parseJournalSnapshot(target.before);
      if (!before) throw new Error('invalid snapshot');
      const current = snapshotPath(targetAbs);
      const expectedMatch = target.expectedAfter.find((expected) =>
        journalExpectedMatchesSnapshot(projectRoot, targetAbs, current, expected)
      );
      if (!snapshotsEqual(current, before) && !expectedMatch) {
        throw mirrorRecoveryBlocked(journalPath, 'a target differs from both journaled states', target.targetPath);
      }
      if (committedOwnershipMatches && !expectedMatch) {
        throw mirrorRecoveryBlocked(journalPath, 'committed ownership does not match the current target', target.targetPath);
      }
      inspected.push({ target, absPath: targetAbs, before, current, expectedMatch });
    } catch (error) {
      if (error instanceof Error && error.message.startsWith('Mirror recovery is blocked at ')) throw error;
      throw mirrorRecoveryBlocked(journalPath, 'a target path could not be safely inspected', target.targetPath);
    }
  }

  if (committedOwnershipMatches && inspected.every((item) => item.expectedMatch !== undefined)) {
    removeMirrorOperationJournal(projectRoot, handle);
    return;
  }

  if (!priorOwnershipMatches) {
    throw mirrorRecoveryBlocked(journalPath, 'committed ownership could not be reconciled with target state');
  }

  for (const item of [...inspected].reverse()) {
    if (snapshotsEqual(item.current, item.before)) continue;
    let expected: JournalExpectedState | undefined;
    try {
      const current = snapshotPath(item.absPath);
      expected = item.target.expectedAfter.find((candidate) =>
        journalExpectedMatchesSnapshot(projectRoot, item.absPath, current, candidate)
      );
    } catch {
      throw new Error(
        `Mirror recovery stopped while inspecting ${item.target.targetPath}; the journal remains at ${journalPath}. Preserve the target and retry after checking the recovery directory.`
      );
    }
    if (!expected) {
      throw mirrorRecoveryBlocked(journalPath, 'a target changed while recovery was running', item.target.targetPath);
    }
    try {
      restorePathSnapshot(item.absPath, item.before, journalExpectedPathState(projectRoot, expected));
    } catch {
      throw new Error(
        `Mirror recovery stopped while restoring ${item.target.targetPath}; the journal remains at ${journalPath}. Preserve the target and retry after checking the recovery directory.`
      );
    }
  }
  pruneEmptyDirsBottomUp(
    projectRoot,
    new Set(inspected.map((item) => path.dirname(item.absPath)))
  );
  removeMirrorOperationJournal(projectRoot, handle);
}

/** Recover incomplete mirror transactions before a later mirror operation mutates targets. */
export function recoverMirrorOperations(
  projectRoot: string,
  moduleIds?: readonly string[]
): void {
  const recoveryDir = ensureMirrorRecoveryDirectory(projectRoot, false);
  if (!recoveryDir) return;
  const selectedModules = moduleIds === undefined ? undefined : new Set(moduleIds);
  let names: string[];
  try {
    names = fs.readdirSync(recoveryDir)
      .filter((name) => name.startsWith('operation-') && name.endsWith('.json'))
      .sort();
  } catch {
    throw new Error(
      'Mirror recovery cannot list .augment/mirror-recovery. Preserve targets, inspect that directory, and retry after access is restored.'
    );
  }

  for (const name of names) {
    const absPath = path.join(recoveryDir, name);
    const relativeJournal = relativeForward(projectRoot, absPath);
    let content: string;
    let parsed: MirrorOperationJournal | undefined;
    try {
      const stat = lstatIfPresent(absPath);
      if (!stat || !stat.isFile() || stat.isSymbolicLink()) throw new Error('unsafe journal');
      content = fs.readFileSync(absPath, 'utf-8');
      parsed = parseMirrorOperationJournal(projectRoot, JSON.parse(content) as unknown);
      if (!parsed) throw new Error('invalid journal');
    } catch {
      throw mirrorRecoveryBlocked(relativeJournal, 'the operation journal is unreadable or invalid');
    }
    if (selectedModules && !selectedModules.has(parsed.moduleId)) continue;
    recoverOneMirrorOperation(projectRoot, relativeJournal, { absPath, content }, parsed);
  }
}

function stagingPath(targetAbs: string): string {
  return path.join(
    path.dirname(targetAbs),
    `.${path.basename(targetAbs)}.augx-${process.pid}-${randomBytes(6).toString('hex')}.tmp`
  );
}

function removeIfPresent(absPath: string): void {
  if (lstatIfPresent(absPath)) fs.unlinkSync(absPath);
}

function assertSafeParentDirectories(projectRoot: string, targetAbs: string): void {
  let current = path.dirname(path.resolve(targetAbs));
  const root = path.resolve(projectRoot);
  while (current !== root && current.startsWith(`${root}${path.sep}`)) {
    const stat = lstatIfPresent(current);
    if (stat && (!stat.isDirectory() || stat.isSymbolicLink())) {
      throw new Error(`Refusing to write through a non-directory or symbolic-link parent: ${current}`);
    }
    current = path.dirname(current);
  }
}

/** Deterministic ordering for `mirrors[<id>]` entries. */
function compareMirrorEntries(a: MirrorEntry, b: MirrorEntry): number {
  if (a.tool !== b.tool) return a.tool < b.tool ? -1 : 1;
  if (a.targetPath !== b.targetPath) return a.targetPath < b.targetPath ? -1 : 1;
  return 0;
}

interface GeneratedWriteOptions {
  projectRoot: string;
  /**
   * When true, overwrite managed drift only when the existing target is
   * already generated by augx. When false, back up and replace any existing
   * target that would otherwise be overwritten.
   */
  safeOverwrite: boolean;
  /** Digest of the last Augx-owned copy, when the mirror record has one. */
  expectedDigest?: string;
}

interface GeneratedWriteResult {
  status: 'noop' | 'written';
  backupPath?: string;
}

interface PlannedGeneratedFile extends GeneratedWriteOptions {
  targetAbs: string;
  content: string;
  before: FileSnapshot;
  needsWrite: boolean;
  backupPath?: string;
}

function planGeneratedFile(
  targetAbs: string,
  content: string,
  options: GeneratedWriteOptions
): PlannedGeneratedFile {
  assertContainedPath(options.projectRoot, targetAbs, 'mirror target');
  assertSafeParentDirectories(options.projectRoot, targetAbs);
  const lf = content.replace(/\r\n?/g, '\n');
  const newSourceHash = extractEmbeddedHash(lf);
  if (!newSourceHash) {
    throw new Error('Internal error: generated mirror content is missing a source-hash banner.');
  }
  const before = snapshotPath(targetAbs);
  if (before.kind !== 'missing' && options.expectedDigest !== undefined && options.safeOverwrite) {
    const actualDigest = before.kind === 'file' ? digestBytes(before.data!) : undefined;
    if (actualDigest !== options.expectedDigest) {
      throw new Error(
        `Refusing to overwrite hand-edited mirror target ${relativeForward(options.projectRoot, targetAbs)}. ` +
          'Re-run with --force to preserve a backup before replacement.'
      );
    }
  }
  if (before.kind === 'symlink' && options.safeOverwrite) {
    throw new Error(
      `Refusing to overwrite ${relativeForward(options.projectRoot, targetAbs)}: ` +
        'existing target is a symbolic link. Re-run with --force to overwrite.'
    );
  }
  let needsWrite = before.kind !== 'missing';
  let backupPath: string | undefined;
  if (before.kind === 'file') {
    const existing = before.data!.toString('utf-8').replace(/\r\n?/g, '\n');
    const drift = assessDrift(existing, lf, newSourceHash);
    if (drift.status === 'equivalent') {
      needsWrite = false;
    } else if (drift.status === 'drift' && options.safeOverwrite) {
      throw new Error(
        `[drift] ${relativeForward(options.projectRoot, targetAbs)}: ` +
          `${drift.reason ?? 'hand-edited file detected'}. Re-run with --force to overwrite.`
      );
    }
  }
  if (before.kind === 'missing') needsWrite = true;
  if (needsWrite && before.kind !== 'missing' && !options.safeOverwrite) {
    backupPath = availableGeneratedBackupPath(options.projectRoot, targetAbs);
    assertContainedPath(options.projectRoot, backupPath, 'mirror backup');
    assertSafeParentDirectories(options.projectRoot, backupPath);
  }
  return { ...options, targetAbs, content: lf, before, needsWrite, backupPath };
}

function availableGeneratedBackupPath(projectRoot: string, targetAbs: string): string {
  const base = generatedBackupPath(projectRoot, targetAbs);
  let index = 0;
  let candidate = base;
  while (lstatIfPresent(candidate)) {
    index += 1;
    candidate = `${base}.${index}`;
  }
  return candidate;
}

function applyGeneratedFile(plan: PlannedGeneratedFile): GeneratedWriteResult {
  if (!plan.needsWrite) return { status: 'noop' };
  assertSafeParentDirectories(plan.projectRoot, plan.targetAbs);
  if (plan.backupPath) assertSafeParentDirectories(plan.projectRoot, plan.backupPath);
  fs.mkdirSync(path.dirname(plan.targetAbs), { recursive: true });
  if (plan.backupPath) {
    fs.mkdirSync(path.dirname(plan.backupPath), { recursive: true });
    copyPathForBackup(plan.targetAbs, plan.backupPath);
  }

  const stageAbs = stagingPath(plan.targetAbs);
  try {
    fs.writeFileSync(stageAbs, plan.content, { encoding: 'utf-8' });
    if (lstatIfPresent(plan.targetAbs)) fs.unlinkSync(plan.targetAbs);
    fs.renameSync(stageAbs, plan.targetAbs);
  } catch (error) {
    removeIfPresent(stageAbs);
    try {
      restorePathSnapshot(plan.targetAbs, plan.before);
    } catch {
      // The enclosing multi-target transaction reports paths it could not restore.
    }
    throw error;
  }
  return { status: 'written', backupPath: plan.backupPath };
}

function copyPathForBackup(sourceAbs: string, backupAbs: string): void {
  const stat = lstatIfPresent(sourceAbs);
  if (!stat) throw new Error(`Cannot back up missing mirror target: ${sourceAbs}`);
  if (lstatIfPresent(backupAbs)) {
    throw new Error(`Refusing to replace existing mirror backup: ${backupAbs}`);
  }
  const stageAbs = stagingPath(backupAbs);
  try {
    if (stat.isSymbolicLink()) {
      const destination = fs.readlinkSync(sourceAbs);
      const resolved = path.isAbsolute(destination)
        ? destination
        : path.resolve(path.dirname(sourceAbs), destination);
      fs.symlinkSync(resolved, stageAbs, 'file');
    } else if (stat.isFile()) {
      fs.copyFileSync(sourceAbs, stageAbs, fs.constants.COPYFILE_EXCL);
    } else {
      throw new Error(`Cannot back up non-file mirror target: ${sourceAbs}`);
    }
    fs.renameSync(stageAbs, backupAbs);
  } catch (error) {
    removeIfPresent(stageAbs);
    throw error;
  }
}

interface ClaudeIncludeStubPlan {
  targetAbs: string;
  after: Buffer;
  changed: boolean;
  before: FileSnapshot;
}

function planClaudeIncludeStub(projectRoot: string, moduleId: string): ClaudeIncludeStubPlan {
  const targetAbs = path.join(projectRoot, 'CLAUDE.md');
  assertContainedPath(projectRoot, targetAbs, 'Claude include stub');
  assertSafeParentDirectories(projectRoot, targetAbs);
  const before = snapshotPath(targetAbs);
  if (before.kind === 'symlink') {
    throw new Error('Refusing to update CLAUDE.md because it is a symbolic link.');
  }
  const existing = before.kind === 'file'
    ? before.data!.toString('utf-8').replace(/\r\n?/g, '\n')
    : '';
  const segment = moduleId.replace(/\//g, '-');
  const stub = `<!-- augx-include: .claude/rules/${segment}/ -->`;
  if (existing.includes(stub)) {
    return { targetAbs, after: Buffer.from(existing, 'utf-8'), changed: false, before };
  }
  const next = existing.length === 0
    ? `${stub}\n`
    : `${existing.endsWith('\n') ? existing : `${existing}\n`}${stub}\n`;
  return { targetAbs, after: Buffer.from(next, 'utf-8'), changed: true, before };
}

interface ClaudeIncludeStubsRemovalPlan extends ClaudeIncludeStubPlan {
  removedModuleIds: string[];
}

function planClaudeIncludeStubsRemoval(
  projectRoot: string,
  moduleIds: readonly string[]
): ClaudeIncludeStubsRemovalPlan {
  const targetAbs = path.join(projectRoot, 'CLAUDE.md');
  assertContainedPath(projectRoot, targetAbs, 'Claude include stub');
  assertSafeParentDirectories(projectRoot, targetAbs);
  const before = snapshotPath(targetAbs);
  if (before.kind === 'symlink') {
    throw new Error('Refusing to update CLAUDE.md because it is a symbolic link.');
  }

  const raw = before.kind === 'file' ? before.data!.toString('utf-8') : '';
  let after = raw.replace(/\r\n?/g, '\n');
  const removedModuleIds: string[] = [];
  for (const moduleId of moduleIds) {
    const segment = moduleId.replace(/\//g, '-');
    const stub = `<!-- augx-include: .claude/rules/${segment}/ -->`;
    if (!after.includes(stub)) continue;
    removedModuleIds.push(moduleId);
    const escapedStub = stub.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    after = after.replace(new RegExp(`${escapedStub}\\n?`, 'g'), '');
  }
  if (removedModuleIds.length > 0) after = after.replace(/\n{3,}/g, '\n\n');

  return {
    targetAbs,
    before,
    after: Buffer.from(after, 'utf-8'),
    changed: removedModuleIds.length > 0,
    removedModuleIds,
  };
}

function applyClaudeIncludeStub(plan: ClaudeIncludeStubPlan): void {
  fs.mkdirSync(path.dirname(plan.targetAbs), { recursive: true });
  const stageAbs = stagingPath(plan.targetAbs);
  try {
    fs.writeFileSync(stageAbs, plan.after, { encoding: 'utf-8' });
    if (lstatIfPresent(plan.targetAbs)) fs.unlinkSync(plan.targetAbs);
    fs.renameSync(stageAbs, plan.targetAbs);
  } catch (error) {
    removeIfPresent(stageAbs);
    throw error;
  }
}

/**
 * Maintain a CLAUDE.md include stub for a mirrored module. Unlink uses the
 * multi-module transaction below so stub removal shares its rollback
 * boundary with target and manifest changes.
 */
export function ensureClaudeIncludeStub(
  projectRoot: string,
  moduleId: string,
  mode: 'add' | 'remove'
): void {
  if (mode === 'add') {
    const plan = planClaudeIncludeStub(projectRoot, moduleId);
    if (plan.changed) applyClaudeIncludeStub(plan);
    return;
  }
  const claudePath = path.join(projectRoot, 'CLAUDE.md');
  const segment = moduleId.replace(/\//g, '-');
  const stub = `<!-- augx-include: .claude/rules/${segment}/ -->`;
  let existing = '';
  if (fs.existsSync(claudePath)) {
    existing = fs.readFileSync(claudePath, 'utf-8').replace(/\r\n?/g, '\n');
  }
  const hasStub = existing.includes(stub);
  if (!hasStub) return;
  const stripped = existing
    .replace(new RegExp(stub.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\n?', 'g'), '')
    .replace(/\n{3,}/g, '\n\n');
  fs.writeFileSync(claudePath, stripped, { encoding: 'utf-8' });
}

/** Outcome of cleaning up one previously-tracked mirror target. */
export interface UnlinkTargetOutcome {
  tool: MirrorTool;
  targetPath: string;
  status: 'removed' | 'kept-hand-edited' | 'absent';
}

/** Aggregate outcome of `unlinkModuleMirrors`. */
export interface UnlinkModuleResult {
  outcomes: UnlinkTargetOutcome[];
  claudeStubRemoved: boolean;
}

export interface UnlinkModulePlan {
  moduleId: string;
  entries: readonly MirrorEntry[];
}

interface PlannedUnlinkTarget {
  moduleId: string;
  entry: MirrorEntry;
  absSource: string;
  absTarget: string;
  state: RemovalPlan;
  before?: FileSnapshot;
}

/**
 * Preflight and remove mirrors for one or more modules as one filesystem
 * transaction. `commit` persists ownership and linked-module metadata only
 * after removable targets and Claude stubs have been handled.
 */
export function unlinkModulesMirrors(
  projectRoot: string,
  modules: readonly UnlinkModulePlan[],
  commit: (results: ReadonlyMap<string, UnlinkModuleResult>) => void = () => undefined
): Map<string, UnlinkModuleResult> {
  const moduleIds = modules.map((module) => module.moduleId);
  const results = new Map<string, UnlinkModuleResult>();
  const plannedTargets: PlannedUnlinkTarget[] = [];
  const targetOwners = new Map<string, string>();
  const claudeModuleIds: string[] = [];
  const snapshots = new Map<string, FileSnapshot>();
  const expected = new Map<string, ExpectedPathState>();
  const dirsToPrune = new Set<string>();

  if (new Set(moduleIds).size !== moduleIds.length) {
    throw new Error('Cannot unlink the same module more than once in one operation.');
  }
  recoverMirrorOperations(projectRoot, moduleIds);
  for (const moduleId of moduleIds) {
    results.set(moduleId, { outcomes: [], claudeStubRemoved: false });
  }

  let stubPlan: ClaudeIncludeStubsRemovalPlan | undefined;
  try {
    for (const { moduleId, entries } of modules) {
      for (const entry of entries) {
        if (entry.tool === 'claude-code' && !claudeModuleIds.includes(moduleId)) {
          claudeModuleIds.push(moduleId);
        }

        const absTarget = path.resolve(projectRoot, ...entry.targetPath.split('/'));
        const absSource = path.resolve(projectRoot, ...entry.sourcePath.split('/'));
        assertContainedPath(projectRoot, absTarget, 'mirror target');
        assertSafeParentDirectories(projectRoot, absTarget);

        const previousOwner = targetOwners.get(absTarget);
        if (previousOwner) {
          throw new Error(
            `Mirror target ${entry.targetPath} is tracked by both ${previousOwner} and ${moduleId}.`
          );
        }
        targetOwners.set(absTarget, moduleId);

        const state = planTrackedRemoval(absSource, absTarget, entry, projectRoot);
        const before = state === 'remove' ? snapshotPath(absTarget) : undefined;
        plannedTargets.push({ moduleId, entry, absSource, absTarget, state, before });
      }
    }

    if (claudeModuleIds.length > 0) {
      stubPlan = planClaudeIncludeStubsRemoval(projectRoot, claudeModuleIds);
      if (stubPlan.changed) snapshots.set(stubPlan.targetAbs, stubPlan.before);
    }
    for (const plan of plannedTargets) {
      if (plan.state === 'remove' && plan.before) snapshots.set(plan.absTarget, plan.before);
      if (plan.state === 'absent') snapshots.set(plan.absTarget, { kind: 'missing' });
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Could not preflight unlink for ${moduleIds.join(', ')}; no targets or manifests were changed. ${detail}`
    );
  }

  for (const plan of plannedTargets) {
    if (plan.state === 'hand-edited') {
      results.get(plan.moduleId)!.outcomes.push({
        tool: plan.entry.tool,
        targetPath: plan.entry.targetPath,
        status: 'kept-hand-edited',
      });
      continue;
    }
    if (plan.state === 'absent') {
      results.get(plan.moduleId)!.outcomes.push({
        tool: plan.entry.tool,
        targetPath: plan.entry.targetPath,
        status: 'absent',
      });
      dirsToPrune.add(path.dirname(plan.absTarget));
    }
  }

  let commitStarted = false;
  try {
    for (const plan of plannedTargets) {
      if (plan.state !== 'remove') continue;
      assertSafeParentDirectories(projectRoot, plan.absTarget);
      assertSnapshotUnchanged(plan.absTarget, plan.before!);
      const removed = removeTrackedTarget(
        plan.absSource,
        plan.absTarget,
        plan.entry.mode,
        plan.entry.sourceDigest
      );
      if (!removed) {
        throw new Error(`Mirror target changed during unlink: ${plan.entry.targetPath}`);
      }
      expected.set(plan.absTarget, { kind: 'missing' });
      dirsToPrune.add(path.dirname(plan.absTarget));
      results.get(plan.moduleId)!.outcomes.push({
        tool: plan.entry.tool,
        targetPath: plan.entry.targetPath,
        status: 'removed',
      });
    }

    if (stubPlan?.changed) {
      assertSafeParentDirectories(projectRoot, stubPlan.targetAbs);
      assertSnapshotUnchanged(stubPlan.targetAbs, stubPlan.before);
      applyClaudeIncludeStub(stubPlan);
      expected.set(stubPlan.targetAbs, { kind: 'file', digest: digestBytes(stubPlan.after) });
      for (const moduleId of stubPlan.removedModuleIds) {
        results.get(moduleId)!.claudeStubRemoved = true;
      }
    }

    for (const plan of plannedTargets) {
      if (plan.state === 'absent') assertSnapshotUnchanged(plan.absTarget, { kind: 'missing' });
    }

    commitStarted = true;
    commit(results);
    pruneEmptyDirsBottomUp(projectRoot, dirsToPrune);
    return results;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    const rollbackFailures: Array<{ absPath: string; before: FileSnapshot; reason: string }> = [];
    for (const [absPath, before] of [...snapshots.entries()].reverse()) {
      try {
        restorePathSnapshot(absPath, before, expected.get(absPath));
      } catch (rollbackError) {
        rollbackFailures.push({
          absPath,
          before,
          reason: rollbackError instanceof Error ? rollbackError.message : String(rollbackError),
        });
      }
    }

    if (rollbackFailures.length > 0) {
      const affected = rollbackFailures
        .map((failure) => relativeForward(projectRoot, failure.absPath))
        .join(', ');
      let recoveryPath: string;
      try {
        recoveryPath = persistMirrorRecoveryRecord(
          projectRoot,
          moduleIds.join(','),
          detail,
          rollbackFailures,
          expected
        );
      } catch (recoveryError) {
        const recoveryDetail = recoveryError instanceof Error ? recoveryError.message : String(recoveryError);
        throw new Error(
          `Unlink failed for ${moduleIds.join(', ')}: ${detail}. Filesystem rollback was incomplete for ${affected}; ` +
            `a recovery record could not be saved (${recoveryDetail}). Preserve those targets and restore them from their recorded sources before retrying.`
        );
      }
      throw new Error(
        `Unlink failed for ${moduleIds.join(', ')}: ${detail}. Filesystem rollback was incomplete for ${affected}; ` +
          `a recovery record was saved at ${relativeForward(projectRoot, recoveryPath)}. Follow its recovery instructions before retrying.`
      );
    }

    if (commitStarted) throw error;
    throw new Error(
      `Mirror cleanup failed for ${moduleIds.join(', ')}: ${detail}. Linked-module config and mirror ownership were not changed; earlier target changes were restored.`
    );
  }
}

/** Clean up one module's tracked mirror targets with filesystem rollback. */
export function unlinkModuleMirrors(
  projectRoot: string,
  moduleId: string,
  entries: readonly MirrorEntry[]
): UnlinkModuleResult {
  return unlinkModulesMirrors(projectRoot, [{ moduleId, entries }]).get(moduleId)!;
}

/**
 * Best-effort cleanup of empty per-tool subdirectories left behind by a
 * successful unlink. Walks each path upward until reaching the project
 * root or encountering a non-empty directory.
 */
function pruneEmptyDirsBottomUp(projectRoot: string, dirs: Set<string>): void {
  const rootResolved = path.resolve(projectRoot);
  for (const start of dirs) {
    let current = path.resolve(start);
    while (
      current.startsWith(rootResolved) &&
      current !== rootResolved &&
      fs.existsSync(current)
    ) {
      let contents: string[];
      try {
        contents = fs.readdirSync(current);
      } catch {
        break;
      }
      if (contents.length !== 0) {
        break;
      }
      try {
        fs.rmdirSync(current);
      } catch {
        break;
      }
      current = path.dirname(current);
    }
  }
}
