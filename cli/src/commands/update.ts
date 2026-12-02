import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import * as semver from 'semver';
import { compareSemanticVersions, findModule } from '../utils/module-system';
import { resolveExtensionsProjectRoot } from '../utils/extensions-config';
import { spawnCommandSync } from '../utils/process';

interface UpdateOptions {
  module?: string;
  cli?: boolean;
  all?: boolean;
}

interface LinkedModule {
  name: string;
  version: string;
  type?: string;
  description?: string;
  pinnedAt?: string;
  [key: string]: unknown;
}

type ModuleUpdateResult =
  | { status: 'updated'; module: LinkedModule; previousVersion: string; latestVersion: string }
  | { status: 'up-to-date'; module: LinkedModule; message: string }
  | { status: 'skipped-pinned'; module: LinkedModule }
  | { status: 'error'; module: LinkedModule; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getValidatedModules(config: Record<string, unknown>): LinkedModule[] {
  if (config.modules === undefined) {
    return [];
  }

  if (!Array.isArray(config.modules)) {
    throw new Error('Invalid extensions manifest: "modules" must be an array.');
  }

  const names = new Set<string>();
  const modules = config.modules as unknown[];

  for (const [index, value] of modules.entries()) {
    const recordNumber = index + 1;
    if (!isRecord(value)) {
      throw new Error(`Invalid module record ${recordNumber}: expected an object.`);
    }

    if (typeof value.name !== 'string' || value.name.trim() === '') {
      throw new Error(`Invalid module record ${recordNumber}: name must be a nonempty string.`);
    }

    if (typeof value.version !== 'string' || semver.valid(value.version) === null) {
      throw new Error(`Invalid module record ${recordNumber}: version must be a valid semantic version.`);
    }

    if (
      Object.prototype.hasOwnProperty.call(value, 'pinnedAt') &&
      (typeof value.pinnedAt !== 'string' || value.pinnedAt.trim() === '')
    ) {
      throw new Error(`Invalid module record ${recordNumber}: pinnedAt must be a nonempty string when present.`);
    }

    if (names.has(value.name)) {
      throw new Error(`Invalid module record ${recordNumber}: duplicate module name "${value.name}".`);
    }

    names.add(value.name);
  }

  return modules as LinkedModule[];
}

function writeConfigAtomically(configPath: string, contents: string): void {
  const temporaryDirectory = fs.mkdtempSync(path.join(path.dirname(configPath), '.extensions-update-'));
  const temporaryPath = path.join(temporaryDirectory, path.basename(configPath));

  try {
    fs.writeFileSync(temporaryPath, contents, 'utf-8');
    fs.renameSync(temporaryPath, configPath);
  } catch (error) {
    try {
      fs.rmSync(temporaryDirectory, { recursive: true, force: true });
    } catch {
      // Keep the original manifest intact even if temporary-file cleanup also fails.
    }
    throw error;
  }

  try {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
  } catch {
    // The manifest is already committed; a leftover empty temporary directory is harmless.
  }
}

export async function updateCommand(options: UpdateOptions): Promise<void> {
  try {
    // If --cli flag is set, update the CLI itself
    if (options.cli || options.all) {
      await updateCLI();
      if (options.cli && !options.all) {
        return; // Only update CLI, not modules
      }
    }

    // Update modules
    console.log(chalk.blue('\n🔄 Updating modules...\n'));

    // Load extensions config
    const projectRoot = resolveExtensionsProjectRoot();
    const configPath = path.join(projectRoot, '.augment', 'extensions.json');

    if (!fs.existsSync(configPath)) {
      console.error(chalk.red('Augment Extensions not initialized. Run: augx init'));
      process.exit(1);
    }

    const parsedConfig: unknown = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    if (!isRecord(parsedConfig)) {
      throw new Error('Invalid extensions manifest: expected a JSON object.');
    }

    const config = parsedConfig;
    const linkedModules = getValidatedModules(config);

    const resolvedModuleName = options.module
      ? (findModule(options.module)?.fullName || options.module)
      : undefined;

    if (linkedModules.length === 0) {
      console.log(chalk.yellow('No modules linked. Use "augx link <module>" to link modules.'));
      return;
    }

    const modulesToUpdate = resolvedModuleName
      ? linkedModules.filter((m) => m.name === resolvedModuleName)
      : linkedModules;

    if (modulesToUpdate.length === 0) {
      console.error(chalk.red(`Module not found: ${options.module}`));
      process.exit(1);
    }

    let upToDateCount = 0;
    let skippedPinnedCount = 0;
    let errorCount = 0;
    const updates: Extract<ModuleUpdateResult, { status: 'updated' }>[] = [];

    for (const linkedModule of modulesToUpdate) {
      const result = await updateModule(linkedModule);

      switch (result.status) {
        case 'updated':
          updates.push(result);
          break;
        case 'up-to-date':
          upToDateCount++;
          console.log(result.message);
          break;
        case 'skipped-pinned':
          skippedPinnedCount++;
          console.log(chalk.yellow(
            `↷ ${result.module.name}: Skipped pinned module; use an explicit version-selection command to change it.`
          ));
          break;
        case 'error':
          errorCount++;
          console.log(chalk.red(`✗ ${result.module.name}: ${result.message}`));
          break;
      }
    }

    if (updates.length > 0) {
      try {
        writeConfigAtomically(configPath, JSON.stringify(config, null, 2));
      } catch (error) {
        console.error(chalk.red('✗ Failed to save module updates; the existing manifest was preserved.'));
        throw error;
      }

      for (const update of updates) {
        console.log(chalk.green(
          `✓ ${update.module.name}: Updated ${update.previousVersion} → ${update.latestVersion}`
        ));
      }
    }

    console.log(chalk.bold.green('\n✨ Update complete!\n'));
    console.log(chalk.gray(`Updated: ${updates.length}`));
    console.log(chalk.gray(`Up to date: ${upToDateCount}`));
    console.log(chalk.gray(`Skipped pinned: ${skippedPinnedCount}`));
    if (errorCount > 0) {
      console.log(chalk.red(`Errors: ${errorCount}`));
    }
    console.log();

  } catch (error) {
    console.error(chalk.red('Error updating:'), error);
    process.exit(1);
  }
}

async function updateCLI(): Promise<void> {
  try {
    console.log(chalk.blue('\n🔄 Updating CLI...\n'));

    // Get current version from package.json
    const packageJsonPath = path.join(__dirname, '../../../package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const currentVersion = packageJson.version;

    console.log(chalk.gray(`Current version: ${currentVersion}`));

    // Check npm registry for latest version
    console.log(chalk.gray('Checking npm registry for latest version...'));

    let latestVersion: string;
    try {
      const npmViewResult = spawnCommandSync(
        'npm',
        ['view', '@mytechtoday/augment-extensions', 'version'],
        { encoding: 'utf-8' }
      );
      if (npmViewResult.error) throw npmViewResult.error;
      if (npmViewResult.status !== 0 || typeof npmViewResult.stdout !== 'string') {
        throw new Error(`npm view exited with status ${npmViewResult.status}`);
      }
      const npmViewOutput = npmViewResult.stdout.trim();
      latestVersion = npmViewOutput;
    } catch (error) {
      console.error(chalk.red('✗ Failed to check npm registry'));
      console.error(chalk.gray('Make sure you have internet connection and npm is configured correctly'));
      throw error;
    }

    console.log(chalk.gray(`Latest version: ${latestVersion}`));

    // Compare versions
    if (semver.eq(currentVersion, latestVersion)) {
      console.log(chalk.green(`\n✓ CLI is already up to date (v${currentVersion})\n`));
      return;
    }

    if (semver.gt(currentVersion, latestVersion)) {
      console.log(chalk.yellow(`\n⚠ Current version (${currentVersion}) is newer than npm registry (${latestVersion})\n`));
      return;
    }

    // Update available
    console.log(chalk.cyan(`\n📦 Update available: ${currentVersion} → ${latestVersion}\n`));
    console.log(chalk.gray('Installing update...'));

    try {
      const npmInstallResult = spawnCommandSync(
        'npm',
        ['install', '-g', '@mytechtoday/augment-extensions@latest'],
        {
          stdio: 'inherit'
        }
      );
      if (npmInstallResult.error) throw npmInstallResult.error;
      if (npmInstallResult.status !== 0) {
        throw new Error(`npm install exited with status ${npmInstallResult.status}`);
      }

      console.log(chalk.bold.green(`\n✨ CLI updated successfully to v${latestVersion}!\n`));
      console.log(chalk.gray('You may need to restart your terminal for changes to take effect.\n'));
    } catch (error) {
      console.error(chalk.red('\n✗ Failed to update CLI'));
      console.error(chalk.gray('You may need to run with elevated permissions (sudo/administrator)'));
      console.error(chalk.gray('Or try: npm install -g @mytechtoday/augment-extensions@latest'));
      throw error;
    }

  } catch (error) {
    console.error(chalk.red('Error updating CLI:'), error);
    process.exit(1);
  }
}

async function updateModule(linkedModule: LinkedModule): Promise<ModuleUpdateResult> {
  if (linkedModule.pinnedAt !== undefined) {
    return { status: 'skipped-pinned', module: linkedModule };
  }

  try {
    const modulesDir = path.join(__dirname, '../../../augment-extensions');
    const modulePath = path.join(modulesDir, linkedModule.name);
    const moduleJsonPath = path.join(modulePath, 'module.json');

    if (!fs.existsSync(moduleJsonPath)) {
      return { status: 'error', module: linkedModule, message: 'Module not found' };
    }

    const moduleData: unknown = JSON.parse(fs.readFileSync(moduleJsonPath, 'utf-8'));
    if (!isRecord(moduleData) || typeof moduleData.version !== 'string' || semver.valid(moduleData.version) === null) {
      return {
        status: 'error',
        module: linkedModule,
        message: 'Local module source version is unavailable or invalid'
      };
    }

    const latestVersion = moduleData.version;
    const currentVersion = linkedModule.version;

    const comparison = compareSemanticVersions(latestVersion, currentVersion);

    if (comparison === 0) {
      return {
        status: 'up-to-date',
        module: linkedModule,
        message: chalk.gray(`○ ${linkedModule.name}: Already up to date (v${currentVersion})`)
      };
    }

    // Check if it's a newer version
    if (comparison > 0) {
      linkedModule.version = latestVersion;
      if (typeof moduleData.description === 'string') {
        linkedModule.description = moduleData.description;
      }

      return {
        status: 'updated',
        module: linkedModule,
        previousVersion: currentVersion,
        latestVersion
      };
    } else {
      return {
        status: 'up-to-date',
        module: linkedModule,
        message: chalk.yellow(
          `⚠ ${linkedModule.name}: Current version (${currentVersion}) is newer than available (${latestVersion})`
        )
      };
    }

  } catch (error) {
    return {
      status: 'error',
      module: linkedModule,
      message: `Error updating - ${error}`
    };
  }
}

