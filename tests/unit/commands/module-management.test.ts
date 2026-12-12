import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { join } from 'path';
import { readFile, writeFile } from 'fs/promises';
import { existsSync, readFileSync, readdirSync } from 'fs';
import { TestEnvironment } from '../../helpers/test-env';
import { ModuleLoader } from '@cli/core/module-loader';
import { CompatibilityChecker } from '@cli/core/compatibility-checker';
import {
  createCommand,
  pinCommand,
  checkUpdatesCommand,
  diffCommand
} from '@cli/commands/module-management';
import { useCommand } from '@cli/commands/use';
import { upgradeCommand } from '@cli/commands/upgrade';
import { versionInfoCommand } from '@cli/commands/version-info';
import * as extensionsConfig from '@cli/utils/extensions-config';
import { validateModuleStructure, getModulesDir, discoverModules, findModule } from '@cli/utils/module-system';

vi.mock('chalk', () => {
  const identity = (value: string) => value;
  const bold = Object.assign((value: string) => value, {
    blue: identity,
    cyan: identity,
    green: identity,
    red: identity,
    gray: identity,
    yellow: identity,
    magenta: identity
  });

  return {
    default: {
      blue: identity,
      cyan: identity,
      green: identity,
      red: identity,
      gray: identity,
      yellow: identity,
      magenta: identity,
      bold
    },
    blue: identity,
    cyan: identity,
    green: identity,
    red: identity,
    gray: identity,
    yellow: identity,
    magenta: identity,
    bold
  };
});

vi.mock('@cli/utils/module-system', async () => {
  const actual = await vi.importActual<typeof import('@cli/utils/module-system')>('@cli/utils/module-system');
  return {
    ...actual,
    discoverModules: vi.fn(),
    findModule: vi.fn(),
    getModulesDir: vi.fn()
  };
});

