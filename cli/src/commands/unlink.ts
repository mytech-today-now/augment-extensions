import chalk from 'chalk';
import {
  resolveExtensionsProjectRoot,
  withExtensionsConfigTransactionAsync,
  type ExtensionsConfigTransaction,
} from '../utils/extensions-config';
import { findModule, discoverCollections } from '../utils/module-system';
import { unlinkModulesMirrors } from '../lib/mirror-runner';
import {
  persistMirrorEntriesBatchIfCurrent,
  readMirrorManifest,
} from '../lib/mirror-coordination';
import type { MirrorEntry } from '../types/coordination-export';

interface UnlinkOptions {
  force?: boolean;
}

function mirrorEntriesEqual(left: readonly MirrorEntry[], right: readonly MirrorEntry[]): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}

function logMirrorCleanup(
  moduleIds: readonly string[],
  results: ReadonlyMap<string, { outcomes: { status: string; targetPath: string }[]; claudeStubRemoved: boolean }>
): void {
  for (const moduleId of moduleIds) {
    const result = results.get(moduleId);
    if (!result) continue;
    const removed = result.outcomes.filter((outcome) => outcome.status === 'removed').length;
    const keptHandEdited = result.outcomes.filter((outcome) => outcome.status === 'kept-hand-edited');
    if (removed > 0) console.log(chalk.gray(`  Pruned ${removed} mirror target(s) for ${moduleId}`));
    if (keptHandEdited.length > 0) {
      const targets = keptHandEdited.map((outcome) => outcome.targetPath).join(', ');
      console.log(chalk.yellow(
        `  Warning: kept hand-edited mirror target(s) for ${moduleId}: ${targets}. Augx ownership was released.`
      ));
    }
    if (result.claudeStubRemoved) console.log(chalk.gray(`  Removed CLAUDE.md include stub for ${moduleId}`));
  }
}

function recoveryLinkCommands(
  moduleIds: readonly string[],
  entriesByModule: ReadonlyMap<string, readonly MirrorEntry[]>
): string {
  return moduleIds.map((moduleId) => {
    const tools = [...new Set((entriesByModule.get(moduleId) ?? []).map((entry) => entry.tool))];
    return tools.length > 0 ? `augx link ${moduleId} --mirror ${tools.join(',')}` : undefined;
  }).filter((command): command is string => Boolean(command)).join('; ');
}

/** Commit mirror ownership and linked-module configuration after cleanup succeeds. */
function unlinkLinkedModules(
  transaction: ExtensionsConfigTransaction,
  projectRoot: string,
  nextConfig: any,
  moduleIds: readonly string[]
): void {
  const { manifest } = readMirrorManifest(projectRoot);
  const previousEntries = new Map<string, readonly MirrorEntry[]>();
  const nextEntries = new Map<string, readonly MirrorEntry[]>();
  for (const moduleId of moduleIds) previousEntries.set(moduleId, manifest.mirrors?.[moduleId] ?? []);

  const mirrorPlans = moduleIds.map((moduleId) => ({
    moduleId,
    entries: previousEntries.get(moduleId)!,
  }));

  const results = unlinkModulesMirrors(projectRoot, mirrorPlans, (cleanupResults) => {
    for (const moduleId of moduleIds) {
      const releasedTargets = new Set(
        (cleanupResults.get(moduleId)?.outcomes ?? [])
          .filter((outcome) => outcome.status === 'removed' || outcome.status === 'absent' || outcome.status === 'kept-hand-edited')
          .map((outcome) => outcome.targetPath)
      );
      nextEntries.set(
        moduleId,
        (previousEntries.get(moduleId) ?? []).filter((entry) => !releasedTargets.has(entry.targetPath))
      );
    }

    const mirrorStateChanged = moduleIds.some((moduleId) =>
      !mirrorEntriesEqual(previousEntries.get(moduleId) ?? [], nextEntries.get(moduleId) ?? [])
    );
    if (mirrorStateChanged) {
      try {
        persistMirrorEntriesBatchIfCurrent(projectRoot, previousEntries, nextEntries);
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(
          `Could not commit mirror ownership for unlink. Linked-module configuration was not changed. ${detail}`
        );
      }
    }

    try {
      transaction.commit(nextConfig);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      if (mirrorStateChanged) {
        try {
          persistMirrorEntriesBatchIfCurrent(projectRoot, nextEntries, previousEntries);
        } catch (rollbackError) {
          const rollbackDetail = rollbackError instanceof Error ? rollbackError.message : String(rollbackError);
          const recovery = recoveryLinkCommands(moduleIds, previousEntries);
          throw new Error(
            `Could not save .augment/extensions.json: ${detail}. The original linked-module configuration remains in place, ` +
              `but mirror ownership rollback failed: ${rollbackDetail}. Reconcile the linked modules with ${recovery || 'the augx link command'} before retrying unlink.`
          );
        }
      }
      throw new Error(
        `Could not save .augment/extensions.json: ${detail}. The original linked-module configuration and mirror ownership were restored.`
      );
    }
  });

  logMirrorCleanup(moduleIds, results);
}

