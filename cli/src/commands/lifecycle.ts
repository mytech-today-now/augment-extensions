import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { getInteractivePrompt, type InteractivePrompt } from '../utils/interactive-prompt';
import {
  resolveExtensionsProjectRoot,
  withExtensionsConfigTransaction
} from '../utils/extensions-config';
import {
  inspectCoreRuleFiles,
  installCharacterCountRule,
  installEmDashRule,
  InstallRulesError,
  type CoreRuleFileInspection,
  type InstallRulesResult,
} from '../utils/install-rules';
import { extractCommandHelp } from '../utils/extractCommandHelp';
import { selfRemoveCommand } from './self-remove';
import {
  buildLifecycleSnapshot,
  createAiPromptsArchive,
  createLifecycleBackup,
  createLifecycleSnapshotFromArtifact,
  exportLifecycleReport,
  getLatestLifecycleBackup,
  inspectAiPromptsArchiveRestore,
  LifecycleArchiveError,
  LifecycleBackupError,
  LifecycleRepairError,
  listSafeFixes,
  refreshLifecycleArtifact,
  restoreAiPromptsArchive,
  restoreExtensionsConfigFromArtifact,
  restoreLifecycleBackup,
  validateLifecycleBackup,
  writeLifecycleReportFile,
} from '../utils/lifecycle';
import type {
  LifecycleArchive,
  LifecycleBackup,
  LifecycleFixId,
  LifecycleIssue,
  LifecycleSnapshot,
} from '../types/lifecycle';
import type { ZipExtractConflict } from '../utils/zip-archive';

interface LifecycleCommandOptions {
  json?: boolean;
  dryRun?: boolean;
  force?: boolean;
  forceCoreRules?: boolean;
  fix?: string;
  allSafe?: boolean;
  report?: string;
  keepData?: boolean;
  removeData?: boolean;
}

const DEFAULT_FIX_ORDER: LifecycleFixId[] = [
  'recreate-config',
  'restore-backup',
  'restore-ai-prompts-directory',
  'reinstall-core-rules',
  'rebuild-command-help',
  'rebuild-ai-prompts-archive',
  'refresh-artifact',
];

function projectRoot(): string {
  return resolveExtensionsProjectRoot();
}

function lifecycleLabel(issue: LifecycleIssue): string {
  return `${issue.severity.toUpperCase()}: ${issue.title}`;
}

function orderedFixes(fixes: LifecycleFixId[]): LifecycleFixId[] {
  return DEFAULT_FIX_ORDER.filter((fix) => fixes.includes(fix));
}

function printIssue(issue: LifecycleIssue): void {
  console.log(chalk.gray(`  - ${lifecycleLabel(issue)}`));
  console.log(chalk.gray(`    ${issue.message}`));
  if (issue.path) {
    console.log(chalk.gray(`    Path: ${issue.path}`));
  }
  if (issue.recommendedSolution) {
    console.log(chalk.gray(`    Fix: ${issue.recommendedSolution}`));
  }
  if (issue.safeFix) {
    console.log(chalk.gray(`    Safe fix: ${issue.safeFix}`));
  }
}

function printSnapshot(snapshot: LifecycleSnapshot): void {
  console.log(chalk.bold.blue('\nLifecycle status\n'));
  console.log(chalk.gray(`  Status: ${snapshot.status}`));
  console.log(chalk.gray(`  Installed modules: ${snapshot.installedModuleCount}`));
  console.log(chalk.gray(`  Backups: ${snapshot.backupCount}`));
  console.log(chalk.gray(`  Archives: ${snapshot.archiveCount}`));
  console.log(chalk.gray(`  Rollback available: ${snapshot.rollbackAvailable ? 'yes' : 'no'}`));
  console.log(chalk.gray(`  Upgrade available: ${snapshot.upgradeAvailable ? 'yes' : 'no'}`));

  if (snapshot.repairableIssues.length > 0) {
    console.log(chalk.bold.blue('\nSafe fixes\n'));
    for (const issue of snapshot.repairableIssues) {
      if (issue.safeFix) {
        console.log(chalk.gray(`  - ${issue.safeFix}: ${issue.title}`));
      }
    }
  }

  if (snapshot.issues.length > 0) {
    console.log(chalk.bold.blue('\nDiagnostics\n'));
    for (const issue of snapshot.issues) {
      printIssue(issue);
    }
  } else {
    console.log(chalk.green('\nNo lifecycle issues were detected.\n'));
  }
}