describe('module management commands', () => {
  let testEnv: TestEnvironment;
  let originalCwd: string;
  let modulesRoot: string;
  let moduleRegistry: Array<{ fullName: string; path: string; metadata: { name: string; version: string; type: string; description: string } }>;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let exitSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    originalCwd = process.cwd();
    testEnv = new TestEnvironment();
    await testEnv.setup();
    modulesRoot = join(testEnv.tempDir, 'modules');
    moduleRegistry = [];

    vi.mocked(getModulesDir).mockReturnValue(modulesRoot);
    vi.mocked(findModule).mockImplementation((moduleName: string) => {
      return (
        moduleRegistry.find((module) =>
          module.fullName === moduleName ||
          module.metadata.name === moduleName ||
          module.fullName.endsWith(`/${moduleName}`)
        ) || null
      );
    });
    vi.mocked(discoverModules).mockImplementation(() => [...moduleRegistry] as any);
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`process.exit(${code ?? 0})`);
    }) as never);
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    vi.restoreAllMocks();
    await testEnv.cleanup();
  });

  function readOutput(): string {
    return [...consoleLogSpy.mock.calls, ...consoleErrorSpy.mock.calls]
      .flat()
      .map((value) => String(value))
      .join('\n');
  }

  async function seedVersionedModule(
    name: string,
    version: string,
    description = `Test module: ${name}`,
    type?: 'coding-standards' | 'domain-rules' | 'workflows' | 'examples'
  ) {
    const module = await testEnv.createModule({ name, version, description, type, withRules: true, withExamples: true });
    await writeFile(join(module.path, 'VERSION'), `${version}\n`);
    await writeFile(
      join(module.path, 'CHANGELOG.md'),
      [
        '# Changelog',
        '',
        `## [${version}] - 2026-09-07`,
        '',
        '### Added',
        '- Initial release.',
        ''
      ].join('\n')
    );
    moduleRegistry.push(module as any);
    return module;
  }

  async function seedVersionedModuleWithCompatibility(
    name: string,
    version: string,
    compatibility: Record<string, unknown>,
    description = `Test module: ${name}`
  ) {
    const module = await seedVersionedModule(name, version, description);
    await writeFile(
      join(module.path, 'metadata.json'),
      JSON.stringify({
        compatibility
      }, null, 2)
    );
    return module;
  }

  function mockLatestModuleVersion(module: Awaited<ReturnType<typeof seedVersionedModule>>, latestVersion: string) {
    return vi.spyOn(ModuleLoader.prototype, 'load').mockImplementation((modulePath, options) => {
      if (options?.version === 'latest') {
        return {
          module: {
            ...module,
            metadata: {
              ...module.metadata,
              version: latestVersion
            }
          } as any,
          version: latestVersion,
          metadata: {
            version: latestVersion,
            deprecated: false,
            breaking: false
          } as any,
          resolution: {
            version: latestVersion,
            path: modulePath,
            strategy: 'latest',
            available: [latestVersion]
          }
        } as any;
      }

      return null;
    });
  }

  function snapshotProjectFiles(projectPath: string): Record<string, string> {
    const snapshot: Record<string, string> = {};

    const visit = (directory: string, prefix = '') => {
      for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
        const absolutePath = join(directory, entry.name);
        if (entry.isDirectory()) {
          visit(absolutePath, relativePath);
        } else if (entry.isFile()) {
          snapshot[relativePath] = readFileSync(absolutePath).toString('base64');
        }
      }
    };

    visit(projectPath);
    return snapshot;
  }

  function lastJsonOutput(): Record<string, any> {
    return JSON.parse(String(consoleLogSpy.mock.calls.at(-1)?.[0] ?? '{}'));
  }

  describe('upgradeCommand project-linked version behavior', () => {
    const upgradeAliases: Array<[string, (module: { fullName: string; metadata: { name: string } }) => string]> = [
      ['canonical ID', (module) => module.fullName],
      ['short name', (module) => module.metadata.name]
    ];

    it.each(upgradeAliases)('uses the linked 1.0.0 version when invoked by %s and targets one canonical record', async (_label, getName) => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-linked-source', '2.0.0');
      const unrelated = await seedVersionedModule('upgrade-unrelated', '0.8.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.settings = { retain: true };
      config.modules.push(
        { name: module.fullName, version: '1.0.0', pinnedAt: 'keep-pin', custom: 'target' },
        { name: unrelated.fullName, version: '0.7.0', pinnedAt: 'other-pin', custom: 'untouched' }
      );
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      const loadSpy = mockLatestModuleVersion(module, '2.0.0');
      await upgradeCommand(getName(module), { json: true });

      const result = lastJsonOutput();
      expect(result).toMatchObject({
        success: true,
        persisted: true,
        module: module.fullName,
        previousVersion: '1.0.0',
        newVersion: '2.0.0',
        configUpdated: true
      });
      const after = JSON.parse(await readFile(project.configPath, 'utf-8'));
      expect(after.settings).toEqual({ retain: true });
      expect(after.modules).toHaveLength(2);
      expect(after.modules[0]).toMatchObject({
        name: module.fullName,
        version: '2.0.0',
        pinnedAt: 'keep-pin',
        custom: 'target',
        upgradedAt: expect.any(String)
      });
      expect(after.modules[1]).toEqual(config.modules[1]);

      const appliedManifest = readFileSync(project.configPath, 'utf-8');
      consoleLogSpy.mockClear();
      await upgradeCommand(getName(module), { json: true });
      expect(lastJsonOutput()).toMatchObject({
        success: true,
        noOp: true,
        currentVersion: '2.0.0',
        latestVersion: '2.0.0',
        configUpdated: false
      });
      expect(readFileSync(project.configPath, 'utf-8')).toBe(appliedManifest);
      loadSpy.mockRestore();
    });

    it('rejects an ambiguous short alias without changing linked records', async () => {
      const project = await testEnv.createProject();
      const first = await seedVersionedModule('duplicate-upgrade-name', '1.0.0');
      await seedVersionedModule('duplicate-upgrade-name', '1.0.0', undefined, 'domain-rules');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: first.fullName, version: '0.9.0' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = readFileSync(project.configPath, 'utf-8');

      await expect(upgradeCommand('duplicate-upgrade-name', { json: true })).rejects.toThrow('process.exit(1)');

      expect(lastJsonOutput().error).toContain('Ambiguous module name');
      expect(lastJsonOutput().matches).toEqual(expect.arrayContaining([
        'coding-standards/duplicate-upgrade-name',
        'domain-rules/duplicate-upgrade-name'
      ]));
      expect(readFileSync(project.configPath, 'utf-8')).toBe(before);
    });

    it.each([
      ['missing', 'Project module manifest is missing'],
      ['malformed', 'Invalid project module manifest'],
      ['unlinked', 'Module is not linked in this project'],
      ['duplicate-record', 'Multiple linked records resolve to'],
      ['invalid-version', 'linked version for']
    ])('fails closed for a %s project selection', async (caseName, expectedMessage) => {
      const project = await testEnv.createProject({ withAugmentDir: caseName !== 'missing' });
      const module = await seedVersionedModule(`upgrade-${caseName}`, '2.0.0');

      if (caseName === 'malformed') {
        await writeFile(project.configPath, '{');
      } else if (caseName === 'duplicate-record' || caseName === 'invalid-version') {
        const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
        if (caseName === 'duplicate-record') {
          config.modules.push(
            { name: module.fullName, version: '1.0.0' },
            { name: module.metadata.name, version: '1.0.0' }
          );
        } else {
          config.modules.push({ name: module.fullName, version: 'latest' });
        }
        await writeFile(project.configPath, JSON.stringify(config, null, 2));
      }

      process.chdir(project.path);
      const before = snapshotProjectFiles(project.path);

      await expect(upgradeCommand(module.fullName, { json: true })).rejects.toThrow('process.exit(1)');

      expect(lastJsonOutput().error).toContain(expectedMessage);
      expect(snapshotProjectFiles(project.path)).toEqual(before);
      if (caseName !== 'missing' && caseName !== 'malformed') {
        expect(lastJsonOutput().error).toContain('augx link');
      }
    });

    it('does not downgrade a linked version newer than the local source', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-ahead', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '3.0.0' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = readFileSync(project.configPath, 'utf-8');
      const loadSpy = mockLatestModuleVersion(module, '2.0.0');

      await upgradeCommand(module.fullName, { json: true });

      expect(lastJsonOutput()).toMatchObject({
        warning: 'Current version is newer than latest',
        currentVersion: '3.0.0',
        latestVersion: '2.0.0',
        configUpdated: false
      });
      expect(readFileSync(project.configPath, 'utf-8')).toBe(before);
      loadSpy.mockRestore();
    });

    it('rejects an unavailable local target without changing the manifest', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-unavailable', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '1.0.0' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = snapshotProjectFiles(project.path);
      const loadSpy = vi.spyOn(ModuleLoader.prototype, 'load').mockReturnValue(null);

      await expect(upgradeCommand(module.fullName, { json: true })).rejects.toThrow('process.exit(1)');

      expect(lastJsonOutput().error).toContain('Unable to resolve a local target version');
      expect(snapshotProjectFiles(project.path)).toEqual(before);
      loadSpy.mockRestore();
    });

    it.each([
      { mode: 'text', json: false },
      { mode: 'JSON', json: true }
    ])('keeps every project file unchanged in $mode dry-run mode', async ({ json }) => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule(`upgrade-dry-run-${json}`, '1.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '1.0.0', pinnedAt: 'retain' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      await writeFile(join(project.path, 'notes.txt'), 'unchanged');
      process.chdir(project.path);
      const before = snapshotProjectFiles(project.path);
      const loadSpy = mockLatestModuleVersion(module, '2.0.0');

      await upgradeCommand(module.fullName, { dryRun: true, json });

      if (json) {
        expect(lastJsonOutput()).toMatchObject({
          dryRun: true,
          persisted: false,
          currentVersion: '1.0.0',
          latestVersion: '2.0.0'
        });
      } else {
        expect(readOutput()).toContain('[DRY RUN] No changes made');
      }
      expect(snapshotProjectFiles(project.path)).toEqual(before);
      loadSpy.mockRestore();
    });

    it('blocks incompatible targets unless force is set', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-incompatible', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '1.0.0' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = readFileSync(project.configPath, 'utf-8');
      const loadSpy = mockLatestModuleVersion(module, '2.0.0');
      const compatibilityChecker = {
        checkCompatibility: vi.fn(() => ({
          compatible: false,
          errors: ['runtime is unsupported'],
          warnings: [],
          deprecations: [],
          details: {}
        }))
      } as unknown as CompatibilityChecker;

      await expect(upgradeCommand(module.fullName, { json: true, compatibilityChecker })).rejects.toThrow('process.exit(1)');
      expect(lastJsonOutput()).toMatchObject({
        error: 'Compatibility checks failed',
        currentVersion: '1.0.0',
        latestVersion: '2.0.0',
        compatibility: expect.objectContaining({ errors: ['runtime is unsupported'] })
      });
      expect(readFileSync(project.configPath, 'utf-8')).toBe(before);

      consoleLogSpy.mockClear();
      await upgradeCommand(module.fullName, { json: true, force: true, compatibilityChecker });
      expect(lastJsonOutput()).toMatchObject({
        success: true,
        persisted: true,
        previousVersion: '1.0.0',
        newVersion: '2.0.0'
      });
      expect(JSON.parse(await readFile(project.configPath, 'utf-8')).modules[0].version).toBe('2.0.0');
      loadSpy.mockRestore();
    });

    it('reports denied writes as failures with current and target versions', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-write-denied', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '1.0.0', pinnedAt: 'keep' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = readFileSync(project.configPath, 'utf-8');
      const loadSpy = mockLatestModuleVersion(module, '2.0.0');
      const runTransaction = extensionsConfig.withExtensionsConfigTransactionAsync;
      const transactionSpy = vi.spyOn(extensionsConfig, 'withExtensionsConfigTransactionAsync')
        .mockImplementationOnce(async (projectRoot, operation) => runTransaction(
          projectRoot,
          transaction => operation({
            ...transaction,
            commit: () => {
              throw new extensionsConfig.ExtensionsConfigTransactionError(
                `Could not save ${project.configPath}; the previous configuration was preserved.`
              );
            }
          })
        ));

      await expect(upgradeCommand(module.fullName, { json: true, force: true })).rejects.toThrow('process.exit(1)');

      expect(lastJsonOutput()).toMatchObject({
        error: 'Upgrade not applied; review the project configuration before retrying.',
        currentVersion: '1.0.0',
        targetVersion: '2.0.0',
        manifestPath: project.configPath,
        writeError: expect.stringContaining('previous configuration was preserved')
      });
      expect(JSON.stringify(lastJsonOutput())).not.toContain('stack');
      expect(readFileSync(project.configPath, 'utf-8')).toBe(before);
      transactionSpy.mockRestore();
      loadSpy.mockRestore();
    });

    it('restores the original manifest bytes after a write that changes the file and then fails', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-write-partial', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({ name: module.fullName, version: '1.0.0', pinnedAt: 'keep' });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);
      const before = readFileSync(project.configPath, 'utf-8');
      const loadSpy = mockLatestModuleVersion(module, '2.0.0');
      const loadConfigNormally = extensionsConfig.loadExtensionsConfig;
      const loadConfigSpy = vi.spyOn(extensionsConfig, 'loadExtensionsConfig')
        .mockImplementationOnce(projectRoot => loadConfigNormally(projectRoot))
        .mockImplementationOnce(() => ({
          exists: true,
          valid: true,
          config: { modules: [] }
        }));

      await expect(upgradeCommand(module.fullName, { json: true })).rejects.toThrow('process.exit(1)');

      expect(lastJsonOutput().error).toBe('Upgrade not applied; review the project configuration before retrying.');
      expect(readFileSync(project.configPath, 'utf-8')).toBe(before);
      expect(JSON.parse(readFileSync(project.configPath, 'utf-8')).modules[0].version).toBe('1.0.0');
      loadConfigSpy.mockRestore();
      loadSpy.mockRestore();
    });
  });

  describe('createCommand', () => {
    it('creates a valid scaffold in the modules root', async () => {
      await createCommand('starter-module', { type: 'coding-standards' });

      const modulePath = join(modulesRoot, 'coding-standards', 'starter-module');
      expect(existsSync(modulePath)).toBe(true);
      expect(existsSync(join(modulePath, 'module.json'))).toBe(true);
      expect(existsSync(join(modulePath, 'metadata.json'))).toBe(true);
      expect(existsSync(join(modulePath, 'VERSION'))).toBe(true);
      expect(existsSync(join(modulePath, 'README.md'))).toBe(true);
      expect(existsSync(join(modulePath, 'CHANGELOG.md'))).toBe(true);
      expect(existsSync(join(modulePath, 'rules', 'starter-rule.md'))).toBe(true);
      expect(validateModuleStructure(modulePath).valid).toBe(true);

      expect(readOutput()).toContain('Creating new module: starter-module');
      expect(readOutput()).toContain('✓ Created module scaffold at coding-standards/starter-module');
    });
  });

  describe('pinCommand', () => {
    it('pins the requested version in the project config', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('pin-target', '2.0.0');
      process.chdir(project.path);

      await pinCommand(module.fullName, '1.2.3');

      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      expect(config.modules).toEqual([
        expect.objectContaining({
          name: module.fullName,
          version: '1.2.3',
          pinnedAt: expect.any(String)
        })
      ]);
      expect(readOutput()).toContain(`Pinning ${module.fullName} to version 1.2.3`);
      expect(readOutput()).toContain(`✓ Pinned ${module.fullName} to v1.2.3`);
    });

    it.each([
      ['malformed', 'not-a-semver'],
      ['range', '^1.2.3'],
      ['dist-tag', 'latest']
    ])('rejects a %s version without changing any manifest bytes', async (_kind, version) => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule(`pin-invalid-${_kind}`, '2.0.0');
      const initialConfig = {
        version: '1.0.0',
        customRoot: { keep: true },
        modules: [{
          name: 'coding-standards/existing',
          version: '1.2.3',
          pinnedAt: 'existing-pin',
          customModule: { keep: true }
        }]
      };
      const originalBytes = JSON.stringify(initialConfig, null, 2);
      await writeFile(project.configPath, originalBytes);
      process.chdir(project.path);

      await expect(pinCommand(module.fullName, version)).rejects.toThrow('process.exit(1)');

      expect(exitSpy).toHaveBeenCalledWith(1);
      expect(await readFile(project.configPath, 'utf-8')).toBe(originalBytes);
      expect(readOutput()).toContain('Error pinning module:');
      expect(readOutput()).not.toContain(`✓ Pinned ${module.fullName}`);
    });

    it('accepts an exact prerelease semantic version', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('pin-prerelease-target', '2.0.0');
      process.chdir(project.path);

      await pinCommand(module.fullName, '1.2.3-beta.1');

      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      expect(config.modules[0]).toEqual(expect.objectContaining({
        name: module.fullName,
        version: '1.2.3-beta.1',
        pinnedAt: expect.any(String)
      }));
      expect(readOutput()).toContain(`✓ Pinned ${module.fullName} to v1.2.3-beta.1`);
    });

    it('fails without reporting a saved pin when the config is malformed', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('pin-malformed-target', '2.0.0');
      const originalBytes = '{"version":"1.0.0","modules":[broken';
      await writeFile(project.configPath, originalBytes);
      process.chdir(project.path);

      await expect(pinCommand(module.fullName, '1.2.3')).rejects.toThrow('process.exit(1)');

      expect(exitSpy).toHaveBeenCalledWith(1);
      expect(await readFile(project.configPath, 'utf-8')).toBe(originalBytes);
      expect(readOutput()).toContain('Error pinning module:');
      expect(readOutput()).not.toContain(`✓ Pinned ${module.fullName}`);
    });
  });

  describe('checkUpdatesCommand', () => {
    it('reports available updates and exits non-zero', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('updates-target', '2.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({
        name: module.fullName,
        version: '1.0.0',
        type: module.metadata.type,
        description: module.metadata.description
      });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      await expect(checkUpdatesCommand()).rejects.toThrow('process.exit(1)');
      expect(readOutput()).toContain('Checking for updates...');
      expect(readOutput()).toContain(`Update available 1.0.0 → 2.0.0`);
      expect(readOutput()).toContain('Updates available: 1');
    });
  });

  describe('diffCommand', () => {
    it('shows current vs latest details for a linked module', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('diff-target', '2.0.0', 'Updated module description');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({
        name: module.fullName,
        version: '1.0.0',
        type: module.metadata.type,
        description: 'Original module description'
      });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      await diffCommand(module.fullName);

      expect(readOutput()).toContain(`Showing diff for: ${module.fullName}`);
      expect(readOutput()).toContain('Current vs Latest');
      expect(readOutput()).toContain('Current: 1.0.0');
      expect(readOutput()).toContain('Latest:  2.0.0');
      expect(readOutput()).toContain('Description');
      expect(readOutput()).toContain('Latest Changes');
      expect(readOutput()).toContain('Initial release.');
    });
  });

  describe('Nearby command smoke tests', () => {
    it('keeps useCommand pinning behavior intact', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('use-target', '2.0.0');
      process.chdir(project.path);

      await useCommand(module.fullName, { version: '2.0.0', pin: true });

      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      expect(config.modules[0]).toEqual(
        expect.objectContaining({
          name: module.fullName,
          version: '2.0.0',
          pinnedAt: expect.any(String)
        })
      );
    });

    it('fails without reporting a saved pin when --pin sees malformed config', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('use-malformed-target', '2.0.0');
      const originalBytes = '{"version":"1.0.0","modules":[broken';
      await writeFile(project.configPath, originalBytes);
      process.chdir(project.path);

      await expect(useCommand(module.fullName, { version: '2.0.0', pin: true }))
        .rejects.toThrow('process.exit(1)');

      expect(exitSpy).toHaveBeenCalledWith(1);
      expect(await readFile(project.configPath, 'utf-8')).toBe(originalBytes);
      expect(readOutput()).toContain('Error using module:');
      expect(readOutput()).not.toContain('Successfully loaded');
      expect(readOutput()).not.toContain('Version pinned to config');
    });

    it('keeps upgradeCommand dry-run behavior intact', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('upgrade-target', '1.0.0');
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({
        name: module.fullName,
        version: '1.0.0',
        type: module.metadata.type,
        description: module.metadata.description
      });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      const latestVersion = '2.0.0';
      const loadSpy = mockLatestModuleVersion(module, latestVersion);

      await upgradeCommand(module.fullName, { dryRun: true });
      loadSpy.mockRestore();

      const configAfter = JSON.parse(await readFile(project.configPath, 'utf-8'));
      expect(configAfter.modules[0].version).toBe('1.0.0');
      expect(readOutput()).toContain('[DRY RUN] No changes made');
    });

    it('blocks JSON upgrade output when the Augment runtime cannot be determined', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModuleWithCompatibility('upgrade-unknown-augment', '1.0.0', {
        augmentMinVersion: '1.0.0'
      });
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({
        name: module.fullName,
        version: '1.0.0',
        type: module.metadata.type,
        description: module.metadata.description
      });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      const loadSpy = mockLatestModuleVersion(module, '2.0.0');

      await expect(upgradeCommand(module.fullName, { json: true, dryRun: true })).rejects.toThrow('process.exit(1)');
      loadSpy.mockRestore();

      expect(readOutput()).toContain('Compatibility checks failed');
      expect(readOutput()).toContain('Unable to determine current Augment version; compatibility cannot be verified');
    });

    it('keeps upgradeCommand warning style for other incompatibilities', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModuleWithCompatibility('upgrade-ts-warning', '1.0.0', {
        augmentMinVersion: '1.0.0',
        typescriptMinVersion: '999.0.0'
      });
      const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
      config.modules.push({
        name: module.fullName,
        version: '1.0.0',
        type: module.metadata.type,
        description: module.metadata.description
      });
      await writeFile(project.configPath, JSON.stringify(config, null, 2));
      process.chdir(project.path);

      const loadSpy = mockLatestModuleVersion(module, '2.0.0');

      await upgradeCommand(module.fullName, {
        dryRun: true,
        compatibilityChecker: new CompatibilityChecker({ augmentVersion: '1.0.0' })
      });
      loadSpy.mockRestore();

      expect(readOutput()).toContain('Compatibility Warnings:');
      expect(readOutput()).toContain('TypeScript');
      expect(readOutput()).not.toContain('Compatibility Errors:');
    });

    it('keeps versionInfoCommand option flags intact', async () => {
      const project = await testEnv.createProject();
      const module = await seedVersionedModule('version-info-target', '2.0.0');
      process.chdir(project.path);

      await versionInfoCommand(module.fullName, {
        json: true,
        changelog: false,
        compatibility: false
      });

      const json = JSON.parse(String(consoleLogSpy.mock.calls[0]?.[0] ?? '{}'));
      expect(json.module).toBe(module.fullName);
      expect(json.version).toBe('2.0.0');
      expect(json.compatibility).toBeNull();
      expect(json.changelog).toBeNull();
    });
  });
});
