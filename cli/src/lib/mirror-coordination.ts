/**
 * Coordination manifest helpers for `mirrors[<moduleId>]` persistence.
 *
 * Reads `.augment/coordination.json`, updates the per-module mirror
 * tracking list, and writes the file back while preserving every other
 * top-level key (specs, tasks, rules, files, export, ...). The writer
 * sorts object keys at each level and uses LF line endings per
 * `coordination-export-block.md`.
 *
 * See: openspec/specs/cross-platform/coordination-export-block.md
 */

import * as fs from 'fs';
import * as path from 'path';
import type {
  MirrorEntry,
  MirrorsBlock,
} from '../types/coordination-export';
import { updateCoordinationManifestSync } from '../utils/coordination-manifest';

/** Conventional location of the coordination manifest. */
export const COORDINATION_FILE = path.join('.augment', 'coordination.json');

/**
 * Generic manifest shape exposed by the helpers. The mirror code only
 * inspects the `mirrors` block; every other top-level key is round-tripped
 * verbatim so we never clobber other writers (sync, openspec, beads).
 */
export interface MirrorManifest {
  mirrors?: MirrorsBlock;
  [unknownKey: string]: unknown;
}

/**
 * Read the coordination manifest, returning `null` when the file is absent.
 * Unlike `utils/file-tracking.ts`, this helper does not throw on absence,
 * because `augx link --mirror` may run before the manifest is bootstrapped.
 */
export function readMirrorManifest(
  projectRoot: string
): { manifest: MirrorManifest; existed: boolean } {
  const fp = path.join(projectRoot, COORDINATION_FILE);
  if (!fs.existsSync(fp)) {
    return { manifest: {}, existed: false };
  }
  const raw = fs.readFileSync(fp, 'utf-8').replace(/^\uFEFF/, '');
  if (raw.trim().length === 0) {
    return { manifest: {}, existed: true };
  }
  const parsed = JSON.parse(raw) as MirrorManifest;
  return { manifest: parsed, existed: true };
}

/**
 * Recursively reorder object keys alphabetically so the on-disk manifest
 * has a stable diff regardless of insertion order. Arrays are preserved
 * in-place because semantic ordering belongs to their callers.
 */
function sortKeysDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((v) => sortKeysDeep(v)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort()) {
      sorted[key] = sortKeysDeep(record[key]);
    }
    return sorted as unknown as T;
  }
  return value;
}

/**
 * Replace the `mirrors[<moduleId>]` list with `entries`. Removes the key
 * when `entries` is empty, and removes the entire `mirrors` block when no
 * modules remain. Returns the updated manifest for the writer.
 */
export function setMirrorEntries(
  manifest: MirrorManifest,
  moduleId: string,
  entries: readonly MirrorEntry[]
): MirrorManifest {
  const next: MirrorManifest = { ...manifest };
  const mirrors: MirrorsBlock = { ...(next.mirrors ?? {}) };
  if (entries.length === 0) {
    delete mirrors[moduleId];
  } else {
    mirrors[moduleId] = [...entries];
  }
  if (Object.keys(mirrors).length === 0) {
    delete next.mirrors;
  } else {
    next.mirrors = mirrors;
  }
  return next;
}

/**
 * Look up previously-recorded entries for a module and return them keyed
 * by `targetPath`. Used by the mirror runner to honor a recorded `mode`
 * across re-runs (`symlink` once succeeded, `copy` once fell back).
 */
export function recordedEntriesByTarget(
  manifest: MirrorManifest,
  moduleId: string
): Map<string, MirrorEntry> {
  const map = new Map<string, MirrorEntry>();
  const list = manifest.mirrors?.[moduleId] ?? [];
  for (const entry of list) {
    map.set(entry.targetPath, entry);
  }
  return map;
}

/**
 * Convenience: read manifest, apply `entries` to `moduleId`, and write
 * back. Returns the resulting manifest (post-sort) for tests that want to
 * assert on serialized output.
 */
export function persistMirrorEntries(
  projectRoot: string,
  moduleId: string,
  entries: readonly MirrorEntry[]
): MirrorManifest {
  const filePath = path.join(projectRoot, COORDINATION_FILE);
  return updateCoordinationManifestSync(filePath, current => {
    const next = sortKeysDeep(setMirrorEntries(current as MirrorManifest, moduleId, entries));
    for (const key of Object.keys(current)) {
      delete current[key];
    }
    Object.assign(current, next);
    return next;
  }, { createIfMissing: true, initialManifest: {} });
}