async function chooseFixes(
  snapshot: LifecycleSnapshot,
  options: LifecycleCommandOptions,
  promptApi: InteractivePrompt | null
): Promise<LifecycleFixId[]> {
  if (options.fix) {
    const requested = options.fix
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean) as LifecycleFixId[];
    return orderedFixes(requested);
  }

  const safeFixes = orderedFixes(listSafeFixes(snapshot));
  if (safeFixes.length === 0) {
    return [];
  }

  if (options.allSafe || options.force || !promptApi) {
    return safeFixes;
  }

  const { fixes } = await promptApi.prompt([
    {
      type: 'checkbox',
      name: 'fixes',
      message: 'Select safe fixes to apply',
      choices: safeFixes.map((fix) => ({
        name: fix,
        value: fix,
        checked: true,
      })),
    },
  ]);

  return Array.isArray(fixes) ? orderedFixes(fixes as LifecycleFixId[]) : [];
}

interface AiPromptsRestoreApproval {
  proceed: boolean;
  force: boolean;
  conflicts: ZipExtractConflict[];
}

interface CoreRuleRepairPlan {
  inspection: CoreRuleFileInspection[];
  modifiedPaths: string[];
  proceed: boolean;
  outcome?: 'confirmation-required' | 'cancelled';
}

async function prepareAiPromptsRestore(
  snapshot: LifecycleSnapshot,
  fixes: LifecycleFixId[],
  options: LifecycleCommandOptions,
  promptApi: InteractivePrompt | null
): Promise<AiPromptsRestoreApproval | undefined> {
  if (!fixes.includes('restore-ai-prompts-directory')) {
    return undefined;
  }

  const archives = snapshot.artifact?.archives ?? [];
  const archive = archives[archives.length - 1];
  if (!archive) {
    throw new LifecycleArchiveError('No retained ai-prompts archive is available.');
  }

  const plan = await inspectAiPromptsArchiveRestore(archive.path, projectRoot());
  const conflicts = plan.conflicts;
  const blocked = conflicts.filter((conflict) => !conflict.replaceable);
  if (options.dryRun) {
    return { proceed: true, force: false, conflicts };
  }
  if (blocked.length > 0) {
    throw new LifecycleArchiveError(
      `Cannot restore ai-prompts because these destination paths cannot be replaced safely: ` +
        blocked.map((conflict) => `${conflict.path} (${conflict.reason})`).join(', ')
    );
  }
  if (conflicts.length === 0 || options.force) {
    return { proceed: true, force: options.force === true, conflicts };
  }
  if (!promptApi) {
    throw new LifecycleArchiveError(
      `ai-prompts restore found conflicts at ${conflicts.map((conflict) => conflict.path).join(', ')}. ` +
        'Run the repair interactively or pass --force to create a verified pre-restore archive and replace them.'
    );
  }

  const conflictList = conflicts.map((conflict) => `  - ${conflict.path}`).join('\n');
  const { confirm } = await promptApi.prompt<{ confirm?: boolean }>([
    {
      type: 'confirm',
      name: 'confirm',
      message:
        `Replace ${conflicts.length} existing ai-prompts file(s)? A verified pre-restore archive will be created first.\n` +
        conflictList,
      default: false,
    },
  ]);
  if (!confirm) {
    console.log(chalk.yellow('ai-prompts restore cancelled; no project files were changed.'));
    return { proceed: false, force: false, conflicts };
  }
  return { proceed: true, force: true, conflicts };
}

