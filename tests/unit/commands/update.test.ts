import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHash } from 'crypto';
import * as fs from 'fs';
import { mkdir, readFile, readdir, rm, writeFile } from 'fs/promises';
import { spawnCommandSync } from '@cli/utils/process';
import { join, relative, resolve, sep } from 'path';
import { updateCommand } from '@cli/commands/update';
import { pinCommand } from '@cli/commands/module-management';
import { resolveSingleModule } from '@cli/lib/module-resolver';
import { mirrorModule } from '@cli/lib/mirror-runner';
import { TestEnvironment, type TestProject } from '../../helpers/test-env';

const testState = vi.hoisted(() => ({
  packageJsonVersion: '1.0.0',
  failConfigWrite: false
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
    }) as typeof actual.readFileSync,
    writeFileSync: ((filePath: any, ...args: any[]) => {
      const normalizedPath = String(filePath).replace(/\\/g, '/');
      if (
        testState.failConfigWrite &&
        normalizedPath.includes('/.extensions-config-') &&
        normalizedPath.endsWith('/extensions.json')
      ) {
        actual.writeFileSync(filePath, '{"partial":', 'utf-8');
        throw new Error('simulated partial temporary write failure');
      }
      return actual.writeFileSync(filePath, ...args);
    }) as typeof actual.writeFileSync
  };
});