/**
 * Persist a mirror set only when the module's recorded entries still match
 * the snapshot used to plan the operation. This prevents a concurrent link
 * from replacing another process's provenance records.
 */
export function persistMirrorEntriesIfCurrent(
  projectRoot: string,
  moduleId: string,
  expectedEntries: readonly MirrorEntry[],
  entries: readonly MirrorEntry[]
): MirrorManifest {
  const filePath = path.join(projectRoot, COORDINATION_FILE);
  return updateCoordinationManifestSync(filePath, current => {
    const manifest = current as MirrorManifest;
    const currentEntries = manifest.mirrors?.[moduleId] ?? [];
    if (!mirrorEntriesEqual(currentEntries, expectedEntries)) {
      throw new Error(
        `Mirror metadata for ${moduleId} changed during materialization; retry the link operation.`
      );
    }
    const next = sortKeysDeep(setMirrorEntries(manifest, moduleId, entries));
    for (const key of Object.keys(current)) delete current[key];
    Object.assign(current, next);
    return next;
  }, { createIfMissing: true, initialManifest: {} });
}

/**
 * Replace several modules' mirror entries in one compare-and-save operation.
 * This lets collection unlink update ownership as one manifest transaction.
 */
export function persistMirrorEntriesBatchIfCurrent(
  projectRoot: string,
  expectedByModule: ReadonlyMap<string, readonly MirrorEntry[]>,
  entriesByModule: ReadonlyMap<string, readonly MirrorEntry[]>
): MirrorManifest {
  if (
    expectedByModule.size !== entriesByModule.size ||
    [...expectedByModule.keys()].some((moduleId) => !entriesByModule.has(moduleId))
  ) {
    throw new Error('Expected and replacement mirror sets must name the same modules.');
  }

  const filePath = path.join(projectRoot, COORDINATION_FILE);
  return updateCoordinationManifestSync(filePath, current => {
    const manifest = current as MirrorManifest;
    for (const [moduleId, expectedEntries] of expectedByModule) {
      const currentEntries = manifest.mirrors?.[moduleId] ?? [];
      if (!mirrorEntriesEqual(currentEntries, expectedEntries)) {
        throw new Error(
          `Mirror metadata for ${moduleId} changed during unlink; retry the operation.`
        );
      }
    }

    let next: MirrorManifest = manifest;
    for (const [moduleId, entries] of entriesByModule) {
      next = setMirrorEntries(next, moduleId, entries);
    }
    next = sortKeysDeep(next);
    for (const key of Object.keys(current)) delete current[key];
    Object.assign(current, next);
    return next;
  }, { createIfMissing: true, initialManifest: {} });
}

/**
 * Restore previous mirror entries only if the current set is still the one
 * written by a failed link operation. Returns `changed` when another writer
 * has since taken ownership of the module's records.
 */
export function restoreMirrorEntriesIfCurrent(
  projectRoot: string,
  moduleId: string,
  expectedCurrent: readonly MirrorEntry[],
  previousEntries: readonly MirrorEntry[]
): 'restored' | 'already-previous' | 'changed' {
  const filePath = path.join(projectRoot, COORDINATION_FILE);
  return updateCoordinationManifestSync(filePath, current => {
    const manifest = current as MirrorManifest;
    const currentEntries = manifest.mirrors?.[moduleId] ?? [];
    if (mirrorEntriesEqual(currentEntries, previousEntries)) return 'already-previous';
    if (!mirrorEntriesEqual(currentEntries, expectedCurrent)) return 'changed';

    const next = sortKeysDeep(setMirrorEntries(manifest, moduleId, previousEntries));
    for (const key of Object.keys(current)) delete current[key];
    Object.assign(current, next);
    return 'restored';
  }, { createIfMissing: true, initialManifest: {} });
}

function mirrorEntriesEqual(a: readonly MirrorEntry[], b: readonly MirrorEntry[]): boolean {
  return JSON.stringify(sortKeysDeep(a)) === JSON.stringify(sortKeysDeep(b));
}