async function prepareCoreRuleRepair(
  fixes: LifecycleFixId[],
  options: LifecycleCommandOptions,
  promptApi: InteractivePrompt | null
): Promise<CoreRuleRepairPlan | undefined> {
  if (!fixes.includes('reinstall-core-rules')) return undefined;

  const inspection = await inspectCoreRuleFiles(projectRoot());
  const modifiedPaths = inspection
    .filter((file) => file.state === 'modified')
    .map((file) => file.path);
  const plan: CoreRuleRepairPlan = { inspection, modifiedPaths, proceed: true };

  if (modifiedPaths.length === 0 || options.dryRun || options.forceCoreRules) return plan;
  if (options.json || !promptApi) {
    return { ...plan, proceed: false, outcome: 'confirmation-required' };
  }

  const conflictList = modifiedPaths.map((filePath) => `  - ${filePath}`).join('\n');
  const { confirm } = await promptApi.prompt<{ confirm?: boolean }>([
    {
      type: 'confirm',
      name: 'confirm',
      message:
        `Replace ${modifiedPaths.length} edited core rule file(s)? A verified lifecycle backup will be created first.\n` +
        `${conflictList}\nRule contents are not displayed.`,
      default: false,
    },
  ]);

  return confirm
    ? plan
    : { ...plan, proceed: false, outcome: 'cancelled' };
}

function sameCoreRuleInspection(
  before: CoreRuleFileInspection[],
  after: CoreRuleFileInspection[]
): boolean {
  return before.length === after.length && before.every((file) => {
    const current = after.find((candidate) => candidate.path === file.path);
    return current?.state === file.state && current?.size === file.size && current?.checksum === file.checksum;
  });
}

async function validateCoreRuleRecoveryBackup(
  root: string,
  backup: LifecycleBackup,
  plan: CoreRuleRepairPlan
): Promise<void> {
  const currentInspection = await inspectCoreRuleFiles(root);
  const backupPath = path.relative(root, backup.path);
  if (!sameCoreRuleInspection(plan.inspection, currentInspection)) {
    throw new LifecycleRepairError(
      `A core rule changed during confirmation. No core rule was replaced. Review the files and retry; the lifecycle backup is at ${backupPath}.`
    );
  }

  const existingPaths = plan.inspection
    .filter((file) => file.state !== 'missing')
    .map((file) => path.join(...file.path.split('/')));
  const validatedBackup = validateLifecycleBackup(root, backup, existingPaths);

  for (const inspection of plan.inspection) {
    if (inspection.state === 'missing') continue;
    const relativePath = path.join(...inspection.path.split('/'));
    const entry = validatedBackup.files.find((file) => path.normalize(file.path) === path.normalize(relativePath));
    if (!entry || entry.size !== inspection.size || entry.checksum !== inspection.checksum) {
      throw new LifecycleRepairError(
        `The lifecycle backup does not match the inspected core rule at ${inspection.path}. No core rule was replaced; inspect ${backupPath} and retry.`
      );
    }
  }
}

async function compensateCoreRuleInstallFailure(
  root: string,
  backup: LifecycleBackup,
  plan: CoreRuleRepairPlan,
  attemptedPaths: Set<string>
): Promise<string[]> {
  const failures: string[] = [];
  const previouslyExistingAttemptedPaths = plan.inspection
    .filter((file) => file.state !== 'missing' && attemptedPaths.has(file.path))
    .map((file) => path.join(...file.path.split('/')));

  if (previouslyExistingAttemptedPaths.length > 0) {
    try {
      restoreLifecycleBackup(root, backup, { paths: previouslyExistingAttemptedPaths });
    } catch (error) {
      failures.push(error instanceof Error ? error.message : 'Lifecycle backup restoration failed.');
    }
  }

  let currentInspection: CoreRuleFileInspection[];
  try {
    currentInspection = await inspectCoreRuleFiles(root);
  } catch {
    return [...failures, 'Could not verify the core rule files after compensation.'];
  }

  for (const file of plan.inspection) {
    if (file.state !== 'missing' || !attemptedPaths.has(file.path)) continue;
    const current = currentInspection.find((candidate) => candidate.path === file.path);
    if (!current || current.state === 'missing') continue;
    if (current.state !== 'unchanged') {
      failures.push(`${file.path} contains bytes that were preserved for manual review`);
      continue;
    }

    const targetPath = path.join(root, ...file.path.split('/'));
    try {
      const stats = fs.lstatSync(targetPath);
      if (!stats.isFile() || stats.isSymbolicLink()) {
        failures.push(`${file.path} is no longer a regular file`);
        continue;
      }
      fs.unlinkSync(targetPath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        failures.push(`${file.path} could not be removed`);
      }
    }
  }

  try {
    currentInspection = await inspectCoreRuleFiles(root);
  } catch {
    return [...failures, 'Could not verify the core rule files after compensation.'];
  }

  for (const file of plan.inspection) {
    const current = currentInspection.find((candidate) => candidate.path === file.path);
    if (!current) {
      failures.push(`${file.path} could not be verified after compensation`);
      continue;
    }
    const matchesPreRepairState = sameCoreRuleInspection([file], [current]);
    if (matchesPreRepairState) continue;
    failures.push(attemptedPaths.has(file.path)
      ? `${file.path} was not restored to its pre-repair bytes`
      : `${file.path} changed during repair and was preserved for manual review`);
  }

  return failures;
}