describe('updateCommand', () => {
  const repoRoot = resolve(__dirname, '../../../');
  const modulesRoot = join(repoRoot, 'augment-extensions', 'coding-standards');
  const createdModulePaths: string[] = [];

  let testEnv: TestEnvironment;
  let originalCwd: string;
  let originalExitCode: number | undefined;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;
  let exitSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    originalCwd = process.cwd();
    originalExitCode = process.exitCode;
    process.exitCode = undefined;
    testEnv = new TestEnvironment();
    await testEnv.setup();

    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    exitSpy = vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`process.exit(${code ?? 0})`);
    }) as never);

    testState.packageJsonVersion = '1.0.0';
    testState.failConfigWrite = false;
  });

  afterEach(async () => {
    testState.failConfigWrite = false;
    process.chdir(originalCwd);
    vi.restoreAllMocks();
    process.exitCode = originalExitCode;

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
    description: string,
    ruleBody?: string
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

    if (ruleBody !== undefined) {
      await mkdir(join(modulePath, 'rules'), { recursive: true });
      await writeFile(join(modulePath, 'rules', 'current.md'), ruleBody);
    }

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

  async function writeCopyMirror(
    project: TestProject,
    moduleSlug: string,
    modulePath: string,
    targetBody: string
  ): Promise<string> {
    const moduleId = `coding-standards/${moduleSlug}`;
    const targetPath = `.claude/rules/${moduleId.replace(/\//g, '-')}/rules/current.md`;
    const targetAbs = join(project.path, ...targetPath.split('/'));
    await mkdir(join(targetAbs, '..'), { recursive: true });
    await writeFile(targetAbs, targetBody);

    const coordinationPath = join(project.augmentDir, 'coordination.json');
    await writeFile(coordinationPath, JSON.stringify({
      version: '1.0.0',
      mirrors: {
        [moduleId]: [{
          tool: 'claude-code',
          sourcePath: relative(project.path, join(modulePath, 'rules', 'current.md')).split(sep).join('/'),
          targetPath,
          mode: 'copy',
          sourceDigest: createHash('sha256').update(targetBody).digest('hex')
        }]
      }
    }, null, 2));

    return targetPath;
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

    const outcome = await updateCommand({});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules[0].version).toBe(latestVersion);
    expect(config.modules[0].description).toBe(latestDescription);
    expect(outcome).toMatchObject({
      succeeded: [{ name: `coding-standards/${moduleSlug}`, previousVersion: currentVersion, version: latestVersion }],
      unchanged: [],
      skipped: [],
      failed: [],
      persistence: 'committed',
      exitCode: 0
    });
    expect(process.exitCode).toBe(0);
    expect(spawnCommandSync).not.toHaveBeenCalled();
    expect(readOutput()).toContain(
      `✓ coding-standards/${moduleSlug}: Updated ${currentVersion} → ${latestVersion}`
    );
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Up to date: 0');
  });

  it('refreshes a recorded copy mirror after updating its module', async () => {
    const moduleSlug = `copy-refresh-${process.pid}-${Date.now()}`;
    const latestRule = '# Current rule\nUpdated from the installed module.\n';
    const modulePath = await createModuleFixture(moduleSlug, '2.0.0', 'Latest description', latestRule);
    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Current description');
    const targetPath = await writeCopyMirror(project, moduleSlug, modulePath, '# Previous rule\nOld copy.\n');

    const outcome = await updateCommand({});
    expect(await readFile(join(project.path, ...targetPath.split('/')), 'utf-8')).toBe(latestRule);
    expect(outcome).toMatchObject({
      succeeded: [{ name: `coding-standards/${moduleSlug}`, previousVersion: '1.0.0', version: '2.0.0' }],
      mirrorRefresh: { refreshed: [{ name: `coding-standards/${moduleSlug}`, targetPath }], failed: [] },
      exitCode: 0
    });
    expect(process.exitCode).toBe(0);
  });

  it('preserves a hand-edited copy mirror and allows a safe retry after review', async () => {
    const moduleSlug = `copy-drift-${process.pid}-${Date.now()}`;
    const latestRule = '# Current rule\nUpdated from the installed module.\n';
    const modulePath = await createModuleFixture(moduleSlug, '2.0.0', 'Latest description', latestRule);
    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Current description');
    const originalCopy = '# Previous rule\nOld copy.\n';
    const targetPath = await writeCopyMirror(project, moduleSlug, modulePath, originalCopy);
    const targetAbs = join(project.path, ...targetPath.split('/'));
    const editedCopy = `${originalCopy}\nLocal edit.\n`;
    await writeFile(targetAbs, editedCopy);

    const failedOutcome = await updateCommand({});

    expect(await readFile(targetAbs, 'utf-8')).toBe(editedCopy);
    expect(failedOutcome).toMatchObject({
      succeeded: [{ name: `coding-standards/${moduleSlug}`, previousVersion: '1.0.0', version: '2.0.0' }],
      mirrorRefresh: { failed: [{ name: `coding-standards/${moduleSlug}`, targetPath }] },
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(readOutput()).toContain(targetPath);
    expect(readOutput()).toContain(`augx link coding-standards/${moduleSlug} --mirror claude-code`);

    await writeFile(targetAbs, originalCopy);
    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();
    process.exitCode = undefined;

    const retriedOutcome = await updateCommand({ module: moduleSlug });

    expect(await readFile(targetAbs, 'utf-8')).toBe(latestRule);
    expect(retriedOutcome).toMatchObject({
      unchanged: [{ name: `coding-standards/${moduleSlug}`, version: '2.0.0' }],
      mirrorRefresh: { refreshed: [{ name: `coding-standards/${moduleSlug}`, targetPath }], failed: [] },
      exitCode: 0
    });
    expect(process.exitCode).toBe(0);

    const finalCopy = await readFile(targetAbs, 'utf-8');
    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();
    const noOpOutcome = await updateCommand({ module: moduleSlug });

    expect(await readFile(targetAbs, 'utf-8')).toBe(finalCopy);
    expect(noOpOutcome).toMatchObject({
      mirrorRefresh: { refreshed: [], unchanged: [{ name: `coding-standards/${moduleSlug}`, targetPath }], failed: [] },
      exitCode: 0
    });
  });

  it('refreshes generated copy mirrors and refuses edited files after source changes', async () => {
    const moduleSlug = `generated-copy-${process.pid}-${Date.now()}`;
    const moduleId = `coding-standards/${moduleSlug}`;
    const oldRule = '# Previous generated rule\nOld content.\n';
    const currentRule = '# Current generated rule\nUpdated content.\n';
    const modulePath = await createModuleFixture(moduleSlug, '1.0.0', 'Current description', oldRule);
    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Current description');
    const resolved = resolveSingleModule(moduleId, []);
    expect(resolved).not.toBeNull();

    const initial = mirrorModule(resolved!, ['cursor'], {
      projectRoot: project.path,
      augxVersion: '1.0.0-test',
      ignorePatterns: [],
      now: () => '2026-12-11T12:00:00Z',
      recordedByTarget: new Map()
    });
    const targetPath = initial.entries[0].targetPath;
    await writeFile(join(project.augmentDir, 'coordination.json'), JSON.stringify({
      version: '1.0.0',
      mirrors: { [moduleId]: initial.entries }
    }, null, 2));

    const moduleJsonPath = join(modulePath, 'module.json');
    const moduleJson = JSON.parse(await readFile(moduleJsonPath, 'utf-8'));
    await writeFile(moduleJsonPath, JSON.stringify({ ...moduleJson, version: '2.0.0' }, null, 2));
    await writeFile(join(modulePath, 'rules', 'current.md'), currentRule);

    const refreshedOutcome = await updateCommand({ module: moduleSlug });
    const targetAbs = join(project.path, ...targetPath.split('/'));
    const refreshedTarget = await readFile(targetAbs, 'utf-8');

    expect(refreshedTarget).toContain(currentRule);
    expect(refreshedTarget).not.toContain(oldRule);
    expect(refreshedOutcome).toMatchObject({
      mirrorRefresh: { refreshed: [{ name: moduleId, targetPath }], failed: [] },
      exitCode: 0
    });
    const updatedManifest = JSON.parse(await readFile(join(project.augmentDir, 'coordination.json'), 'utf-8'));
    expect(updatedManifest.mirrors[moduleId][0].sourceDigest)
      .toBe(createHash('sha256').update(refreshedTarget).digest('hex'));

    const editedTarget = `${refreshedTarget}\n<!-- local edit -->\n`;
    await writeFile(targetAbs, editedTarget);
    moduleJson.version = '3.0.0';
    await writeFile(moduleJsonPath, JSON.stringify(moduleJson, null, 2));
    await writeFile(join(modulePath, 'rules', 'current.md'), '# Third generated rule\nNew content.\n');
    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();
    process.exitCode = undefined;

    const driftOutcome = await updateCommand({ module: moduleSlug });

    expect(await readFile(targetAbs, 'utf-8')).toBe(editedTarget);
    expect(driftOutcome).toMatchObject({
      mirrorRefresh: { failed: [{ name: moduleId, targetPath }] },
      exitCode: 1
    });
    expect(readOutput()).toContain(`augx link ${moduleId} --mirror cursor --force`);
    expect(readOutput()).toContain('--force');
  });

  it('does not rewrite targets recorded as symlinks during module updates', async () => {
    const moduleSlug = `symlink-preserved-${process.pid}-${Date.now()}`;
    const moduleId = `coding-standards/${moduleSlug}`;
    const modulePath = await createModuleFixture(moduleSlug, '2.0.0', 'Latest description', '# New rule\n');
    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Current description');
    const targetPath = `.claude/rules/coding-standards-${moduleSlug}/rules/current.md`;
    const targetAbs = join(project.path, ...targetPath.split('/'));
    const targetBody = '# Existing symlink destination content\n';
    await mkdir(join(targetAbs, '..'), { recursive: true });
    await writeFile(targetAbs, targetBody);
    await writeFile(join(project.augmentDir, 'coordination.json'), JSON.stringify({
      version: '1.0.0',
      mirrors: {
        [moduleId]: [{
          tool: 'claude-code',
          sourcePath: relative(project.path, join(modulePath, 'rules', 'current.md')).split(sep).join('/'),
          targetPath,
          mode: 'symlink'
        }]
      }
    }, null, 2));

    const outcome = await updateCommand({});

    expect(await readFile(targetAbs, 'utf-8')).toBe(targetBody);
    expect(outcome).toMatchObject({
      succeeded: [{ name: moduleId, previousVersion: '1.0.0', version: '2.0.0' }],
      mirrorRefresh: { refreshed: [], unchanged: [], failed: [] },
      exitCode: 0
    });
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

    const outcome = await updateCommand({});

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
    expect(outcome).toMatchObject({
      succeeded: [{ name: `coding-standards/${unpinnedSlug}`, previousVersion: '1.0.0', version: '2.0.0' }],
      skipped: [{ name: `coding-standards/${pinnedSlug}`, version: '1.0.0', reasonCode: 'pinned' }],
      failed: [],
      exitCode: 0
    });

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

    const outcome = await updateCommand({ module: moduleSlug });

    expect(JSON.parse(await readFile(project.configPath, 'utf-8')).modules[0]).toEqual(pinnedRecord);
    expect(outcome).toMatchObject({
      succeeded: [],
      unchanged: [],
      skipped: [{ name: `coding-standards/${moduleSlug}`, version: '1.0.0', reasonCode: 'pinned' }],
      failed: [],
      exitCode: 0
    });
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

    const outcome = await updateCommand({});

    expect(outcome).toMatchObject({
      succeeded: [],
      failed: [{ name: '(project)', reasonCode: 'manifest-invalid' }],
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(exitSpy).not.toHaveBeenCalled();
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(renameSpy).not.toHaveBeenCalled();
    expect(readOutput()).toContain('invalid module record');
    expect(readOutput()).not.toContain(`✓ coding-standards/${moduleSlug}: Updated`);
    expect(readOutput()).toContain('Updated: 0');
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

    const outcome = await updateCommand({});

    expect(outcome).toMatchObject({
      succeeded: [],
      failed: [{ name: `coding-standards/${moduleSlug}`, version: '1.0.0', reasonCode: 'configuration-save-failed' }],
      persistence: 'failed',
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(exitSpy).not.toHaveBeenCalled();
    expect(renameSpy).toHaveBeenCalledTimes(1);
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(await readdir(project.augmentDir)).toEqual(['extensions.json']);
    expect(readOutput()).toContain('Failed to save module updates; the existing manifest was preserved.');
    expect(readOutput()).toContain('Update failed; no module updates were saved.');
    expect(readOutput()).not.toContain(`✓ coding-standards/${moduleSlug}: Updated`);
    expect(readOutput()).toContain('Updated: 0');
    expect(readOutput()).toContain('Failed: 1');
  });

  it('preserves the original manifest when a partial temporary write fails', async () => {
    const moduleSlug = `partial-write-failure-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '2.0.0', 'Latest module description');
    const project = await testEnv.createProject();
    await writeProjectModules(project, [{
      name: `coding-standards/${moduleSlug}`,
      version: '1.0.0',
      type: 'coding-standards',
      description: 'Old module description'
    }]);
    const originalManifest = await readFile(project.configPath, 'utf-8');
    process.chdir(project.path);
    testState.failConfigWrite = true;

    const outcome = await updateCommand({});

    testState.failConfigWrite = false;
    expect(outcome).toMatchObject({
      succeeded: [],
      failed: [{ name: `coding-standards/${moduleSlug}`, version: '1.0.0', reasonCode: 'configuration-save-failed' }],
      persistence: 'failed',
      exitCode: 1
    });
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(await readdir(project.augmentDir)).toEqual(['extensions.json']);
    expect(readOutput()).toContain('Failed to save module updates; the existing manifest was preserved.');
    expect(readOutput()).not.toContain(`✓ coding-standards/${moduleSlug}: Updated`);
  });

  it('does not report success for a source with an unavailable version', async () => {
    const moduleSlug = `invalid-source-version-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, 'not-a-semver', 'Malformed source version');

    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Old module description');
    const originalManifest = await readFile(project.configPath, 'utf-8');

    const outcome = await updateCommand({});

    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(outcome).toMatchObject({
      succeeded: [],
      failed: [{ name: `coding-standards/${moduleSlug}`, version: '1.0.0', reasonCode: 'module-source-version-invalid' }],
      persistence: 'not-needed',
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(readOutput()).toContain('Failed: 1');
    expect(readOutput()).not.toContain('Update complete!');
    expect(readOutput()).not.toContain('Updated: 1');
  });

  it('keeps update usable after rejecting a range during pinning', async () => {
    const moduleSlug = `pin-rejection-update-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '2.0.0', 'Latest module description');
    const project = await createProjectFixture(moduleSlug, '1.0.0', 'Old module description');
    const originalManifest = await readFile(project.configPath, 'utf-8');

    await expect(pinCommand(`coding-standards/${moduleSlug}`, '^2.0.0'))
      .rejects.toThrow('process.exit(1)');
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);

    const outcome = await updateCommand({});

    expect(await readFile(project.configPath, 'utf-8')).toContain('"version": "2.0.0"');
    expect(outcome).toMatchObject({
      succeeded: [{
        name: `coding-standards/${moduleSlug}`,
        previousVersion: '1.0.0',
        version: '2.0.0'
      }],
      failed: [],
      persistence: 'committed',
      exitCode: 0
    });
    expect(process.exitCode).toBe(0);
  });

  it('reports all module failures with safe reason codes and leaves the manifest unchanged', async () => {
    const invalidSlug = `invalid-json-${process.pid}-${Date.now()}`;
    const missingSlug = `missing-source-${process.pid}-${Date.now()}`;
    const invalidModulePath = await createModuleFixture(invalidSlug, '2.0.0', 'Latest invalid-json module');
    const parserExcerpt = 'PRIVATE-DOCUMENT-EXCERPT';
    await writeFile(
      join(invalidModulePath, 'module.json'),
      `{"version":"2.0.0","description":"${parserExcerpt}",}`
    );

    const project = await testEnv.createProject();
    await writeProjectModules(project, [
      { name: `coding-standards/${invalidSlug}`, version: '1.0.0', custom: 'keep-invalid' },
      { name: `coding-standards/${missingSlug}`, version: '1.1.0', custom: 'keep-missing' }
    ]);
    const originalManifest = await readFile(project.configPath, 'utf-8');
    process.chdir(project.path);

    const outcome = await updateCommand({});

    expect(outcome).toMatchObject({
      succeeded: [],
      unchanged: [],
      skipped: [],
      failed: [
        { name: `coding-standards/${invalidSlug}`, version: '1.0.0', reasonCode: 'module-source-invalid-json' },
        { name: `coding-standards/${missingSlug}`, version: '1.1.0', reasonCode: 'module-source-missing' }
      ],
      persistence: 'not-needed',
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(exitSpy).not.toHaveBeenCalled();
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(readOutput()).toContain('Update failed; no modules were updated.');
    expect(readOutput()).toContain('Failed: 2');
    expect(readOutput()).not.toContain(parserExcerpt);
    expect(readOutput()).not.toContain('Update complete!');
    expect(spawnCommandSync).not.toHaveBeenCalled();
  });

  it('persists healthy updates and reports a nonzero partial outcome for a missing module', async () => {
    const goodSlug = `partial-good-${process.pid}-${Date.now()}`;
    const missingSlug = `partial-missing-${process.pid}-${Date.now()}`;
    await createModuleFixture(goodSlug, '2.0.0', 'Latest healthy description');

    const project = await testEnv.createProject();
    const goodRecord = {
      name: `coding-standards/${goodSlug}`,
      version: '1.0.0',
      description: 'Old healthy description',
      custom: { retain: true }
    };
    const missingRecord = {
      name: `coding-standards/${missingSlug}`,
      version: '1.1.0',
      description: 'Unavailable module description',
      custom: ['retain', 'in-order']
    };
    await writeProjectModules(project, [goodRecord, missingRecord]);
    const before = JSON.parse(await readFile(project.configPath, 'utf-8'));
    before.projectData = { owner: 'retain', enabled: true };
    await writeFile(project.configPath, JSON.stringify(before, null, 2));
    process.chdir(project.path);
    const originalProjectCwd = process.cwd();

    const outcome = await updateCommand({});

    const persisted = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(persisted.modules).toEqual([
      { ...goodRecord, version: '2.0.0', description: 'Latest healthy description' },
      missingRecord
    ]);
    expect(persisted.projectData).toEqual({ owner: 'retain', enabled: true });
    expect(process.cwd()).toBe(originalProjectCwd);
    expect(outcome).toMatchObject({
      succeeded: [{ name: goodRecord.name, previousVersion: '1.0.0', version: '2.0.0' }],
      unchanged: [],
      skipped: [],
      failed: [{ name: missingRecord.name, version: '1.1.0', reasonCode: 'module-source-missing' }],
      persistence: 'committed',
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(exitSpy).not.toHaveBeenCalled();
    expect(readOutput()).toContain('Update partially completed; some modules were not changed.');
    expect(readOutput()).toContain(`✗ ${missingRecord.name}: module-source-missing`);
    expect(readOutput()).toContain(`✓ ${goodRecord.name}: Updated 1.0.0 → 2.0.0`);
    expect(readOutput()).toContain('Updated: 1');
    expect(readOutput()).toContain('Failed: 1');
    expect(readOutput()).toContain('Retry with "augx update --module <module-name>" from this project directory.');
    expect(readOutput()).not.toContain('Update complete!');
    expect(readOutput()).not.toContain('rollback');
    expect(spawnCommandSync).not.toHaveBeenCalled();
  });

  it('counts a version ahead of local source as unchanged without rewriting the manifest', async () => {
    const moduleSlug = `ahead-of-source-${process.pid}-${Date.now()}`;
    await createModuleFixture(moduleSlug, '1.2.3', 'Older local description');
    const project = await createProjectFixture(moduleSlug, '2.0.0', 'Selected newer description');
    const originalManifest = await readFile(project.configPath, 'utf-8');

    const outcome = await updateCommand({});

    expect(outcome).toMatchObject({
      succeeded: [],
      unchanged: [{ name: `coding-standards/${moduleSlug}`, version: '2.0.0' }],
      skipped: [],
      failed: [],
      persistence: 'not-needed',
      exitCode: 0
    });
    expect(process.exitCode).toBe(0);
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(readOutput()).toContain('Current version (2.0.0) is newer than available (1.2.3)');
    expect(readOutput()).toContain('Up to date: 1');
    expect(readOutput()).toContain('Failed: 0');
  });

  it('returns an empty successful outcome when no modules are linked', async () => {
    const project = await testEnv.createProject();
    process.chdir(project.path);

    const outcome = await updateCommand({});

    expect(outcome).toEqual({
      succeeded: [], unchanged: [], skipped: [], failed: [],
      mirrorRefresh: { refreshed: [], unchanged: [], failed: [] },
      persistence: 'not-needed', exitCode: 0
    });
    expect(process.exitCode).toBe(0);
    expect(readOutput()).toContain('No modules linked.');
    expect(readOutput()).not.toContain('Update complete!');
    expect(spawnCommandSync).not.toHaveBeenCalled();
  });

  it('fails an unknown module selection without modifying linked records', async () => {
    const linkedSlug = `unknown-filter-linked-${process.pid}-${Date.now()}`;
    await createModuleFixture(linkedSlug, '2.0.0', 'Latest linked description');
    const project = await createProjectFixture(linkedSlug, '1.0.0', 'Original linked description');
    const originalManifest = await readFile(project.configPath, 'utf-8');

    const outcome = await updateCommand({ module: 'not-linked' });

    expect(outcome).toMatchObject({
      succeeded: [],
      failed: [{ name: 'not-linked', reasonCode: 'module-not-linked' }],
      exitCode: 1
    });
    expect(process.exitCode).toBe(1);
    expect(await readFile(project.configPath, 'utf-8')).toBe(originalManifest);
    expect(readOutput()).toContain('Module not found: not-linked');
    expect(readOutput()).toContain('Failed: 1');
    expect(readOutput()).not.toContain('Update complete!');
  });

  it('keeps a failed module targetable for a filtered retry from the same project', async () => {
    const retrySlug = `retry-target-${process.pid}-${Date.now()}`;
    const otherSlug = `retry-other-${process.pid}-${Date.now()}`;
    await createModuleFixture(otherSlug, '2.0.0', 'Latest other module description');

    const project = await testEnv.createProject();
    const retryRecord = { name: `coding-standards/${retrySlug}`, version: '1.0.0', custom: 'retry' };
    const otherRecord = { name: `coding-standards/${otherSlug}`, version: '1.0.0', custom: 'leave-alone' };
    await writeProjectModules(project, [retryRecord, otherRecord]);
    process.chdir(project.path);

    const firstOutcome = await updateCommand({});
    expect(firstOutcome?.failed).toMatchObject([
      { name: retryRecord.name, version: '1.0.0', reasonCode: 'module-source-missing' }
    ]);
    expect(firstOutcome?.succeeded).toMatchObject([
      { name: otherRecord.name, previousVersion: '1.0.0', version: '2.0.0' }
    ]);

    await createModuleFixture(retrySlug, '3.0.0', 'Latest retried description');
    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();
    const originalProjectCwd = process.cwd();
    const retryOutcome = await updateCommand({ module: retrySlug });

    const retriedConfig = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(retriedConfig.modules).toEqual([
      { ...retryRecord, version: '3.0.0', description: 'Latest retried description' },
      { ...otherRecord, version: '2.0.0', description: 'Latest other module description' }
    ]);
    expect(process.cwd()).toBe(originalProjectCwd);
    expect(process.exitCode).toBe(0);
    expect(retryOutcome).toMatchObject({
      succeeded: [{ name: retryRecord.name, previousVersion: '1.0.0', version: '3.0.0' }],
      unchanged: [],
      skipped: [],
      failed: [],
      persistence: 'committed',
      exitCode: 0
    });
    expect(readOutput()).not.toContain(otherRecord.name);
    expect(readOutput()).toContain(`✓ ${retryRecord.name}: Updated 1.0.0 → 3.0.0`);
    expect(spawnCommandSync).not.toHaveBeenCalled();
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
