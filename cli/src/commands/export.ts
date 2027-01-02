/**
 * `augx export` command.
 *
 * Aggregates linked Augx modules into the native single-file rule format
 * of each target tool (Claude Code, Cursor, Windsurf, Copilot). Wires the
 * pure pieces (`adapters/`, `lib/source-hash`, `lib/export-runner`) to the
 * filesystem and emits the exit codes defined in
 * openspec/specs/cross-platform/export-command.md.
 */

import * as fs from 'fs';
import * as path from 'path';
import chalk from 'chalk';
import {
  ADAPTERS,
  resolveTargets,
  allAdapters,
} from '../adapters';
import type { ToolAdapter } from '../adapters/types';
import { resolveLinkedModules } from '../lib/module-resolver';
import { resolveExtensionsProjectRoot } from '../utils/extensions-config';
import {
  AtomicFileTransactionError,
  readAtomicFileSnapshotSync,
  writeFileAtomicallySync,
  writeFilesAtomicallySync,
} from '../utils/atomic-file';
import type { AtomicFileSnapshot } from '../utils/atomic-file';
import { assertPathWithinProject } from '../utils/path-safety';
import {
  hasBeadsMcpServer,
  loadBeadsMcpSnippet,
} from '../lib/mcp-detection';
import {
  EXIT,
  WriteOutcome,
  aggregate,
  assessDrift,
  buildExportMeta,
} from '../lib/export-runner';
import {
  DEFAULT_EXPORT_IGNORE,
  validateExportIgnore,
  validateExportTargets,
} from '../types/coordination-export';
import type { ExportBlock } from '../types/coordination-export';
import {
  assessManagedBlock,
  attachGeneratedContentDigest,
  hasValidGeneratedContentDigest,
} from '../lib/generated-content-safety';
import { assessClaudeExport, decodeClaudeFile } from '../lib/claude-file';

const COORDINATION_PATH = path.join('.augment', 'coordination.json');
const COORDINATION_DISPLAY_PATH = '.augment/coordination.json';

export interface ExportOptions {
  target?: string;
  output?: string;
  dryRun?: boolean;
  force?: boolean;
  verbose?: boolean;
  projectRoot?: string;
  previewContent?: boolean;
}

/**
 * Determine the augx CLI version from the package.json shipped with the
 * binary. The path mirrors the resolution used in `cli/src/cli.ts`.
 */
export function readAugxVersion(
  pkgPath = path.join(__dirname, '..', '..', '..', 'package.json')
): string {
  const raw = fs.readFileSync(pkgPath, 'utf-8').replace(/^\uFEFF/, '');
  return JSON.parse(raw).version as string;
}

/**
 * Load the optional `export` block from `.augment/coordination.json`.
 * Missing file or missing block both produce `undefined`.
 */
function readExportBlock(projectRoot: string): ExportBlock | undefined {
  const fp = path.join(projectRoot, COORDINATION_PATH);
  try {
    fs.lstatSync(fp);
  } catch (err) {
    if (
      err !== null &&
      typeof err === 'object' &&
      'code' in err &&
      (err as NodeJS.ErrnoException).code === 'ENOENT'
    ) {
      return undefined;
    }
    throw new Error(
      `Could not access ${COORDINATION_DISPLAY_PATH}. Check file permissions and rerun export.`
    );
  }

  let raw: string;
  try {
    raw = fs.readFileSync(fp, 'utf-8').replace(/^\uFEFF/, '');
  } catch {
    throw new Error(
      `Could not read ${COORDINATION_DISPLAY_PATH}. Check file permissions and rerun export.`
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(
      `${COORDINATION_DISPLAY_PATH} is not valid JSON. Fix its syntax and rerun export.`
    );
  }

  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(
      `${COORDINATION_DISPLAY_PATH} must contain a JSON object. Fix its structure and rerun export.`
    );
  }

  if (!Object.prototype.hasOwnProperty.call(parsed, 'export')) {
    return undefined;
  }

  const block = (parsed as { export?: unknown }).export;
  if (block === null || typeof block !== 'object' || Array.isArray(block)) {
    throw new Error(
      `${COORDINATION_DISPLAY_PATH} "export" must be a JSON object. Fix its structure and rerun export.`
    );
  }

  return block as ExportBlock;
}