async function applyRepairFix(
  fix: LifecycleFixId,
  snapshot: LifecycleSnapshot,
  options: LifecycleCommandOptions,
  restoreApproval?: AiPromptsRestoreApproval,
  backup?: LifecycleBackup,
  coreRulePlan?: CoreRuleRepairPlan
): Promise<LifecycleArchive | undefined> {
  const root = projectRoot();

  switch (fix) {
    case 'recreate-config': {
      const configPath = path.join(root, '.augment', 'extensions.json');
      if (snapshot.artifact) {
        const restored = restoreExtensionsConfigFromArtifact(root);
        if (restored) {
          return undefined;
        }
      }

      if (!fs.existsSync(configPath)) {
        withExtensionsConfigTransaction(root, (transaction) => {
          if (transaction.loaded.exists) {
            throw new Error(`Refusing to recreate ${transaction.configPath} because it appeared during repair. Review it and retry.`);
          }
          transaction.commit({
            version: '0.1.0',
            modules: [],
            settings: {
              autoUpdate: false,
              checkUpdatesOnInit: true,
            },
          });
        });
        return undefined;
      }

      return undefined;
    }
    case 'restore-backup': {
      const backup = getLatestLifecycleBackup(root);
      if (!backup) {
        throw new Error('No lifecycle backup is available for restoration.');
      }
      restoreLifecycleBackup(root, backup);
      return undefined;
    }
    case 'restore-ai-prompts-directory': {
      const archives = snapshot.artifact?.archives ?? [];
      const archive = archives[archives.length - 1];
      if (!archive) {
        throw new Error('No retained ai-prompts archive is available.');
      }
      const restored = await restoreAiPromptsArchive(archive.path, root, {
        force: restoreApproval?.force ?? false,
        expectedConflicts: restoreApproval?.conflicts,
      });
      return restored.preRestoreArchive;
    }
    case 'reinstall-core-rules': {
      if (!backup || !coreRulePlan) {
        throw new LifecycleRepairError('Core-rule repair is missing its preflight or verified lifecycle backup.');
      }
      const currentInspection = await inspectCoreRuleFiles(root);
      if (!sameCoreRuleInspection(coreRulePlan.inspection, currentInspection)) {
        throw new LifecycleRepairError(
          `A core rule changed after backup validation. No core rule was replaced; inspect ${path.relative(root, backup.path)} and retry.`
        );
      }

      const attemptedPaths = new Set<string>();
      const installationOrder = [...coreRulePlan.inspection].sort((first, second) => (
        Number(first.state === 'missing') - Number(second.state === 'missing')
      ));
      for (const file of installationOrder) {
        const currentInspection = await inspectCoreRuleFiles(root);
        const currentFile = currentInspection.find((candidate) => candidate.path === file.path);
        if (!currentFile || !sameCoreRuleInspection([file], [currentFile])) {
          const compensationFailures = await compensateCoreRuleInstallFailure(
            root,
            backup,
            coreRulePlan,
            attemptedPaths
          );
          const backupPath = path.relative(root, backup.path).replace(/\\/g, '/');
          const details = compensationFailures.length > 0
            ? ` Compensation needs review for ${compensationFailures.join('; ')}.`
            : attemptedPaths.size > 0
              ? ' Previously installed rule files were restored.'
              : ' No core rule was replaced.';
          throw new LifecycleRepairError(
            `Core rule ${file.path} changed before its installation and was left untouched.${details} ` +
              `Lifecycle backup: ${backupPath}.`
          );
        }

        attemptedPaths.add(file.path);
        const installer = file.path.endsWith('character-count-management.md')
          ? installCharacterCountRule
          : installEmDashRule;
        let result: InstallRulesResult;
        try {
          result = await installer({
            targetDir: root,
            force: true,
            verbose: false,
          });
        } catch {
          result = { success: false, created: false, skipped: false };
        }

        if (!result.success) {
          const compensationFailures = await compensateCoreRuleInstallFailure(
            root,
            backup,
            coreRulePlan,
            attemptedPaths
          );
          const backupPath = path.relative(root, backup.path).replace(/\\/g, '/');
          const failedPath = file.path;
          if (compensationFailures.length > 0) {
            throw new LifecycleRepairError(
              `Core-rule installation failed at ${failedPath}; compensation is incomplete for ` +
                `${compensationFailures.join('; ')}. Retained lifecycle backup: ${backupPath}.`
            );
          }
          throw new LifecycleRepairError(
            `Core-rule installation failed at ${failedPath}; attempted rule files were restored to their ` +
              `pre-repair state from ${backupPath}.`
          );
        }
      }
      return undefined;
    }
    case 'rebuild-command-help': {
      await extractCommandHelp(root, '.augment/COMMAND_HELP.md');
      return undefined;
    }
    case 'rebuild-ai-prompts-archive': {
      return createAiPromptsArchive(root, 'lifecycle repair');
    }
    case 'refresh-artifact':
      return undefined;
    default:
      return undefined;
  }
}

