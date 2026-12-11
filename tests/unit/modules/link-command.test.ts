import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import { readFile, writeFile } from 'fs/promises';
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
      linkCommand('visual-design', { version: '2.0.0', mirror: 'bogus' })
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
      'Invalid export settings: export.targets must be an array'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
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

    expect(consoleErrorSpy.mock.calls.flat().map(String).join('\n')).toContain(
      'Invalid export settings: unknown export target: bogus'
    );
    expect(await readFile(project.configPath, 'utf-8')).toBe(before);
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

  it('updates only the version field when relinked with a new --version', async () => {
    const project = await testEnv.createProject({ name: 'version-update-project' });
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

    await linkCommand('visual-design', { version: '2.0.0', mirror: 'cursor' });

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([
      {
        ...existingEntry,
        version: '2.0.0',
      },
    ]);
    expect(writeMock).toHaveBeenCalledTimes(1);
    expect(vi.mocked(mirrorModule)).toHaveBeenCalledTimes(1);
    expect(vi.mocked(persistMirrorEntriesIfCurrent)).toHaveBeenCalledWith(
      project.path,
      fakeModule.fullName,
      [],
      expect.any(Array)
    );
    expect(
      consoleLogSpy.mock.calls.some((call) =>
        call.some((part) => String(part).includes('✓ Updated visual-design (v1.0.0 → v2.0.0)'))
      )
    ).toBe(true);
    expect(
      consoleLogSpy.mock.calls.some((call) =>
        call.some((part) => String(part).includes('✓ Mirrored visual-design -> cursor (1 entries)'))
      )
    ).toBe(true);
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

    vi.mocked(fs.writeFileSync).mockImplementationOnce(() => {
      throw new Error('disk full');
    });

    await expect(linkCommand('visual-design', { version: '2.0.0' })).rejects.toThrow(
      'process.exit(1)'
    );

    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    expect(config.modules).toEqual([existingEntry]);
    expect(vi.mocked(mirrorModule)).not.toHaveBeenCalled();
    expect(
      consoleErrorSpy.mock.calls.some((call) =>
        call.some((part) =>
          String(part).includes('Unable to update module visual-design: disk full')
        )
      )
    ).toBe(true);
  });
});
