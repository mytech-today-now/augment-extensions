/**
 * Coordination Manifest Export/Mirror Types
 *
 * Optional top-level keys on `.augment/coordination.json` introduced by the
 * cross-platform capability. Loaders MUST treat missing keys as `undefined`
 * and MUST preserve unknown top-level keys when round-tripping the file.
 *
 * See: openspec/specs/cross-platform/coordination-export-block.md
 */

export type MirrorTool = 'claude-code' | 'cursor' | 'windsurf' | 'copilot';
export type ExportTarget = MirrorTool | 'agents-md' | 'agents-skills' | 'claude-skills';

export type MirrorMode = 'symlink' | 'copy';

export interface ExportBlock {
  targets?: ExportTarget[];
  ignore?: string[];
  mirror?: boolean;
}

export interface MirrorEntry {
  tool: MirrorTool;
  sourcePath: string;
  targetPath: string;
  mode: MirrorMode;
  /**
   * SHA-256 digest of the mirrored content at materialization time.
   * Used to verify copy-mode targets even if the source path later disappears.
   */
  sourceDigest?: string;
}

export type MirrorsBlock = Record<string, MirrorEntry[]>;

export const DEFAULT_EXPORT_IGNORE: readonly string[] = ['**/examples/**'];

export const MIRROR_TOOLS: readonly MirrorTool[] = [
  'claude-code',
  'cursor',
  'windsurf',
  'copilot',
];

export const EXPORT_TARGETS: readonly ExportTarget[] = [
  'claude-code',
  'cursor',
  'windsurf',
  'copilot',
  'agents-md',
  'agents-skills',
  'claude-skills',
];

export function isMirrorTool(value: unknown): value is MirrorTool {
  return typeof value === 'string' && (MIRROR_TOOLS as readonly string[]).includes(value);
}

export function isExportTarget(value: unknown): value is ExportTarget {
  return typeof value === 'string' && (EXPORT_TARGETS as readonly string[]).includes(value);
}

function invalidExportTargets(detail: string): Error {
  return new Error(
    `Invalid export settings in .augment/coordination.json: ${detail}. Correct export.targets and rerun the command.`
  );
}

/**
 * Validate a configured export target list without exposing malformed values.
 * `undefined` means the optional setting is absent; an empty array is valid
 * here because mirror defaults may intentionally select no tools.
 */
export function validateExportTargets(value: unknown): ExportTarget[] | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!Array.isArray(value)) {
    throw invalidExportTargets('export.targets must be an array');
  }

  const targets: ExportTarget[] = [];
  for (const [index, target] of value.entries()) {
    if (!isExportTarget(target)) {
      throw invalidExportTargets(
        `export.targets[${index}] must be one of ${EXPORT_TARGETS.join(', ')}`
      );
    }
    if (targets.includes(target)) {
      throw invalidExportTargets(
        `export.targets contains duplicate target ${target}`
      );
    }
    targets.push(target);
  }

  return targets;
}

function invalidExportIgnore(detail: string): Error {
  return new Error(
    `Invalid export settings in .augment/coordination.json: ${detail}. Correct export.ignore and rerun the command.`
  );
}

/**
 * Validate optional export ignore patterns at the coordination-manifest boundary.
 * A returned array is a copy containing only nonempty strings; undefined means absent.
 */
export function validateExportIgnore(value: unknown): string[] | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!Array.isArray(value)) {
    throw invalidExportIgnore('export.ignore must be an array of nonempty strings');
  }

  const patterns: string[] = [];
  for (const [index, pattern] of value.entries()) {
    if (typeof pattern !== 'string' || pattern.trim().length === 0) {
      throw invalidExportIgnore(`export.ignore[${index}] must be a nonempty string`);
    }
    patterns.push(pattern);
  }

  return patterns;
}

export function isMirrorMode(value: unknown): value is MirrorMode {
  return value === 'symlink' || value === 'copy';
}