function finalizeLifecycleSnapshot(
  snapshot: LifecycleSnapshot,
  artifactOptions: {
    backup?: ReturnType<typeof createLifecycleBackup>;
    archive?: LifecycleArchive;
    archives?: LifecycleArchive[];
    status?: LifecycleSnapshot['status'];
    operationName?: 'repair' | 'rollback' | 'self-remove';
  } = {}
): LifecycleSnapshot {
  const root = projectRoot();
  const startedAt = new Date().toISOString();
  const firstArtifact = refreshLifecycleArtifact(root, {
    status: artifactOptions.status,
    backup: artifactOptions.backup,
    archive: artifactOptions.archive,
    archives: artifactOptions.archives,
    operation: {
      name: artifactOptions.operationName ?? 'repair',
      status: 'succeeded',
      startedAt,
      finishedAt: new Date().toISOString(),
    },
    allowOverwriteInvalidArtifact: true,
  });

  const finalArtifact = refreshLifecycleArtifact(root, {
    status: artifactOptions.status,
    operation: {
      name: artifactOptions.operationName ?? 'repair',
      status: 'succeeded',
      startedAt,
      finishedAt: new Date().toISOString(),
    },
    allowOverwriteInvalidArtifact: true,
  });

  return createLifecycleSnapshotFromArtifact(root, finalArtifact ?? firstArtifact, finalArtifact?.issues ?? firstArtifact.issues);
}

async function runStatus(options: LifecycleCommandOptions): Promise<void> {
  const snapshot = buildLifecycleSnapshot(projectRoot());
  let reportPath: string | null = null;
  if (options.report) {
    reportPath = writeLifecycleReportFile(projectRoot(), snapshot, options.report);
  }

  if (options.json) {
    console.log(JSON.stringify(exportLifecycleReport(snapshot), null, 2));
    if (reportPath) {
      console.log(chalk.gray(`Report written to ${reportPath}`));
    }
    return;
  }

  printSnapshot(snapshot);

  if (reportPath) {
    console.log(chalk.gray(`\nReport written to ${reportPath}`));
  }
}