export async function unlinkCommand(moduleName: string, options: UnlinkOptions = {}): Promise<void> {
  try {
    await unlinkModule(moduleName, options);
  } catch (error: any) {
    console.error(chalk.red(`Error: ${error.message}`));
    process.exit(1);
  }
}

/** Shared lifecycle service preserving dependencies and mirror ownership checks. */
export async function unlinkModule(
  moduleName: string, options: UnlinkOptions = {}, projectRoot = resolveExtensionsProjectRoot()
): Promise<void> {
  await withExtensionsConfigTransactionAsync(projectRoot, async (transaction) => {
    console.log(chalk.blue(`Unlinking module: ${moduleName}`));

    // Load extensions config
    if (!transaction.loaded.exists) {
      throw new Error('Augment Extensions not initialized. Run: augx init');
    }

    if (!transaction.loaded.valid) {
      throw new Error(`Invalid extensions config: ${transaction.loaded.error || 'unknown error'}`);
    }
    const config = transaction.loaded.config;

    // Check if it's a collection
    const collections = discoverCollections();
    const collection = collections.find(c => c.fullName === moduleName || c.metadata.name === moduleName);

    if (collection) {
      await unlinkCollection(collection, config, options, projectRoot, transaction);
      return;
    }

    const resolvedModuleName = findModule(moduleName)?.fullName || moduleName;

    // Check if module is linked
    const moduleIndex = config.modules.findIndex((m: any) => m.name === resolvedModuleName);
    
    if (moduleIndex === -1) {
      console.log(chalk.yellow(`Module not linked: ${moduleName}`));
      return;
    }

    // Check for dependencies
    const dependentModules = config.modules.filter((m: any) => 
      m.dependencies && m.dependencies.includes(resolvedModuleName)
    );

    if (dependentModules.length > 0 && !options.force) {
      console.error(chalk.red(`\nCannot unlink ${resolvedModuleName}. The following modules depend on it:\n`));
      dependentModules.forEach((m: any) => {
        console.error(chalk.red(`  - ${m.name}`));
      });
      console.error(chalk.yellow('\nUse --force to unlink anyway (may break dependent modules)'));
      throw new Error(`Cannot unlink ${resolvedModuleName}: dependent modules are still linked`);
    }

    const nextModules = [...config.modules];
    nextModules.splice(moduleIndex, 1);
    unlinkLinkedModules(transaction, projectRoot, { ...config, modules: nextModules }, [resolvedModuleName]);

    console.log(chalk.green(`✓ Successfully unlinked: ${resolvedModuleName}`));

    if (dependentModules.length > 0) {
      console.log(chalk.yellow('\n⚠ Warning: The following modules may be affected:'));
      dependentModules.forEach((m: any) => {
        console.log(chalk.yellow(`  - ${m.name}`));
      });
    }
  });
}

async function unlinkCollection(
  collection: any,
  config: any,
  options: UnlinkOptions,
  projectRoot: string,
  transaction: ExtensionsConfigTransaction
): Promise<void> {
  console.log(chalk.blue(`\nUnlinking collection: ${collection.metadata.displayName}\n`));
  console.log(chalk.gray(`This will unlink ${collection.metadata.modules.length} module(s):\n`));

  for (const module of collection.metadata.modules) {
    console.log(chalk.gray(`  - ${module.id}`));
  }

  // Pre-compute the complete linked-module change before touching mirrors.
  const nextModules = [...config.modules];
  const unlinkedModuleIds: string[] = [];
  for (const module of collection.metadata.modules) {
    const moduleIndex = nextModules.findIndex((m: any) => m.name === module.id);
    
    if (moduleIndex >= 0) {
      nextModules.splice(moduleIndex, 1);
      unlinkedModuleIds.push(module.id);
    } else {
      console.log(chalk.gray(`  - Skipped (not linked): ${module.id}`));
    }
  }

  if (unlinkedModuleIds.length > 0) {
    unlinkLinkedModules(
      transaction,
      projectRoot,
      { ...config, modules: nextModules },
      unlinkedModuleIds
    );
    for (const moduleId of unlinkedModuleIds) {
      console.log(chalk.green(`  ✓ Unlinked: ${moduleId}`));
    }
  }

  console.log(chalk.green(`\n✓ Successfully unlinked collection (${unlinkedModuleIds.length} modules removed)`));
}

