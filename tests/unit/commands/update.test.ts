import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'fs/promises';
import { spawnCommandSync } from '@cli/utils/process';
import { join, resolve } from 'path';
import { updateCommand } from '@cli/commands/update';
import { TestEnvironment, type TestProject } from '../../helpers/test-env';

const testState = vi.hoisted(() => ({
  packageJsonVersion: '1.0.0'
}));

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

vi.mock('@cli/utils/process', () => ({
  spawnCommandSync: vi.fn()
}));

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');

  return {
    ...actual,
    readFileSync: ((filePath: any, ...args: any[]) => {
      const normalizedPath = String(filePath).replace(/\\/g, '/');

      if (normalizedPath.endsWith('/package.json')) {
        return JSON.stringify({ version: testState.packageJsonVersion });
      }

      return actual.readFileSync(filePath as any, ...(args as [any]));
    }) as typeof actual.readFileSync
  };
});

describe('updateCommand', () => {
  const repoRoot = resolve(__dirname, '../../../');
  const modulesRoot = join(repoRoot, 'augment-extensions', 'coding-standards');
  const createdModulePaths: string[] = [];

  let testEnv: TestEnvironment;
  let originalCwd: string;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let exitSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    originalCwd = process.cwd();
    testEnv = new TestEnvironment();
    await testEnv.setup();

    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`process.exit(${code ?? 0})`);
    }) as never);

    testState.packageJsonVersion = '1.0.0';
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    vi.restoreAllMocks();

    while (createdModulePaths.length > 0) {
      const modulePath = createdModulePaths.pop();
      if (modulePath) {
        await rm(modulePath, { recursive: true, force: true });
      }
    }

    await testEnv.cleanup();
  });

  function readOutput(): string {
    return [...consoleLogSpy.mock.calls, ...consoleErrorSpy.mock.calls]
      .flat()
      .map((value) => String(value))
      .join('\n');
  }

  async function createModuleFixture(
    moduleSlug: string,
    latestVersion: string,
    description: string
  ): Promise<string> {
    const modulePath = join(modulesRoot, moduleSlug);
    if (fs.existsSync(modulePath)) {
      throw new Error(`Refusing to replace existing module fixture: ${modulePath}`);
    }
    createdModulePaths.push(modulePath);

    await mkdir(modulePath, { recursive: true });
    await writeFile(
      join(modulePath, 'module.json'),
      JSON.stringify({
        name: moduleSlug,
        version: latestVersion,
        displayName: moduleSlug.replace(/-/g, ' '),
        description,
        type: 'coding-standards'
      }, null, 2)
    );

    return modulePath;
  }

  async function createProjectFixture(
    moduleSlug: string,
    currentVersion: string,
    currentDescription: string
  ): Promise<TestProject> {
    const project = await testEnv.createProject();
    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    config.modules.push({
      name: `coding-standards/${moduleSlug}`,
      version: currentVersion,
      type: 'coding-standards',
      description: currentDescription
    });
    await writeFile(project.configPath, JSON.stringify(config, null, 2));
    process.chdir(project.path);
    return project;
  }

  async function writeProjectModules(project: TestProject, modules: unknown[]): Promise<void> {
    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    config.modules = modules;
    await writeFile(project.configPath, JSON.stringify(config, null, 2));
  }

  it('updates an ordinary three-part version without changing the current flow', async () => {
    const moduleSlug = 'plain-update';
    const currentVersion = '1.2.3';
    const latestVersion = '1.2.4';
    const currentDescription = 'Current plain module description';
    const latestDescription = 'Latest plain module description';

    await createModuleFixture(moduleSlug, latestVersion, latestDescription);
    const project = await createProjectFixture(moduleSlug, currentVersion, currentDescription);

    await updateCommand({});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules[0].version).toBe(latestVersion);
    expect(config.modules[0].description).toBe(latestDescription);
    expect(readOutput()).toContain(
      `✓ coding-standards/${moduleSlug}: Updated ${currentVersion} → ${latestVersion}`
    );
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Up to date: 0');
  });

  it('orders prerelease versions below their release version', async () => {
    const moduleSlug = 'prerelease-release';
    const currentVersion = '1.0.0-alpha.1';
    const latestVersion = '1.0.0';
    const currentDescription = 'Current prerelease description';
    const latestDescription = 'Release description';

    await createModuleFixture(moduleSlug, latestVersion, latestDescription);
    const project = await createProjectFixture(moduleSlug, currentVersion, currentDescription);

    await updateCommand({});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules[0].version).toBe(latestVersion);
    expect(config.modules[0].description).toBe(latestDescription);
    expect(readOutput()).toContain(
      `✓ coding-standards/${moduleSlug}: Updated ${currentVersion} → ${latestVersion}`
    );
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Up to date: 0');
  });

  it('treats build metadata as semver-equivalent', async () => {
    const moduleSlug = 'build-metadata';
    const currentVersion = '1.0.0+build.1';
    const latestVersion = '1.0.0+build.2';
    const currentDescription = 'Current build metadata description';
    const latestDescription = 'Latest build metadata description';

    await createModuleFixture(moduleSlug, latestVersion, latestDescription);
    const project = await createProjectFixture(moduleSlug, currentVersion, currentDescription);

    await updateCommand({});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules[0].version).toBe(currentVersion);
    expect(config.modules[0].description).toBe(currentDescription);
    expect(readOutput()).toContain(
      `○ coding-standards/${moduleSlug}: Already up to date (v${currentVersion})`
    );
    expect(readOutput()).toContain('Updated: 0');
    expect(readOutput()).toContain('Up to date: 1');
  });

  it('orders mixed-digit prerelease identifiers numerically', async () => {
    const moduleSlug = 'mixed-digit-prerelease';
    const currentVersion = '1.0.0-rc.2';
    const latestVersion = '1.0.0-rc.10';
    const currentDescription = 'Current mixed-digit description';
    const latestDescription = 'Latest mixed-digit description';

    await createModuleFixture(moduleSlug, latestVersion, latestDescription);
    const project = await createProjectFixture(moduleSlug, currentVersion, currentDescription);

    await updateCommand({});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules[0].version).toBe(latestVersion);
    expect(config.modules[0].description).toBe(latestDescription);
    expect(readOutput()).toContain(
      `✓ coding-standards/${moduleSlug}: Updated ${currentVersion} → ${latestVersion}`
    );
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Up to date: 0');
  });

  it('skips pinned modules in bulk, updates unpinned modules, and leaves no-op bytes stable', async () => {
    const suffix = `${process.pid}-${Date.now()}`;
    const pinnedSlug = `bulk-pinned-${suffix}`;
    const unpinnedSlug = `bulk-unpinned-${suffix}`;
    await createModuleFixture(pinnedSlug, '2.0.0', 'Latest pinned module description');
    await createModuleFixture(unpinnedSlug, '2.0.0', 'Latest unpinned module description');

    const project = await testEnv.createProject();
    const pinnedRecord = {
      name: `coding-standards/${pinnedSlug}`,
      version: '1.0.0',
      type: 'coding-standards',
      description: 'Pinned module description',
      pinnedAt: 'keep-this-pin',
      custom: { owner: 'project', retained: true }
    };
    const unpinnedRecord = {
      name: `coding-standards/${unpinnedSlug}`,
      version: '1.0.0',
      type: 'coding-standards',
      description: 'Old unpinned description',
      custom: 'keep-this-property'
    };
    await writeProjectModules(project, [pinnedRecord, unpinnedRecord]);
    process.chdir(project.path);

    await updateCommand({});

    const updatedConfig = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(updatedConfig.modules[0]).toEqual(pinnedRecord);
    expect(updatedConfig.modules[1]).toMatchObject({
      name: `coding-standards/${unpinnedSlug}`,
      version: '2.0.0',
      description: 'Latest unpinned module description',
      custom: 'keep-this-property'
    });
    expect(readOutput()).toContain(
      'Skipped pinned module; use an explicit version-selection command to change it.'
    );
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Skipped pinned: 1');

    const afterUpdate = await readFile(project.configPath, 'utf-8');
    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();
    await updateCommand({});

    expect(await readFile(project.configPath, 'utf-8')).toBe(afterUpdate);
    expect(readOutput()).toContain('Updated: 0');
    expect(readOutput()).toContain('Up to date: 1');
    expect(readOutput()).toContain('Skipped pinned: 1');
  });

  it('skips a pinned selection when targeted by its short-name alias and the pinned version is unavailable', async () => {
    const moduleSlug = `targeted-pin-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '2.0.0', 'Latest targeted module description');

    const project = await testEnv.createProject();
    const pinnedRecord = {
      name: `coding-standards/${moduleSlug}`,
      version: '1.0.0',
      type: 'coding-standards',
      description: 'Selected older version',
      pinnedAt: 'keep-even-without-local-version',
      custom: ['retain', 'order']
    };
    await writeProjectModules(project, [pinnedRecord]);
    process.chdir(project.path);

    await updateCommand({ module: moduleSlug });

    expect(JSON.parse(await readFile(project.configPath, 'utf-8')).modules[0]).toEqual(pinnedRecord);
    expect(readOutput()).toContain(
      'Skipped pinned module; use an explicit version-selection command to change it.'
    );
    expect(readOutput()).toContain('Skipped pinned: 1');
    expect(readOutput()).toContain('Updated: 0');
  });

  it('rejects malformed module records before writing any eligible update', async () => {
    const moduleSlug = `malformed-record-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '2.0.0', 'Latest module description');

    const project = await testEnv.createProject();
    await writeProjectModules(project, [
      {
        name: `coding-standards/${moduleSlug}`,
        version: '1.0.0',
        type: 'coding-standards',
        description: 'Old module description'
      },
      { name: '', version: '1.0.0' }
    ]);
    const originalManifest = await readFile(project.configPath, 'utf-8');
    const renameSpy = vi.spyOn(fs, 'renameSync');
    process.chdir(project.path);

    await expect(updateCommand({})).rejects.toThrow('process.exit(1)');

    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(renameSpy).not.toHaveBeenCalled();
    expect(readOutput()).toContain('Invalid module record');
    expect(readOutput()).not.toContain('Updated:');
  });

  it('preserves the original manifest and reports no update when persistence fails', async () => {
    const moduleSlug = `write-failure-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '2.0.0', 'Latest module description');

    const project = await testEnv.createProject();
    await writeProjectModules(project, [{
      name: `coding-standards/${moduleSlug}`,
      version: '1.0.0',
      type: 'coding-standards',
      description: 'Old module description'
    }]);
    const originalManifest = await readFile(project.configPath, 'utf-8');
    const renameSpy = vi.spyOn(fs, 'renameSync').mockImplementationOnce(() => {
      throw new Error('permission denied');
    });
    process.chdir(project.path);

    await expect(updateCommand({})).rejects.toThrow('process.exit(1)');

    expect(renameSpy).toHaveBeenCalledTimes(1);
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(await readdir(project.augmentDir)).toEqual(['extensions.json']);
    expect(readOutput()).toContain('Failed to save module updates; the existing manifest was preserved.');
    expect(readOutput()).not.toContain(`✓ coding-standards/${moduleSlug}: Updated`);
    expect(readOutput()).not.toContain('Updated:');
  });

  it('does not report success for a source with an unavailable version', async () => {
    const moduleSlug = `invalid-source-version-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, 'not-a-semver', 'Malformed source version');

    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Old module description');
    const originalManifest = await readFile(project.configPath, 'utf-8');

    await updateCommand({});

    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(readOutput()).toContain('Errors: 1');
    expect(readOutput()).not.toContain('Updated: 1');
  });

  it('keeps the CLI update path on the existing semver branch', async () => {
    testState.packageJsonVersion = '1.0.0+build.1';
    vi.mocked(spawnCommandSync).mockReturnValue({
      status: 0, stdout: '1.0.0+build.2', stderr: '', signal: null, pid: 0, output: []
    });

    await updateCommand({ cli: true });

    expect(spawnCommandSync).toHaveBeenCalledTimes(1);
    expect(spawnCommandSync).toHaveBeenCalledWith(
      'npm', ['view', '@mytechtoday/augment-extensions', 'version'], { encoding: 'utf-8' }
    );
    expect(readOutput()).toContain('CLI is already up to date (v1.0.0+build.1)');
  });
});