async function runRepair(options: LifecycleCommandOptions, promptApi: InteractivePrompt | null): Promise<void> {
  if (options.forceCoreRules && !options.fix && !options.allSafe) {
    const message = '--force-core-rules requires --fix reinstall-core-rules or an explicit --all-safe selection.';
    if (options.json) {
      console.log(JSON.stringify({ status: 'invalid_options', message }, null, 2));
    } else {
      console.error(chalk.red(message));
    }
    process.exitCode = 1;
    return;
  }

  let snapshot = buildLifecycleSnapshot(projectRoot(), { persist: false });
  const fixes = await chooseFixes(snapshot, options, promptApi);

  if (fixes.length === 0) {
    if (!options.dryRun) {
      buildLifecycleSnapshot(projectRoot());
    }
    if (!options.json) {
      console.log(chalk.gray('No safe fixes are available. Use augx lifecycle report for details.'));
    }
    return;
  }

  const restoreApproval = await prepareAiPromptsRestore(snapshot, fixes, options, promptApi);
  const coreRulePlan = await prepareCoreRuleRepair(fixes, options, promptApi);

  if (options.dryRun) {
    if (options.json) {
      console.log(JSON.stringify({
        status: 'dry-run',
        fixes,
        aiPromptsConflicts: restoreApproval?.conflicts.map((conflict) => ({
          path: conflict.path,
          replaceable: conflict.replaceable,
          reason: conflict.reason,
        })),
        coreRules: coreRulePlan
          ? {
              files: coreRulePlan.inspection.map(({ path: rulePath, state }) => ({ path: rulePath, state })),
              editedPaths: coreRulePlan.modifiedPaths,
              requiresApproval: coreRulePlan.modifiedPaths.length > 0 && !options.forceCoreRules,
            }
          : undefined,
      }, null, 2));
      return;
    }

    console.log(chalk.blue('\nDry run repair plan\n'));
    for (const fix of fixes) {
      console.log(chalk.gray(`  - ${fix}`));
    }
    if (coreRulePlan) {
      console.log(chalk.gray('  core rule files:'));
      for (const file of coreRulePlan.inspection) {
        console.log(chalk.gray(`    - ${file.path} (${file.state})`));
      }
      if (coreRulePlan.modifiedPaths.length > 0) {
        console.log(chalk.gray('    edited files require confirmation or --force-core-rules'));
      }
    }
    if (restoreApproval) {
      if (restoreApproval.conflicts.length === 0) {
        console.log(chalk.gray('  ai-prompts conflicts: none'));
      } else {
        console.log(chalk.gray('  ai-prompts conflicts:'));
        for (const conflict of restoreApproval.conflicts) {
          const state = conflict.replaceable ? 'replaceable' : 'blocked';
          console.log(chalk.gray(`    - ${conflict.path} (${state}: ${conflict.reason})`));
        }
      }
    }
    return;
  }

  if (restoreApproval && !restoreApproval.proceed) {
    return;
  }

  if (coreRulePlan && !coreRulePlan.proceed) {
    const required = coreRulePlan.outcome === 'confirmation-required';
    const message = required
      ? `Edited core rule files need confirmation before replacement. No project files were changed. ` +
        `Confirm interactively or use --force-core-rules with --fix reinstall-core-rules.`
      : 'Core-rule replacement was cancelled. No project files were changed.';
    if (options.json) {
      console.log(JSON.stringify({
        ...exportLifecycleReport(snapshot),
        repair: {
          status: required ? 'confirmation_required' : 'cancelled',
          fix: 'reinstall-core-rules',
          changed: false,
          conflicts: coreRulePlan.modifiedPaths,
          backup: null,
          message,
        },
      }, null, 2));
    } else {
      console.log(chalk.yellow(`${message}\nEdited paths: ${coreRulePlan.modifiedPaths.join(', ')}`));
    }
    if (required) process.exitCode = 1;
    return;
  }

  snapshot = buildLifecycleSnapshot(projectRoot());
  const backup = createLifecycleBackup(projectRoot(), 'lifecycle repair');
  if (coreRulePlan) {
    await validateCoreRuleRecoveryBackup(projectRoot(), backup, coreRulePlan);
  }
  const archives: LifecycleArchive[] = [];

  for (const fix of fixes) {
    const createdArchive = await applyRepairFix(fix, snapshot, options, restoreApproval, backup, coreRulePlan);
    if (createdArchive) {
      archives.push(createdArchive);
    }
  }

  const updatedSnapshot = finalizeLifecycleSnapshot(snapshot, {
    backup,
    archives,
    operationName: 'repair',
  });

  if (options.json) {
    const report = exportLifecycleReport(updatedSnapshot);
    if (coreRulePlan) {
      const coreRuleBackupFiles = backup.files
        .filter((entry) => coreRulePlan.inspection.some((file) => (
          path.normalize(entry.path) === path.normalize(path.join(...file.path.split('/')))
        )))
        .map((entry) => entry.path.replace(/\\/g, '/'));
      console.log(JSON.stringify({
        ...report,
        repair: {
          status: 'succeeded',
          fixes,
          recovery: {
            backupId: backup.id,
            backupPath: path.relative(projectRoot(), backup.path).replace(/\\/g, '/'),
            verified: true,
            coreRuleFiles: coreRuleBackupFiles,
          },
          coreRules: {
            replaced: coreRulePlan.modifiedPaths,
            installed: coreRulePlan.inspection
              .filter((file) => file.state === 'missing')
              .map((file) => file.path),
            unchanged: coreRulePlan.inspection
              .filter((file) => file.state === 'unchanged')
              .map((file) => file.path),
          },
        },
      }, null, 2));
    } else {
      console.log(JSON.stringify(report, null, 2));
    }
    return;
  }

  console.log(chalk.green('\nRepair complete.\n'));
  if (coreRulePlan) {
    console.log(chalk.gray(
      `Core-rule recovery backup: ${path.relative(projectRoot(), backup.path).replace(/\\/g, '/')}`
    ));
    if (coreRulePlan.modifiedPaths.length > 0) {
      console.log(chalk.gray(`Replaced edited core rules: ${coreRulePlan.modifiedPaths.join(', ')}`));
    }
  }
  printSnapshot(updatedSnapshot);
}

