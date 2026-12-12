import chalk from 'chalk';
import { ModuleLoader } from '../core/module-loader';
import { CompatibilityChecker } from '../core/compatibility-checker';
import {
  ExtensionsConfigTransactionError,
  getExtensionsConfigPath,
  loadExtensionsConfig,
  withExtensionsConfigTransactionAsync,
  type ExtensionsConfig,
  type LinkedModuleRecord
} from '../utils/extensions-config';
import {
  compareSemanticVersions,
  discoverModules,
  isValidSemanticVersion,
  type Module
} from '../utils/module-system';

export interface UpgradeCommandOptions {
  force?: boolean;
  json?: boolean;
  dryRun?: boolean;
  compatibilityChecker?: CompatibilityChecker;
}

type ModuleNameResolution =
  | { module: Module; ambiguous: false }
  | { matches: Module[]; ambiguous: true }
  | null;

type LinkedRecordLookup =
  | { index: number; record: LinkedModuleRecord; ok: true }
  | { error: string; ok: false };

function resolveModuleName(modules: Module[], name: string): ModuleNameResolution {
  const canonicalMatches = modules.filter((module) => module.fullName === name);
  if (canonicalMatches.length === 1) {
    return { module: canonicalMatches[0], ambiguous: false };
  }
  if (canonicalMatches.length > 1) {
    return { matches: canonicalMatches, ambiguous: true };
  }

  const aliases = modules.filter((module) => {
    const shortName = module.fullName.split('/').pop();
    return module.metadata.name === name || shortName === name;
  });

  if (aliases.length === 1) {
    return { module: aliases[0], ambiguous: false };
  }
  if (aliases.length > 1) {
    return { matches: aliases, ambiguous: true };
  }

  return null;
}

function findLinkedRecord(
  config: ExtensionsConfig,
  modules: Module[],
  canonicalModuleName: string
): LinkedRecordLookup {
  const matches: Array<{ index: number; record: LinkedModuleRecord }> = [];

  for (const [index, candidate] of config.modules.entries()) {
    if (!candidate || typeof candidate !== 'object' || typeof candidate.name !== 'string') {
      continue;
    }

    const resolution = resolveModuleName(modules, candidate.name);
    if (resolution?.ambiguous) {
      if (resolution.matches.some((module) => module.fullName === canonicalModuleName)) {
        return {
          ok: false,
          error: `Linked module alias "${candidate.name}" is ambiguous: ${resolution.matches
            .map((module) => module.fullName)
            .join(', ')}`
        };
      }
      continue;
    }

    if (resolution?.module.fullName === canonicalModuleName) {
      matches.push({ index, record: candidate });
    }
  }

  if (matches.length === 0) {
    return { ok: false, error: `Module is not linked in this project: ${canonicalModuleName}` };
  }
  if (matches.length > 1) {
    return { ok: false, error: `Multiple linked records resolve to ${canonicalModuleName}` };
  }

  return { ...matches[0], ok: true };
}

function emitFailure(
  message: string,
  json: boolean,
  details: Record<string, unknown> = {}
): void {
  if (json) {
    console.log(JSON.stringify({ error: message, ...details }, null, 2));
  } else {
    console.error(chalk.red(`✗ ${message}`));
    if (typeof details.currentVersion === 'string' && typeof details.targetVersion === 'string') {
      console.error(chalk.gray(`  Current version: ${details.currentVersion}`));
      console.error(chalk.gray(`  Target version:  ${details.targetVersion}`));
    }
  }

  process.exit(1);
}

