import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { TestEnvironment } from '../../helpers/test-env';
import { linkCommand } from '@cli/commands/link';
import { findModule } from '@cli/utils/module-system';
import { resolveSingleModule } from '@cli/lib/module-resolver';
import { mirrorModule } from '@cli/lib/mirror-runner';
import {
  persistMirrorEntriesIfCurrent,
  readMirrorManifest,
  recordedEntriesByTarget,
  restoreMirrorEntriesIfCurrent,
} from '@cli/lib/mirror-coordination';

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  return {
    ...actual,
    writeFileSync: vi.fn(actual.writeFileSync),
  };
});

vi.mock('chalk', () => ({
  default: {
    blue: (value: string) => value,
    green: (value: string) => value,
    red: (value: string) => value,
    gray: (value: string) => value,
    yellow: (value: string) => value,
  },
  blue: (value: string) => value,
  green: (value: string) => value,
  red: (value: string) => value,
  gray: (value: string) => value,
  yellow: (value: string) => value,
}));

vi.mock('@cli/utils/module-system', () => ({
  findModule: vi.fn(),
}));

vi.mock('@cli/lib/module-resolver', () => ({
  resolveSingleModule: vi.fn(),
}));

vi.mock('@cli/lib/mirror-runner', () => ({
  ensureClaudeIncludeStub: vi.fn(),
  mirrorModule: vi.fn(),
}));

vi.mock('@cli/lib/mirror-coordination', () => ({
  persistMirrorEntriesIfCurrent: vi.fn(),
  readMirrorManifest: vi.fn(),
  recordedEntriesByTarget: vi.fn(),
  restoreMirrorEntriesIfCurrent: vi.fn(),
}));

const fakeModule = {
  fullName: 'visual-design',
  metadata: {
    version: '1.0.0',
    type: 'domain-rules',
    description: 'Visual design module',
  },
} as const;

const fakeResolvedModule = {
  id: fakeModule.fullName,
  version: fakeModule.metadata.version,
  rootPath: '/virtual/visual-design',
  rulesFiles: [],
  examplesFiles: [],
  readmePath: undefined,
} as const;

async function seedMirrorTarget(projectPath: string, contents: string): Promise<string> {
  const targetPath = path.join(projectPath, '.cursor', 'rules', 'augx-visual-design.mdc');
  await mkdir(path.dirname(targetPath), { recursive: true });
  await writeFile(targetPath, contents);
  return targetPath;
}

function mockMirrorTargetWrite(targetPath: string, contents: string, manifestPath: string): void {
  vi.mocked(mirrorModule).mockImplementationOnce((_module, _tools, context) => {
    fs.writeFileSync(targetPath, contents, 'utf-8');
    const result = {
      entries: [{
        tool: 'cursor',
        sourcePath: 'visual-design/README.md',
        targetPath: '.cursor/rules/augx-visual-design.mdc',
        mode: 'copy',
      }],
      claudeStubsAdded: false,
    } as any;
    context.commit?.(result);
    return result;
  });
  vi.mocked(persistMirrorEntriesIfCurrent).mockImplementationOnce(() => {
    fs.writeFileSync(manifestPath, '{"mirrors":{"visual-design":"updated"}}', 'utf-8');
    return {} as any;
  });
}