async function runRollback(options: LifecycleCommandOptions): Promise<void> {
  const snapshot = buildLifecycleSnapshot(projectRoot());
  const backup = getLatestLifecycleBackup(projectRoot());

  if (!backup) {
    console.log(chalk.yellow('No rollback backup is available.'));
    return;
  }

  if (options.dryRun) {
    console.log(chalk.blue('\nRollback plan\n'));
    console.log(chalk.gray(`  Backup: ${backup.id}`));
    console.log(chalk.gray(`  Path: ${backup.path}`));
    return;
  }

  const promptApi = options.force ? null : await getInteractivePrompt();
  if (!options.force && !promptApi) {
    console.log(chalk.yellow('Rollback requires an interactive confirmation or --force.'));
    return;
  }

  if (promptApi) {
    const { confirm } = await promptApi.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: `Restore backup ${backup.id}?`,
        default: false,
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow('Rollback cancelled.'));
      return;
    }
  }

  const preRollbackBackup = createLifecycleBackup(projectRoot(), 'rollback preflight');
  restoreLifecycleBackup(projectRoot(), backup);

  const updatedSnapshot = finalizeLifecycleSnapshot(snapshot, {
    backup: preRollbackBackup,
    operationName: 'rollback',
  });

  if (options.json) {
    console.log(JSON.stringify(exportLifecycleReport(updatedSnapshot), null, 2));
    return;
  }

  console.log(chalk.green('\nRollback complete.\n'));
  printSnapshot(updatedSnapshot);
}