/**
 * Resolve adapters from `--target` or fall back to `export.targets`.
 * Returns `null` when no valid target list can be determined; caller maps
 * that to a usage error.
 */
function pickAdapters(
  opts: ExportOptions,
  block: ExportBlock | undefined
): ToolAdapter[] | null {
  if (opts.target) {
    return resolveTargets(opts.target);
  }
  const tools = validateExportTargets(block?.targets);
  if (tools && tools.length > 0) {
    return tools.map((tool) => ADAPTERS[tool]);
  }
  return null;
}

/**
 * Provide the timestamp factory. Honors `AUGX_FAKE_NOW` for deterministic
 * tests; otherwise returns the live UTC ISO-8601 timestamp.
 */
function timestampFactory(): () => string {
  const fake = process.env.AUGX_FAKE_NOW;
  if (fake) {
    return () => fake;
  }
  return () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Read the current contents of a target file, or `null` if absent.
 * Normalizes CRLF to LF so byte-comparison against generated content is
 * stable across host operating systems.
 */
function readExistingTarget(targetPath: string, preserveLineEndings = false): string | null {
  const snapshot = readAtomicFileSnapshotSync(targetPath);
  return readContentsFromSnapshot(snapshot, preserveLineEndings);
}

/**
 * Write `content` to `targetPath` using LF line endings, creating any
 * intermediate directories. Returns the number of bytes written.
 */
function writeFileLF(targetPath: string, content: string, preserveLineEndings = false): number {
  const dir = path.dirname(targetPath);
  fs.mkdirSync(dir, { recursive: true });
  const output = normalizeLineEndings(content, preserveLineEndings);
  writeFileAtomicallySync(targetPath, output);
  return Buffer.byteLength(output, 'utf-8');
}

function readContentsFromSnapshot(
  snapshot: AtomicFileSnapshot,
  preserveLineEndings: boolean
): string | null {
  if (!snapshot.exists) {
    return null;
  }
  const content = (snapshot.bytes ?? Buffer.alloc(0)).toString('utf-8');
  return preserveLineEndings ? content : content.replace(/\r\n?/g, '\n');
}

function normalizeLineEndings(content: string, preserveLineEndings: boolean): string {
  return preserveLineEndings ? content : content.replace(/\r\n?/g, '\n');
}

/**
 * Format the dry-run line per the spec ("Per dry-run behavior" section).
 */
function dryRunLine(
  tool: string,
  destPath: string,
  bytes: number,
  moduleCount: number
): string {
  const formattedBytes = bytes.toLocaleString('en-US').replace(/,/g, '_');
  return `[dry-run] ${tool.padEnd(11)} -> ${destPath} (${formattedBytes} bytes, ${moduleCount} modules)`;
}

function safePreviewContent(content: string): string {
  return Array.from(content, (character) => {
    const codePoint = character.codePointAt(0) ?? 0;
    const isControl = (codePoint >= 0x00 && codePoint <= 0x08) ||
      codePoint === 0x0b || codePoint === 0x0c ||
      (codePoint >= 0x0e && codePoint <= 0x1f) || codePoint === 0x7f;
    const isBidiControl = (codePoint >= 0x202a && codePoint <= 0x202e) ||
      (codePoint >= 0x2066 && codePoint <= 0x2069);
    return isControl || isBidiControl
      ? `\\u${codePoint.toString(16).padStart(4, '0')}`
      : character;
  }).join('');
}

/**
 * Resolve the destination path for a target. Honors `--output` only when
 * exactly one adapter is selected (per the spec). Returns `null` when
 * `--output` is supplied with multiple targets, signaling a usage error.
 */
function resolveOutputPath(
  adapter: ToolAdapter,
  projectRoot: string,
  output: string | undefined,
  singleTarget: boolean
): string | null {
  if (output) {
    if (!singleTarget) {
      return null;
    }
    return path.isAbsolute(output) ? output : path.join(projectRoot, output);
  }
  return adapter.exportPaths(projectRoot).single;
}

interface ExportTargetPlan {
  adapter: ToolAdapter;
  targetPath: string;
  content: string;
  writeNeeded: boolean;
  preflightSnapshot?: AtomicFileSnapshot;
}

/**
 * Main entry point for `augx export`.
 *
 * Exit code is returned via `process.exit(code)`. Caller may also rely on
 * the resolved Promise for testability; the promise resolves to the same
 * numeric exit code.
 */
export async function exportCommand(options: ExportOptions): Promise<number> {
  const projectRoot = resolveExtensionsProjectRoot(options.projectRoot ?? process.cwd());
  const previewOnly = options.dryRun === true || options.previewContent === true;

  let exportBlock: ExportBlock | undefined;
  let configuredIgnore: string[] | undefined;
  let adapters: ToolAdapter[] | null;
  try {
    exportBlock = readExportBlock(projectRoot);
    configuredIgnore = validateExportIgnore(exportBlock?.ignore);
    adapters = pickAdapters(options, exportBlock);
  } catch (err) {
    console.error(chalk.red(`Usage error: ${(err as Error).message}`));
    return finish(EXIT.USAGE);
  }
  if (!adapters || adapters.length === 0) {
    console.error(
      chalk.red(
        'Usage error: --target is required, or set "export.targets" in .augment/coordination.json.'
      )
    );
    return finish(EXIT.USAGE);
  }

  if (options.output && adapters.length > 1) {
    console.error(
      chalk.red('Usage error: --output may only be combined with a single --target value.')
    );
    return finish(EXIT.USAGE);
  }

  const ignore =
    configuredIgnore && configuredIgnore.length > 0
      ? [...configuredIgnore]
      : [...DEFAULT_EXPORT_IGNORE];

  let modules;
  try {
    modules = resolveLinkedModules(projectRoot, ignore);
  } catch (err) {
    console.error(chalk.red(`Resolution error: ${(err as Error).message}`));
    return finish(EXIT.RESOLUTION);
  }

  const mcpSnippet = hasBeadsMcpServer(projectRoot)
    ? loadBeadsMcpSnippet(projectRoot)
    : undefined;

  const meta = buildExportMeta({
    modules,
    ignorePatterns: ignore,
    augxVersion: readAugxVersion(),
    mcpSnippet,
    now: timestampFactory(),
  });

  // Plan every destination and its generated content before reading targets.
  const plans: ExportTargetPlan[] = [];
  for (const adapter of adapters) {
    const dest = resolveOutputPath(
      adapter,
      projectRoot,
      options.output,
      adapters.length === 1
    );
    if (dest === null) {
      console.error(chalk.red('Usage error: --output requires exactly one --target.'));
      return finish(EXIT.USAGE);
    }

    const rendered = aggregate(adapter, meta, modules);
    plans.push({
      adapter,
      targetPath: dest,
      content: adapter.integrityProtected
        ? attachGeneratedContentDigest(rendered)
        : rendered,
      writeNeeded: false,
    });
  }

  // Preflight all targets before allowing the commit phase to write anything.
  const outcomes: WriteOutcome[] = [];
  let driftRefused = false;
  let preflightIoError = false;

  for (const plan of plans) {
    const { adapter, targetPath: dest, content: fresh } = plan;
    const coordinatedClaudeTarget = adapter.id === 'claude-code' &&
      path.resolve(dest) === path.resolve(projectRoot, 'CLAUDE.md');
    if (adapter.managedBlock || adapter.integrityProtected) {
      try {
        assertPathWithinProject(projectRoot, dest);
      } catch (error) {
        console.error(chalk.red(`[path error] ${(error as Error).message} No output files were written.`));
        preflightIoError = true;
        outcomes.push({
          tool: adapter.id,
          targetPath: dest,
          bytes: 0,
          moduleCount: meta.modules.length,
          status: 'io-failed',
          detail: 'destination path escaped project scope',
        });
        continue;
      }
    }
    let existing: string | null;
    try {
      const snapshot = readAtomicFileSnapshotSync(dest);
      plan.preflightSnapshot = snapshot;
      if (coordinatedClaudeTarget) {
        existing = snapshot.exists
          ? decodeClaudeFile(snapshot.bytes ?? Buffer.alloc(0))
          : null;
      } else {
        existing = readContentsFromSnapshot(snapshot, adapter.managedBlock === true);
      }
    } catch {
      console.error(
        chalk.red(
          `[I/O error] Could not read ${dest}. No output files were written. Check the destination type, encoding, path, and read permissions, then rerun.`
        )
      );
      preflightIoError = true;
      outcomes.push({
        tool: adapter.id,
        targetPath: dest,
        bytes: 0,
        moduleCount: meta.modules.length,
        status: 'io-failed',
        detail: 'read failed',
      });
      continue;
    }

    const drift = coordinatedClaudeTarget
      ? assessClaudeExport(existing, fresh, meta.sourceHash, options.force)
      : adapter.managedBlock
        ? assessManagedBlock(existing, fresh, options.force)
      : adapter.integrityProtected && existing !== null &&
          !hasValidGeneratedContentDigest(existing) && !options.force
        ? {
            status: 'drift' as const,
            newContent: fresh,
            reason: 'existing generated file failed Augx integrity validation',
          }
        : (() => {
            const assessment = assessDrift(existing, fresh, meta.sourceHash);
            return { ...assessment, content: assessment.newContent };
          })();
    const content = 'content' in drift ? drift.content : drift.newContent;
    plan.content = content;

    if (previewOnly) {
      if (drift.status === 'drift' && (!options.force || ('unforceable' in drift && drift.unforceable))) {
        console.error(chalk.yellow(
          `[drift] ${adapter.id} -> ${dest}: ${drift.reason ?? 'hand-edited file detected'}. Review and repair the destination before retrying.`
        ));
        driftRefused = true;
        outcomes.push({
          tool: adapter.id,
          targetPath: dest,
          bytes: existing ? Buffer.byteLength(existing, 'utf-8') : 0,
          moduleCount: meta.modules.length,
          status: 'drift-refused',
          detail: drift.reason,
        });
        continue;
      }
      const finalContent = drift.status === 'equivalent' ? existing! : content;
      const projected = Buffer.byteLength(finalContent, 'utf-8');
      console.log(dryRunLine(adapter.id, dest, projected, meta.modules.length));
      if (options.previewContent) {
        console.log(`----- BEGIN AUGX PREVIEW: ${dest} -----`);
        console.log(safePreviewContent(finalContent));
        console.log(`----- END AUGX PREVIEW: ${dest} -----`);
      }
      outcomes.push({
        tool: adapter.id,
        targetPath: dest,
        bytes: projected,
        moduleCount: meta.modules.length,
        status: 'dry-run',
      });
      continue;
    }

    if (drift.status === 'equivalent') {
      if (options.verbose) {
        console.log(chalk.gray(`[noop] ${adapter.id} -> ${dest} (unchanged)`));
      }
      outcomes.push({
        tool: adapter.id,
        targetPath: dest,
        bytes: Buffer.byteLength(existing!, 'utf-8'),
        moduleCount: meta.modules.length,
        status: 'noop',
      });
      continue;
    }

    if (drift.status === 'drift' && (!options.force || ('unforceable' in drift && drift.unforceable))) {
      const reason = drift.reason ?? 'hand-edited file detected';
      const hasRecoverySteps = /--force|restore|back up|before retrying|was not changed/i.test(reason);
      const recovery = hasRecoverySteps
        ? ''
        : 'unforceable' in drift && drift.unforceable
          ? ' Restore or manually repair the managed ownership markers before retrying.'
          : ' Re-run with --force to overwrite.';
      console.error(
        chalk.yellow(
          `[drift] ${adapter.id} -> ${dest}: ${reason}${recovery}`
        )
      );
      driftRefused = true;
      outcomes.push({
        tool: adapter.id,
        targetPath: dest,
        bytes: existing ? Buffer.byteLength(existing, 'utf-8') : 0,
        moduleCount: meta.modules.length,
        status: 'drift-refused',
        detail: drift.reason,
      });
      continue;
    }

    plan.writeNeeded = true;
  }

  if (previewOnly) {
    return finish(preflightIoError ? EXIT.IO : driftRefused ? EXIT.DRIFT : EXIT.OK);
  }

  if (preflightIoError || driftRefused) {
    printSummary(outcomes);
    if (preflightIoError) {
      console.error(
        chalk.red('[preflight] No outputs were written because at least one target could not be read.')
      );
      return finish(EXIT.IO);
    }
    return finish(EXIT.DRIFT);
  }

  // No destination is promoted until every changed target and its prior state
  // have been staged by the batch writer.
  const writePlans = plans.filter((plan) => plan.writeNeeded);
  if (writePlans.length > 0) {
    try {
      const byteCounts = writeFilesLF(writePlans);
      for (const [index, plan] of writePlans.entries()) {
        if (options.verbose) {
          console.log(
            chalk.green(
              `[write] ${plan.adapter.id} -> ${plan.targetPath} (${byteCounts[index]} bytes)`
            )
          );
        }
        outcomes.push({
          tool: plan.adapter.id,
          targetPath: plan.targetPath,
          bytes: byteCounts[index],
          moduleCount: meta.modules.length,
          status: 'written',
        });
      }
    } catch (error) {
      if (error instanceof AtomicFileTransactionError) {
        const committedPaths = new Set(
          error.report.entries
            .filter((entry) => entry.state === 'new')
            .map((entry) => entry.targetPath)
        );
        for (const plan of writePlans) {
          if (committedPaths.has(plan.targetPath)) {
            outcomes.push({
              tool: plan.adapter.id,
              targetPath: plan.targetPath,
              bytes: Buffer.byteLength(
                normalizeLineEndings(plan.content, plan.adapter.managedBlock === true),
                'utf-8'
              ),
              moduleCount: meta.modules.length,
              status: 'written',
              detail: 'verified as committed during failed transaction',
            });
          }
        }
        const failedPlan = writePlans.find(
          (plan) => plan.targetPath === error.report.failedTargetPath
        ) ?? writePlans[0];
        if (!committedPaths.has(failedPlan.targetPath)) {
          outcomes.push({
            tool: failedPlan.adapter.id,
            targetPath: failedPlan.targetPath,
            bytes: 0,
            moduleCount: meta.modules.length,
            status: 'io-failed',
            detail: `transaction failed during ${error.report.phase}`,
          });
        }
        printTransactionFailureReport(writePlans, error.report);
      } else {
        const failedPlan = writePlans[0];
        outcomes.push({
          tool: failedPlan.adapter.id,
          targetPath: failedPlan.targetPath,
          bytes: 0,
          moduleCount: meta.modules.length,
          status: 'io-failed',
          detail: 'unexpected transaction failure',
        });
        console.error(
          chalk.red(
            `[I/O error] Export transaction failed unexpectedly. Verify these targets before retrying: ${writePlans.map((plan) => plan.targetPath).join(', ')}`
          )
        );
      }
      printSummary(outcomes, true);
      return finish(EXIT.IO);
    }
  }

  printSummary(outcomes);
  return finish(EXIT.OK);
}

function writeFilesLF(plans: ExportTargetPlan[]): number[] {
  const prepared = plans.map((plan) => {
    if (!plan.preflightSnapshot) {
      throw new Error(`No preflight snapshot is available for ${plan.targetPath}.`);
    }
    const contents = normalizeLineEndings(
      plan.content,
      plan.adapter.managedBlock === true
    );
    return {
      targetPath: plan.targetPath,
      contents,
      expectedSnapshot: plan.preflightSnapshot,
    };
  });

  writeFilesAtomicallySync(prepared);
  return prepared.map((entry) => Buffer.byteLength(entry.contents, 'utf-8'));
}

function printTransactionFailureReport(
  plans: ExportTargetPlan[],
  report: AtomicFileTransactionError['report']
): void {
  const entriesByPath = new Map(report.entries.map((entry) => [entry.targetPath, entry]));
  const committed = report.entries
    .filter((entry) => entry.state === 'new')
    .map((entry) => entry.targetPath);
  const restored = report.entries
    .filter((entry) => entry.state === 'old' && entry.operation === 'restored')
    .map((entry) => entry.targetPath);
  const pending = plans
    .filter((plan) => {
      if (plan.targetPath === report.failedTargetPath) {
        return false;
      }
      const entry = entriesByPath.get(plan.targetPath);
      return !entry || entry.operation === 'pending' || entry.operation === 'staged';
    })
    .map((plan) => plan.targetPath);
  const uncertain = report.entries
    .filter((entry) => entry.state === 'changed' || entry.state === 'unknown')
    .map((entry) => entry.targetPath);
  const title = report.errorCode
    ? `[I/O error] Export transaction failed during ${report.phase} (${report.errorCode}).`
    : `[I/O error] Export transaction failed during ${report.phase}.`;
  console.error(chalk.red(title));
  console.error(chalk.yellow('\nExport transaction report:'));
  console.error(chalk.yellow(`  Committed (verified new): ${formatPaths(committed)}`));
  console.error(chalk.yellow(`  Restored (verified old): ${formatPaths(restored)}`));
  console.error(
    chalk.yellow(
      report.phase === 'cleanup'
        ? `  Failed cleanup: ${formatPaths(report.recoveryPaths)}`
        : `  Failed: ${report.failedTargetPath ?? 'target state verification'}`
    )
  );
  console.error(chalk.yellow(`  Pending: ${formatPaths(pending)}`));
  if (uncertain.length > 0) {
    console.error(chalk.yellow(`  Changed or unreadable: ${formatPaths(uncertain)}`));
  }

  const recoveryFiles = new Set(report.recoveryPaths);
  for (const entry of report.entries) {
    if (entry.backupPath && recoveryFiles.has(entry.backupPath)) {
      console.error(chalk.yellow(`  Recovery backup: ${entry.backupPath} -> ${entry.targetPath}`));
    }
    if (entry.stagedPath && recoveryFiles.has(entry.stagedPath)) {
      console.error(chalk.yellow(`  Staged output: ${entry.stagedPath} -> ${entry.targetPath}`));
    }
  }
  const reportedFiles = new Set(
    report.entries.flatMap((entry) => [entry.backupPath, entry.stagedPath].filter(Boolean))
  );
  const unassociatedRecoveryFiles = report.recoveryPaths.filter((file) => !reportedFiles.has(file));
  if (unassociatedRecoveryFiles.length > 0) {
    console.error(chalk.yellow(`  Recovery files: ${formatPaths(unassociatedRecoveryFiles)}`));
  }

  if (committed.length > 0 || uncertain.length > 0 || report.recoveryPaths.length > 0) {
    console.error(
      chalk.yellow(
        '  Recovery: Keep every listed recovery file. Fix the reported filesystem issue, restore a listed backup only when its target still contains this export\'s generated bytes, verify the target, then rerun the same export command. Do not remove a backup before verification.'
      )
    );
  } else {
    console.error(
      chalk.yellow(
        '  Recovery: All readable targets are unchanged or restored. Fix the failed path or permissions, then rerun the same export command.'
      )
    );
  }
}

function formatPaths(paths: string[]): string {
  return paths.length > 0 ? paths.join(', ') : 'none';
}

function printSummary(outcomes: WriteOutcome[], transactionFailed = false): void {
  const written = outcomes.filter((o) => o.status === 'written').length;
  const noop = outcomes.filter((o) => o.status === 'noop').length;
  const drift = outcomes.filter((o) => o.status === 'drift-refused').length;
  const ioFailed = outcomes.filter((o) => o.status === 'io-failed').length;
  if (written + noop + drift + ioFailed === 0) {
    return;
  }
  const ioSummary =
    ioFailed > 0
      ? `, ${ioFailed} I/O failure${ioFailed === 1 ? '' : 's'}`
      : '';
  console.log(
    chalk.gray(
      `\nExport summary: ${written} written, ${noop} unchanged, ${drift} refused${ioSummary}.${transactionFailed ? ' Transaction failed; see the recovery report.' : ''}`
    )
  );
}

function finish(code: number): number {
  process.exitCode = code;
  return code;
}

/** Exported for tests that bypass the CLI entry point. */
export const _exportInternals = {
  pickAdapters,
  readExportBlock,
  readAugxVersion,
  timestampFactory,
  readExistingTarget,
  writeFileLF,
  writeFilesLF,
  dryRunLine,
  resolveOutputPath,
};