export async function upgradeCommand(moduleName: string, options: UpgradeCommandOptions = {}): Promise<void> {
  const { force = false, json = false, dryRun = false } = options;

  try {
    const projectRoot = process.cwd();
    const configPath = getExtensionsConfigPath(projectRoot);
    const configResult = loadExtensionsConfig(projectRoot);

    if (!configResult.exists) {
      emitFailure(
        `Project module manifest is missing. Link the module first with: augx link ${moduleName}`,
        json
      );
      return;
    }

    if (!configResult.valid) {
      emitFailure(`Invalid project module manifest: ${configResult.error || configPath}`, json);
      return;
    }

    const modules = discoverModules();
    const requestedModule = resolveModuleName(modules, moduleName);

    if (!requestedModule) {
      emitFailure(`Module not found: ${moduleName}`, json);
      return;
    }

    if (requestedModule.ambiguous) {
      const matches = requestedModule.matches.map((module) => module.fullName);
      emitFailure(
        `Ambiguous module name "${moduleName}". Use a canonical module ID: ${matches.join(', ')}`,
        json,
        { module: moduleName, matches }
      );
      return;
    }

    const module = requestedModule.module;
    const linkedLookup = findLinkedRecord(configResult.config, modules, module.fullName);
    if (!linkedLookup.ok) {
      emitFailure(
        `${linkedLookup.error}. Link it first with: augx link ${module.fullName}`,
        json,
        { module: module.fullName }
      );
      return;
    }

    const currentVersion = linkedLookup.record.version;
    if (typeof currentVersion !== 'string' || !isValidSemanticVersion(currentVersion)) {
      emitFailure(
        `The linked version for ${module.fullName} is missing or invalid. Re-link it with: augx link ${module.fullName}`,
        json,
        { module: module.fullName }
      );
      return;
    }

    const loader = new ModuleLoader();
    const latestResult = loader.load(module.path, { version: 'latest', useCache: false });
    if (!latestResult || !isValidSemanticVersion(latestResult.version)) {
      emitFailure(`Unable to resolve a local target version for ${module.fullName}`, json, {
        module: module.fullName,
        currentVersion
      });
      return;
    }

    const latestVersion = latestResult.version;
    const comparison = compareSemanticVersions(latestVersion, currentVersion);

    if (comparison === 0) {
      if (json) {
        console.log(JSON.stringify({
          success: true,
          noOp: true,
          message: 'Already at latest version',
          module: module.fullName,
          currentVersion,
          latestVersion,
          configUpdated: false
        }, null, 2));
      } else {
        console.log(chalk.green(`✓ ${module.fullName} is already at the latest version (${currentVersion})`));
      }
      return;
    }

    if (comparison < 0) {
      if (json) {
        console.log(JSON.stringify({
          warning: 'Current version is newer than latest',
          module: module.fullName,
          currentVersion,
          latestVersion,
          configUpdated: false
        }, null, 2));
      } else {
        console.log(
          chalk.yellow(`⚠ Current version (${currentVersion}) is newer than latest (${latestVersion})`)
        );
      }
      return;
    }

    const compatibilityChecker = options.compatibilityChecker ?? new CompatibilityChecker();
    const compatibility = compatibilityChecker.checkCompatibility(latestResult.resolution.path);
    const shouldBlockOnCompatibility = compatibility.errors.length > 0 && !force;

    if (!json) {
      console.log(chalk.bold.blue(`\n📦 Upgrade Available for ${module.fullName}\n`));
      console.log(`  ${chalk.gray('Current version:')} ${chalk.yellow(currentVersion)}`);
      console.log(`  ${chalk.gray('Latest version:')}  ${chalk.green(latestVersion)}`);

      if (latestResult.metadata.breaking) {
        console.log(chalk.red('\n  ⚠ WARNING: This version contains breaking changes!'));
      }

      if (latestResult.metadata.deprecated) {
        console.log(chalk.yellow('\n  ⚠ This version is deprecated'));
        if (latestResult.metadata.deprecationMessage) {
          console.log(chalk.yellow(`    ${latestResult.metadata.deprecationMessage}`));
        }
      }

      if (compatibility.warnings.length > 0) {
        console.log(chalk.yellow('\n  Compatibility Warnings:'));
        compatibility.warnings.forEach((warning) => console.log(chalk.yellow(`    - ${warning}`)));
      }

      if (compatibility.errors.length > 0) {
        console.log(chalk.red('\n  Compatibility Errors:'));
        compatibility.errors.forEach((error) => console.log(chalk.red(`    - ${error}`)));

        if (!force) {
          console.log(chalk.red('\n  Use --force to upgrade anyway'));
        }
      }
    }

    if (shouldBlockOnCompatibility) {
      emitFailure('Compatibility checks failed', json, {
        module: module.fullName,
        currentVersion,
        latestVersion,
        compatibility
      });
      return;
    }

    if (dryRun) {
      if (json) {
        console.log(JSON.stringify({
          dryRun: true,
          persisted: false,
          module: module.fullName,
          currentVersion,
          latestVersion,
          breaking: latestResult.metadata.breaking,
          deprecated: latestResult.metadata.deprecated,
          compatibility
        }, null, 2));
      } else {
        console.log(chalk.cyan('\n  [DRY RUN] No changes made'));
      }
      return;
    }

    try {
      await withExtensionsConfigTransactionAsync(projectRoot, async (transaction) => {
        if (!transaction.loaded.exists || !transaction.loaded.valid) {
          throw new ExtensionsConfigTransactionError(`The project configuration at ${configPath} is no longer valid. Repair it and retry the upgrade.`);
        }
        const currentConfig = transaction.loaded.config;
        const currentLookup = findLinkedRecord(currentConfig, modules, module.fullName);
        if (!currentLookup.ok || currentLookup.record.version !== currentVersion) {
          throw new ExtensionsConfigTransactionError(`The linked record in ${configPath} changed during upgrade. Review the current version and retry.`);
        }
        const previousContents = transaction.initialContents;
        if (previousContents === undefined) {
          throw new ExtensionsConfigTransactionError(`Could not safely read ${configPath}. Review the manifest and retry the upgrade.`);
        }

        currentConfig.modules[currentLookup.index] = {
          ...currentConfig.modules[currentLookup.index],
          version: latestVersion,
          upgradedAt: new Date().toISOString()
        };
        const attemptedContents = JSON.stringify(currentConfig, null, 2);
        transaction.commit(currentConfig);

        const persistedConfig = loadExtensionsConfig(projectRoot);
        const persistedRecord = persistedConfig.valid
          ? findLinkedRecord(persistedConfig.config, modules, module.fullName)
          : { ok: false as const, error: 'manifest readback was invalid' };
        if (!persistedConfig.exists || !persistedConfig.valid || !persistedRecord.ok || persistedRecord.record.version !== latestVersion) {
          const restored = transaction.restoreIfCurrent(attemptedContents, previousContents);
          throw new ExtensionsConfigTransactionError(restored
            ? `Could not verify the upgrade in ${configPath}; the previous configuration was restored. Review the file and retry.`
            : `Could not verify the upgrade in ${configPath}; current configuration was preserved. Inspect it before retrying.`);
        }
      });
    } catch (error) {
      const detail = error instanceof ExtensionsConfigTransactionError
        ? error.message
        : `Could not safely update ${configPath}. Review the current configuration and retry.`;
      emitFailure('Upgrade not applied; review the project configuration before retrying.', json, {
        module: module.fullName,
        currentVersion,
        targetVersion: latestVersion,
        manifestPath: configPath,
        writeError: detail
      });
      return;
    }

    if (json) {
      console.log(JSON.stringify({
        success: true,
        persisted: true,
        module: module.fullName,
        previousVersion: currentVersion,
        currentVersion,
        newVersion: latestVersion,
        latestVersion,
        breaking: latestResult.metadata.breaking,
        deprecated: latestResult.metadata.deprecated,
        configUpdated: true,
        compatibility
      }, null, 2));
      return;
    }

    console.log(chalk.green(`\n✓ Successfully upgraded ${module.fullName}`));
    console.log(chalk.gray(`  ${currentVersion} → ${latestVersion}`));
    console.log(chalk.cyan('  📌 Config updated and verified'));
    console.log(chalk.gray('\nNext steps:'));
    console.log(chalk.gray('  - Review breaking changes if any'));
    console.log(chalk.gray('  - Test your project with the new version'));
    console.log(chalk.gray(`  - Run: augx show ${module.fullName} to see details`));
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('process.exit(')) {
      throw error;
    }

    const detail = error instanceof ExtensionsConfigTransactionError
      ? error.message
      : 'The module could not be upgraded safely. Review the project configuration and retry.';
    if (json) {
      console.log(JSON.stringify({ error: detail }, null, 2));
    } else {
      console.error(chalk.red('Error upgrading module:'), detail);
    }
    process.exit(1);
  }
}