async function runReport(options: LifecycleCommandOptions): Promise<void> {
  const snapshot = buildLifecycleSnapshot(projectRoot());
  const report = exportLifecycleReport(snapshot);
  const reportPath = writeLifecycleReportFile(projectRoot(), snapshot, options.report);

  if (options.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(chalk.green(`Lifecycle report written to ${reportPath}`));
  printSnapshot(snapshot);
}

async function runUninstall(options: LifecycleCommandOptions, promptApi: InteractivePrompt | null): Promise<void> {
  const snapshot = buildLifecycleSnapshot(projectRoot());

  if (options.dryRun) {
    console.log(chalk.blue('\nUninstall plan\n'));
    printSnapshot(snapshot);
    console.log(chalk.gray('  Preserved: .augment/, backups, archives, user content'));
    return;
  }

  if (!options.force && !promptApi) {
    console.log(chalk.yellow('Uninstall requires an interactive confirmation or --force.'));
    return;
  }

  if (!options.force && promptApi) {
    const { confirm } = await promptApi.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Remove linked modules and preserve project data?',
        default: false,
      },
    ]);

    if (!confirm) {
      console.log(chalk.yellow('Uninstall cancelled.'));
      return;
    }

    if (options.removeData) {
      const { remove } = await promptApi.prompt([
        {
          type: 'confirm',
          name: 'remove',
          message: 'Also remove the ai-prompts directory after archiving it?',
          default: false,
        },
      ]);

      if (!remove) {
        options.removeData = false;
      }
    }
  }

  const preflightBackup = createLifecycleBackup(projectRoot(), 'uninstall preflight');
  let archive: LifecycleArchive | undefined;
  const promptsDir = path.join(projectRoot(), 'ai-prompts');
  if (fs.existsSync(promptsDir)) {
    archive = await createAiPromptsArchive(projectRoot(), 'uninstall');
  }

  await selfRemoveCommand({ force: true });

  if (options.removeData && fs.existsSync(promptsDir)) {
    fs.rmSync(promptsDir, { recursive: true, force: true });
  }

  const updatedSnapshot = finalizeLifecycleSnapshot(snapshot, {
    backup: preflightBackup,
    archive,
    status: 'uninstallation-completed',
    operationName: 'self-remove',
  });

  if (options.json) {
    console.log(JSON.stringify(exportLifecycleReport(updatedSnapshot), null, 2));
    return;
  }

  console.log(chalk.green('\nUninstall complete.\n'));
  printSnapshot(updatedSnapshot);
}

async function runInteractiveMenu(options: LifecycleCommandOptions): Promise<void> {
  const promptApi = await getInteractivePrompt();
  if (!promptApi) {
    await runStatus(options);
    return;
  }

  const { action } = await promptApi.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        { name: 'Status', value: 'status' },
        { name: 'Repair', value: 'repair' },
        { name: 'Rollback', value: 'rollback' },
        { name: 'Report', value: 'report' },
        { name: 'Uninstall', value: 'uninstall' },
        { name: 'Exit', value: 'exit' },
      ],
    },
  ]);

  if (action === 'exit') {
    return;
  }

  await lifecycleCommand(action, options, promptApi);
}

export async function lifecycleCommand(
  action: string | undefined,
  options: LifecycleCommandOptions = {},
  promptApi?: InteractivePrompt | null
): Promise<void> {
  const loadedPrompt = promptApi ?? (options.force ? null : await getInteractivePrompt());

  try {
    switch ((action || 'interactive').toLowerCase()) {
      case 'interactive':
        await runInteractiveMenu(options);
        return;
      case 'status':
      case 'diagnose':
        await runStatus(options);
        return;
      case 'repair':
      case 'reinstall':
      case 'install':
        await runRepair(options, loadedPrompt);
        return;
      case 'rollback':
        await runRollback(options);
        return;
      case 'report':
        await runReport(options);
        return;
      case 'uninstall':
        await runUninstall(options, loadedPrompt);
        return;
      default:
        console.log(chalk.yellow(`Unknown lifecycle action: ${action}`));
        await runStatus(options);
        return;
    }
  } catch (error) {
    if (
      !(error instanceof LifecycleArchiveError) &&
      !(error instanceof LifecycleBackupError) &&
      !(error instanceof LifecycleRepairError) &&
      !(error instanceof InstallRulesError)
    ) {
      throw error;
    }

    console.error(chalk.red(`Error: ${error.message}`));
    process.exitCode = 1;
  }
}