describe('linkCommand version pinning', () => {
  let testEnv: TestEnvironment;
  let originalCwd: string;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    originalCwd = process.cwd();
    testEnv = new TestEnvironment();
    await testEnv.setup();
    vi.clearAllMocks();
    vi.mocked(mirrorModule).mockReset();
    vi.mocked(persistMirrorEntriesIfCurrent).mockReset();

    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.spyOn(process, 'exit').mockImplementation(((code?: number) => {
      throw new Error(`process.exit(${code ?? 0})`);
    }) as never);

    vi.mocked(findModule).mockReturnValue(fakeModule as any);
    vi.mocked(resolveSingleModule).mockReturnValue(fakeResolvedModule as any);
    vi.mocked(readMirrorManifest).mockReturnValue({ manifest: {}, existed: false } as any);
    vi.mocked(recordedEntriesByTarget).mockReturnValue(new Map());
    vi.mocked(persistMirrorEntriesIfCurrent).mockReturnValue({} as any);
    vi.mocked(restoreMirrorEntriesIfCurrent).mockReturnValue('already-previous');
    vi.mocked(mirrorModule).mockImplementation((_module, _tools, context) => {
      const result = {
      entries: [
        {
          tool: 'cursor',
          sourcePath: 'visual-design/README.md',
          targetPath: '.cursor/rules/visual-design.mdc',
          mode: 'copy',
        },
      ],
      claudeStubsAdded: false,
      } as any;
      context.commit?.(result);
      return result;
    });
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    vi.restoreAllMocks();
    await testEnv.cleanup();
  });

  it('writes the expected config entry on first-time link', async () => {
    const project = await testEnv.createProject({ name: 'first-link-project' });
    process.chdir(project.path);

    await linkCommand('visual-design', {});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([
      {
        name: fakeModule.fullName,
        version: fakeModule.metadata.version,
        type: fakeModule.metadata.type,
        description: fakeModule.metadata.description,
      },
    ]);
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    expect(
      consoleLogSpy.mock.calls.some((call) =>
        call.some((part) => String(part).includes('✓ Linked visual-design (v1.0.0)'))
      )
    ).toBe(true);
  });

  it('preserves unrelated config and module fields when linking', async () => {
    const project = await testEnv.createProject({ name: 'preserve-config-fields-project' });
    await writeFile(project.configPath, JSON.stringify({
      version: '1.0.0',
      customRoot: { retained: true },
      settings: { customSetting: 'keep' },
      modules: [{ name: 'coding-standards/existing', version: '1.2.3', customModule: 'keep' }]
    }, null, 2));
    process.chdir(project.path);

    await linkCommand('visual-design', {});

    const saved = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(saved.customRoot).toEqual({ retained: true });
    expect(saved.settings).toEqual({ customSetting: 'keep' });
    expect(saved.modules[0]).toEqual({
      name: 'coding-standards/existing',
      version: '1.2.3',
      customModule: 'keep'
    });
    expect(saved.modules.some((entry: any) => entry.name === fakeModule.fullName)).toBe(true);
  });

  it('rejects an invalid mirror target without linking a new module', async () => {
    const project = await testEnv.createProject({ name: 'invalid-mirror-new-link-project' });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');
    const writeMock = vi.mocked(fs.writeFileSync);

    await expect(linkCommand('visual-design', { mirror: 'bogus' })).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Usage error: Unknown --mirror value: bogus.'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
    expect(writeMock).not.toHaveBeenCalled();
  });

  it('rejects an invalid mirror target without updating an already linked module', async () => {
    const project = await testEnv.createProject({ name: 'invalid-mirror-update-project' });
    const initialConfig = JSON.stringify({
      version: '1.0.0',
      modules: [{
        name: fakeModule.fullName,
        version: '1.0.0',
        type: fakeModule.metadata.type,
        description: fakeModule.metadata.description,
      }],
    }, null, 2);
    await writeFile(project.configPath, initialConfig);
    process.chdir(project.path);
    const writeMock = vi.mocked(fs.writeFileSync);

    await expect(
      linkCommand('visual-design', { version: '1.0.0', mirror: 'bogus' })
    ).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Usage error: Unknown --mirror value: bogus.'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(initialConfig);
    expect(writeMock).not.toHaveBeenCalled();
  });

  it('rejects an empty mirror target without changing the config bytes', async () => {
    const project = await testEnv.createProject({ name: 'empty-mirror-project' });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');

    await expect(linkCommand('visual-design', { mirror: ' , ' })).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Usage error: Empty --mirror value.'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
  });

  it('rejects malformed export settings before changing the config bytes', async () => {
    const project = await testEnv.createProject({ name: 'malformed-export-settings-project' });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');
    vi.mocked(readMirrorManifest).mockReturnValue({
      manifest: { export: { targets: 'cursor', mirror: true } },
      existed: true,
    } as any);

    await expect(linkCommand('visual-design', {})).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Invalid export settings in .augment/coordination.json: export.targets must be an array. Correct export.targets and rerun the command.'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
  });

  it.each([
    ['string', 'PRIVATE_IGNORE_VALUE', 'PRIVATE_IGNORE_VALUE'],
    ['number', 42, '42'],
    ['object', { marker: 'PRIVATE_IGNORE_VALUE' }, 'PRIVATE_IGNORE_VALUE'],
    ['mixed array', ['**/examples/**', 42], '42'],
    ['empty pattern', [''], ''],
    ['whitespace-only pattern', ['  \t  '], ''],
  ])('rejects malformed export.ignore (%s) before mirror or config writes', async (_case, ignore, rawMarker) => {
    const project = await testEnv.createProject({ name: `malformed-ignore-${String(_case)}-project` });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');
    vi.mocked(readMirrorManifest).mockReturnValue({
      manifest: { export: { targets: ['cursor'], ignore, mirror: true } },
      existed: true,
    } as any);

    await expect(linkCommand('visual-design', {})).rejects.toThrow('process.exit(1)');

    const diagnostic = consoleErrorSpy.mock.calls.flat().map(String).join('\n');
    expect(diagnostic).toContain('.augment/coordination.json');
    expect(diagnostic).toContain('export.ignore');
    expect(diagnostic).toContain('Correct export.ignore and rerun the command');
    if (rawMarker) {
      expect(diagnostic).not.toContain(rawMarker);
    }
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    expect(vi.mocked(fs.writeFileSync)).not.toHaveBeenCalled();
  });

  it('rejects unknown export targets before changing the config bytes', async () => {
    const project = await testEnv.createProject({ name: 'unknown-export-target-project' });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');
    vi.mocked(readMirrorManifest).mockReturnValue({
      manifest: { export: { targets: ['bogus'], mirror: true } },
      existed: true,
    } as any);

    await expect(linkCommand('visual-design', {})).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain('export.targets[0]');
    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).not.toContain('bogus');
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
  });

  it('rejects duplicate export targets before changing linked config or mirroring', async () => {
    const project = await testEnv.createProject({ name: 'duplicate-export-target-project' });
    process.chdir(project.path);
    const before = await readFile(project.configPath, 'utf-8');
    vi.mocked(readMirrorManifest).mockReturnValue({
      manifest: { export: { targets: ['cursor', 'cursor'], mirror: true } },
      existed: true,
    } as any);

    await expect(linkCommand('visual-design', {})).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'export.targets contains duplicate target cursor'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
  });

  it('keeps an explicit --mirror target ahead of valid export defaults', async () => {
    const project = await testEnv.createProject({ name: 'mirror-target-precedence-project' });
    process.chdir(project.path);
    vi.mocked(readMirrorManifest).mockReturnValue({
      manifest: { export: { targets: ['windsurf'], mirror: true } },
      existed: true,
    } as any);

    await linkCommand('visual-design', { mirror: 'cursor' });

    expect(vi.mocked(mirrorModule)).toHaveBeenCalledTimes(1);
    expect(vi.mocked(mirrorModule).mock.calls[0]?.[1]).toEqual(['cursor']);
  });

  it('rejects an invalid project config without changing its bytes', async () => {
    const project = await testEnv.createProject({ name: 'invalid-project-config-project' });
    const initialConfig = JSON.stringify({
      version: '1.0.0',
      modules: [{ name: fakeModule.fullName, version: 1 }],
    }, null, 2);
    await writeFile(project.configPath, initialConfig);
    process.chdir(project.path);

    await expect(linkCommand('visual-design', {})).rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Invalid extensions config: invalid module record 1: version must be a nonempty string'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(initialConfig);
  });

  it('keeps the existing record unchanged when relinked without --version', async () => {
    const project = await testEnv.createProject({ name: 'same-version-project' });
    const existingEntry = {
      name: fakeModule.fullName,
      version: '1.0.0',
      type: fakeModule.metadata.type,
      description: fakeModule.metadata.description,
      notes: 'keep-me',
    };
    await writeFile(
      project.configPath,
      JSON.stringify({ version: '1.0.0', modules: [existingEntry] }, null, 2)
    );
    process.chdir(project.path);

    const writeMock = vi.mocked(fs.writeFileSync);

    await linkCommand('visual-design', {});

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([existingEntry]);
    expect(writeMock).not.toHaveBeenCalled();
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    expect(
      consoleLogSpy.mock.calls.some((call) =>
        call.some((part) => String(part).includes('Module already linked: visual-design'))
      )
    ).toBe(true);
  });

  it('accepts a valid --version that matches the locally bundled source', async () => {
    const project = await testEnv.createProject({ name: 'matching-version-project' });
    process.chdir(project.path);

    await linkCommand('visual-design', { version: '1.0.0', mirror: 'cursor' });

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([expect.objectContaining({
      name: fakeModule.fullName,
      version: '1.0.0',
    })]);
    expect(vi.mocked(mirrorModule)).toHaveBeenCalledTimes(1);
    expect(vi.mocked(mirrorModule).mock.calls[0]?.[0].version).toBe(fakeModule.metadata.version);
  });

  it('rejects a valid but unavailable version before changing config, mirror ownership, or a user target', async () => {
    const project = await testEnv.createProject({ name: 'unavailable-version-project' });
    const existingEntry = {
      name: fakeModule.fullName,
      version: '0.9.0',
      type: fakeModule.metadata.type,
      description: fakeModule.metadata.description,
      notes: 'keep-me',
    };
    const initialConfig = JSON.stringify({ version: '1.0.0', modules: [existingEntry] }, null, 2);
    await writeFile(project.configPath, initialConfig);
    const manifestPath = path.join(project.augmentDir, 'coordination.json');
    const initialManifest = '{"export":{"mirror":false},"mirrors":{"visual-design":[]}}';
    await writeFile(manifestPath, initialManifest);
    const targetPath = await seedMirrorTarget(project.path, 'hand-edited user rules');
    process.chdir(project.path);

    const writeMock = vi.mocked(fs.writeFileSync);
    mockMirrorTargetWrite(targetPath, 'rules rendered from local version 1.0.0', manifestPath);

    await expect(linkCommand('visual-design', {
      version: '2.0.0', mirror: 'cursor', force: true,
    })).rejects.toThrow('process.exit(1)');

    const diagnostic = consoleErrorSpy.mock.calls.flat().map(String).join('\n');
    expect(diagnostic).toContain('local rules are v1.0.0');
    expect(diagnostic).not.toContain('2.0.0');
    expect(await readFile(project.configPath, 'utf-8')).toBe(initialConfig);
    expect(await readFile(manifestPath, 'utf-8')).toBe(initialManifest);
    expect(await readFile(targetPath, 'utf-8')).toBe('hand-edited user rules');
    expect(writeMock).not.toHaveBeenCalled();
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    expect(vi.mocked(persistMirrorEntriesIfCurrent)).not.toHaveBeenCalled();
  });

  it('rejects malformed --version input before changing config or mirror targets without echoing the input', async () => {
    const project = await testEnv.createProject({ name: 'malformed-version-project' });
    const initialConfig = await readFile(project.configPath, 'utf-8');
    const manifestPath = path.join(project.augmentDir, 'coordination.json');
    const initialManifest = '{"mirrors":{"visual-design":[]}}';
    await writeFile(manifestPath, initialManifest);
    const targetPath = await seedMirrorTarget(project.path, 'hand-edited user rules');
    process.chdir(project.path);

    const writeMock = vi.mocked(fs.writeFileSync);
    mockMirrorTargetWrite(targetPath, 'unexpected output', manifestPath);
    const malformedVersion = 'not-a-version';

    await expect(linkCommand('visual-design', {
      version: malformedVersion, mirror: 'cursor', force: true,
    })).rejects.toThrow('process.exit(1)');

    const diagnostic = consoleErrorSpy.mock.calls.flat().map(String).join('\n');
    expect(diagnostic).toContain('Invalid --version');
    expect(diagnostic).not.toContain(malformedVersion);
    expect(await readFile(project.configPath, 'utf-8')).toBe(initialConfig);
    expect(await readFile(manifestPath, 'utf-8')).toBe(initialManifest);
    expect(await readFile(targetPath, 'utf-8')).toBe('hand-edited user rules');
    expect(writeMock).not.toHaveBeenCalled();
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
  });

  it('rejects inconsistent resolved source metadata before mirroring', async () => {
    const project = await testEnv.createProject({ name: 'inconsistent-source-version-project' });
    const initialConfig = await readFile(project.configPath, 'utf-8');
    const manifestPath = path.join(project.augmentDir, 'coordination.json');
    const initialManifest = '{"mirrors":{"visual-design":[]}}';
    await writeFile(manifestPath, initialManifest);
    const targetPath = await seedMirrorTarget(project.path, 'hand-edited user rules');
    process.chdir(project.path);
    vi.mocked(resolveSingleModule).mockReturnValue({
      ...fakeResolvedModule,
      version: '1.1.0',
    } as any);

    const writeMock = vi.mocked(fs.writeFileSync);
    mockMirrorTargetWrite(targetPath, 'unexpected output', manifestPath);

    await expect(linkCommand('visual-design', { mirror: 'cursor', force: true }))
      .rejects.toThrow('process.exit(1)');

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain('metadata');
    expect(await readFile(project.configPath, 'utf-8')).toBe(initialConfig);
    expect(await readFile(manifestPath, 'utf-8')).toBe(initialManifest);
    expect(await readFile(targetPath, 'utf-8')).toBe('hand-edited user rules');
    expect(writeMock).not.toHaveBeenCalled();
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
  });

  it('forwards --force to the mirror runner when mirroring', async () => {
    const project = await testEnv.createProject({ name: 'force-mirror-project' });
    process.chdir(project.path);

    await linkCommand('visual-design', { mirror: 'cursor', force: true });

    expect(vi.mocked(mirrorModule)).toHaveBeenCalledTimes(1);
    expect(vi.mocked(mirrorModule).mock.calls[0]?.[2]).toMatchObject({ force: true });
  });

  it('leaves the previous record untouched when an update write fails', async () => {
    const project = await testEnv.createProject({ name: 'update-failure-project' });
    const existingEntry = {
      name: fakeModule.fullName,
      version: '0.9.0',
      type: fakeModule.metadata.type,
      description: fakeModule.metadata.description,
      notes: 'keep-me',
    };
    await writeFile(
      project.configPath,
      JSON.stringify({ version: '1.0.0', modules: [existingEntry] }, null, 2)
    );
    process.chdir(project.path);

    vi.mocked(fs.writeFileSync).mockImplementationOnce(() => {
      throw new Error('disk full');
    });

    await expect(linkCommand('visual-design', { version: '1.0.0' })).rejects.toThrow(
      'process.exit(1)'
    );

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([existingEntry]);
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    const diagnostics = consoleErrorSpy.mock.calls.flat().map(String).join('\n');
    expect(diagnostics).toContain('Unable to update module visual-design: Could not save');
    expect(diagnostics).toContain(project.configPath);
    expect(diagnostics).toContain('previous configuration was preserved');
    expect(diagnostics).not.toContain('disk full');
    expect(diagnostics).not.toMatch(/\n\s+at /);
  });
});
