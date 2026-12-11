import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHash } from 'crypto';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import type { ResolvedModule } from '@cli/adapters/types';
import type { MirrorEntry, MirrorTool } from '@cli/types/coordination-export';
import { mirrorModule } from '@cli/lib/mirror-runner';
import { linkModule } from '@cli/commands/link';

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  return {
    ...actual,
    default: actual,
    copyFileSync: vi.fn(actual.copyFileSync),
    renameSync: vi.fn(actual.renameSync),
    symlinkSync: vi.fn(actual.symlinkSync),
    unlinkSync: vi.fn(actual.unlinkSync),
    writeFileSync: vi.fn(actual.writeFileSync),
  };
});

const MODULE_ID = 'coding-standards/transaction-demo';
const LINK_MODULE_ID = 'coding-standards/typescript';
const NOW = () => '2026-12-10T12:00:00Z';
const GENERATED_TOOLS: MirrorTool[] = ['cursor', 'windsurf', 'copilot'];

let tmp: string;
let moduleRoot: string;
let realFs: typeof import('fs');

function moduleFromDisk(): ResolvedModule {
  const rulesRoot = path.join(moduleRoot, 'rules');
  const rulesFiles = fs.readdirSync(rulesRoot).sort().map((name) => ({
    relativePath: `rules/${name}`,
    content: fs.readFileSync(path.join(rulesRoot, name), 'utf-8'),
  }));
  return { id: MODULE_ID, version: '1.0.0', rootPath: moduleRoot, rulesFiles, examplesFiles: [] };
}

function context(recordedByTarget = new Map<string, MirrorEntry>()) {
  return {
    projectRoot: tmp,
    augxVersion: '0.0.0-test',
    ignorePatterns: [],
    now: NOW,
    recordedByTarget,
  };
}

function generatedTarget(tool: MirrorTool): string {
  return generatedTargetFor(MODULE_ID, tool);
}

function generatedTargetFor(moduleId: string, tool: MirrorTool): string {
  const segment = moduleId.replace(/\//g, '-');
  const targets: Record<Exclude<MirrorTool, 'claude-code'>, string> = {
    cursor: path.join(tmp, '.cursor', 'rules', `augx-${segment}.mdc`),
    windsurf: path.join(tmp, '.windsurf', 'rules', `augx-${segment}.md`),
    copilot: path.join(tmp, '.github', 'instructions', `augx-${segment}.instructions.md`),
  };
  if (tool === 'claude-code') throw new Error('Claude targets are per-rule files');
  return targets[tool];
}

function claudeTargets(): string[] {
  const segment = MODULE_ID.replace(/\//g, '-');
  return ['alpha.md', 'beta.md', 'gamma.md'].map((name) =>
    path.join(tmp, '.claude', 'rules', segment, 'rules', name)
  );
}

function isTargetOrStagingFile(destination: string, targets: readonly string[]): boolean {
  const candidate = path.resolve(destination);
  return targets.some((target) => {
    const resolvedTarget = path.resolve(target);
    return path.dirname(candidate) === path.dirname(resolvedTarget) &&
      (path.basename(candidate) === path.basename(resolvedTarget) ||
        path.basename(candidate).startsWith(`.${path.basename(resolvedTarget)}.`));
  });
}

function injectedIoError(): NodeJS.ErrnoException {
  const error = new Error('injected target write failure') as NodeJS.ErrnoException;
  error.code = 'ENOSPC';
  return error;
}

beforeEach(async () => {
  realFs = await vi.importActual<typeof import('fs')>('fs');
  vi.mocked(fs.copyFileSync).mockImplementation(realFs.copyFileSync);
  vi.mocked(fs.renameSync).mockImplementation(realFs.renameSync);
  vi.mocked(fs.symlinkSync).mockImplementation(realFs.symlinkSync);
  vi.mocked(fs.unlinkSync).mockImplementation(realFs.unlinkSync);
  vi.mocked(fs.writeFileSync).mockImplementation(realFs.writeFileSync);

  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mirror-transaction-'));
  moduleRoot = path.join(tmp, 'augment-extensions', 'coding-standards', 'transaction-demo');
  fs.mkdirSync(path.join(moduleRoot, 'rules'), { recursive: true });
  for (const [name, body] of [
    ['alpha.md', '# alpha\n'],
    ['beta.md', '# beta\n'],
    ['gamma.md', '# gamma\n'],
  ]) {
    fs.writeFileSync(path.join(moduleRoot, 'rules', name), body, 'utf-8');
  }
});

afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(tmp, { recursive: true, force: true });
});

describe('mirrorModule multi-target rollback', () => {
  it.each([1, 2, 3])('restores every Claude copy target when target %i fails', (failAt) => {
    const targets = claudeTargets();
    vi.mocked(fs.symlinkSync).mockImplementation(() => {
      const error = new Error('symlinks disabled') as NodeJS.ErrnoException;
      error.code = 'EPERM';
      throw error;
    });

    let copyCount = 0;
    vi.mocked(fs.copyFileSync).mockImplementation((source, destination, mode) => {
      if (isTargetOrStagingFile(String(destination), targets) && ++copyCount === failAt) {
        throw injectedIoError();
      }
      return realFs.copyFileSync(source, destination, mode);
    });

    expect(() => mirrorModule(moduleFromDisk(), ['claude-code'], context())).toThrow(/injected/);
    for (const target of targets) expect(fs.existsSync(target)).toBe(false);
  });

  it.each([1, 2, 3])('restores every generated target when target %i fails', (failAt) => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    let writeCount = 0;
    vi.mocked(fs.writeFileSync).mockImplementation(((file, ...args) => {
      if (typeof file !== 'number' && isTargetOrStagingFile(String(file), targets) && ++writeCount === failAt) {
        throw injectedIoError();
      }
      return realFs.writeFileSync(file as never, ...args as never[]);
    }) as typeof fs.writeFileSync);

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context())).toThrow(/injected/);
    for (const target of targets) expect(fs.existsSync(target)).toBe(false);
  });

  it('records exact recovery state if rollback itself cannot remove a target', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    let writeCount = 0;
    vi.mocked(fs.writeFileSync).mockImplementation(((file, ...args) => {
      if (typeof file !== 'number' && isTargetOrStagingFile(String(file), targets) && ++writeCount === 3) {
        throw injectedIoError();
      }
      return realFs.writeFileSync(file as never, ...args as never[]);
    }) as typeof fs.writeFileSync);
    vi.mocked(fs.unlinkSync).mockImplementation((target) => {
      if (path.resolve(String(target)) === path.resolve(targets[0])) {
        const error = new Error('injected rollback failure') as NodeJS.ErrnoException;
        error.code = 'EACCES';
        throw error;
      }
      return realFs.unlinkSync(target);
    });

    let failure: Error | undefined;
    try {
      mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context());
    } catch (error) {
      failure = error as Error;
    }

    expect(failure?.message).toContain('.augment/mirror-recovery/');
    const recoveryDir = path.join(tmp, '.augment', 'mirror-recovery');
    const [recoveryName] = fs.readdirSync(recoveryDir);
    expect(recoveryName).toBeDefined();
    const recovery = JSON.parse(fs.readFileSync(path.join(recoveryDir, recoveryName), 'utf-8'));
    expect(recovery.recoveryInstructions).toContain(
      'For previous.kind=file, restore the exact previous bytes by base64-decoding previous.contentBase64 to targetPath and apply previous.mode when present.'
    );
    expect(recovery.partialTargets[0]).toMatchObject({
      targetPath: '.cursor/rules/augx-coding-standards-transaction-demo.mdc',
      previous: { kind: 'missing' },
      current: { kind: 'file' },
    });
    expect(fs.existsSync(targets[0])).toBe(true);
  });

  it('preflights generated drift before writing an earlier target', () => {
    const laterTarget = generatedTarget('windsurf');
    fs.mkdirSync(path.dirname(laterTarget), { recursive: true });
    fs.writeFileSync(laterTarget, '# user-owned content\n', 'utf-8');

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context())).toThrow(/drift|source-hash/i);
    expect(fs.existsSync(generatedTarget('cursor'))).toBe(false);
    expect(fs.readFileSync(laterTarget, 'utf-8')).toBe('# user-owned content\n');
  });

  it('preserves an existing generated-file backup during a forced overwrite', () => {
    const first = mirrorModule(moduleFromDisk(), ['windsurf'], context());
    const target = generatedTarget('windsurf');
    const original = fs.readFileSync(target, 'utf-8');
    fs.writeFileSync(target, `${original}\n<!-- local edit -->\n`, 'utf-8');
    const backup = path.join(tmp, '.augment', 'mirror-backups', '.windsurf', 'rules', path.basename(target));
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.writeFileSync(backup, 'pre-existing backup\n', 'utf-8');

    mirrorModule(moduleFromDisk(), ['windsurf'], {
      ...context(new Map(first.entries.map((entry) => [entry.targetPath, entry]))),
      force: true,
    });

    expect(fs.readFileSync(backup, 'utf-8')).toBe('pre-existing backup\n');
    expect(fs.readFileSync(target, 'utf-8')).toBe(original);
  });

  it('retries after copy fallback failure with stable provenance hashes', () => {
    const targets = claudeTargets();
    vi.mocked(fs.symlinkSync).mockImplementation(() => {
      const error = new Error('symlinks disabled') as NodeJS.ErrnoException;
      error.code = 'EPERM';
      throw error;
    });
    let copyCount = 0;
    vi.mocked(fs.copyFileSync).mockImplementation((source, destination, mode) => {
      if (isTargetOrStagingFile(String(destination), targets) && ++copyCount === 3) {
        throw injectedIoError();
      }
      return realFs.copyFileSync(source, destination, mode);
    });

    expect(() => mirrorModule(moduleFromDisk(), ['claude-code'], context())).toThrow(/injected/);
    vi.mocked(fs.copyFileSync).mockImplementation(realFs.copyFileSync);

    const firstRetry = mirrorModule(moduleFromDisk(), ['claude-code'], context());
    expect(firstRetry.entries).toHaveLength(3);
    expect(firstRetry.entries.every((entry) => /^[0-9a-f]{64}$/.test(entry.sourceDigest ?? ''))).toBe(true);
    const copyCallsAfterRetry = vi.mocked(fs.copyFileSync).mock.calls.length;
    const secondRetry = mirrorModule(
      moduleFromDisk(),
      ['claude-code'],
      context(new Map(firstRetry.entries.map((entry) => [entry.targetPath, entry])))
    );
    expect(secondRetry.entries).toEqual(firstRetry.entries);
    expect(vi.mocked(fs.copyFileSync).mock.calls.length).toBe(copyCallsAfterRetry);
  });

  it('retries after generated-file failure with stable provenance hashes', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    let writeCount = 0;
    vi.mocked(fs.writeFileSync).mockImplementation(((file, ...args) => {
      if (typeof file !== 'number' && isTargetOrStagingFile(String(file), targets) && ++writeCount === 3) {
        throw injectedIoError();
      }
      return realFs.writeFileSync(file as never, ...args as never[]);
    }) as typeof fs.writeFileSync);

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context())).toThrow(/injected/);
    vi.mocked(fs.writeFileSync).mockImplementation(realFs.writeFileSync);

    const firstRetry = mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context());
    expect(firstRetry.entries).toHaveLength(3);
    expect(firstRetry.entries.every((entry) => /^[0-9a-f]{64}$/.test(entry.sourceDigest ?? ''))).toBe(true);
    const writeCallsAfterRetry = vi.mocked(fs.writeFileSync).mock.calls.length;
    const secondRetry = mirrorModule(
      moduleFromDisk(),
      GENERATED_TOOLS,
      context(new Map(firstRetry.entries.map((entry) => [entry.targetPath, entry])))
    );
    expect(secondRetry.entries).toEqual(firstRetry.entries);
    expect(vi.mocked(fs.writeFileSync).mock.calls.length).toBe(writeCallsAfterRetry);
  });

  it('keeps linked config and mirror metadata unchanged when a later generated target fails', async () => {
    const augmentDir = path.join(tmp, '.augment');
    fs.mkdirSync(augmentDir, { recursive: true });
    const configPath = path.join(augmentDir, 'extensions.json');
    const originalConfig = '{\n  "version": "1.0.0",\n  "modules": []\n}\n';
    fs.writeFileSync(configPath, originalConfig, 'utf-8');
    const coordinationPath = path.join(augmentDir, 'coordination.json');
    const originalCoordination = '{\n  "sentinel": "preserve"\n}\n';
    fs.writeFileSync(coordinationPath, originalCoordination, 'utf-8');

    const targets = GENERATED_TOOLS.map((tool) => generatedTargetFor(LINK_MODULE_ID, tool));
    let writeCount = 0;
    vi.mocked(fs.writeFileSync).mockImplementation(((file, ...args) => {
      if (typeof file !== 'number' && isTargetOrStagingFile(String(file), targets) && ++writeCount === 3) {
        throw injectedIoError();
      }
      return realFs.writeFileSync(file as never, ...args as never[]);
    }) as typeof fs.writeFileSync);

    await expect(
      linkModule(LINK_MODULE_ID, { mirror: GENERATED_TOOLS.join(',') }, tmp)
    ).rejects.toThrow(/injected/);

    expect(fs.readFileSync(configPath, 'utf-8')).toBe(originalConfig);
    expect(fs.readFileSync(coordinationPath, 'utf-8')).toBe(originalCoordination);
    for (const target of targets) expect(fs.existsSync(target)).toBe(false);
  });

  it('persists the generated target hash as mirror provenance on success', async () => {
    const augmentDir = path.join(tmp, '.augment');
    fs.mkdirSync(augmentDir, { recursive: true });
    fs.writeFileSync(path.join(augmentDir, 'extensions.json'), JSON.stringify({ modules: [] }), 'utf-8');
    fs.writeFileSync(path.join(augmentDir, 'coordination.json'), JSON.stringify({ sentinel: 'preserve' }), 'utf-8');

    await linkModule(LINK_MODULE_ID, { mirror: 'windsurf' }, tmp);

    const target = generatedTargetFor(LINK_MODULE_ID, 'windsurf');
    const targetDigest = createHash('sha256').update(fs.readFileSync(target)).digest('hex');
    const manifest = JSON.parse(fs.readFileSync(path.join(augmentDir, 'coordination.json'), 'utf-8'));
    const [entry] = manifest.mirrors[LINK_MODULE_ID];
    expect(entry.mode).toBe('copy');
    expect(entry.sourceDigest).toBe(targetDigest);
  });

  it('restores Claude targets, its include stub, and linked config when metadata commit fails', async () => {
    const augmentDir = path.join(tmp, '.augment');
    fs.mkdirSync(augmentDir, { recursive: true });
    const configPath = path.join(augmentDir, 'extensions.json');
    const originalConfig = '{\n  "version": "1.0.0",\n  "modules": []\n}\n';
    fs.writeFileSync(configPath, originalConfig, 'utf-8');
    const coordinationPath = path.join(augmentDir, 'coordination.json');
    const originalCoordination = '{\n  "sentinel": "preserve"\n}\n';
    fs.writeFileSync(coordinationPath, originalCoordination, 'utf-8');
    const claudePath = path.join(tmp, 'CLAUDE.md');
    fs.writeFileSync(claudePath, '# Existing instructions\n', 'utf-8');

    let failCoordinationRename = true;
    vi.mocked(fs.renameSync).mockImplementation((oldPath, newPath) => {
      if (
        failCoordinationRename &&
        path.basename(String(oldPath)).startsWith('.coordination.json.') &&
        path.resolve(String(newPath)) === path.resolve(coordinationPath)
      ) {
        failCoordinationRename = false;
        throw injectedIoError();
      }
      return realFs.renameSync(oldPath, newPath);
    });

    await expect(
      linkModule(LINK_MODULE_ID, { mirror: 'claude-code' }, tmp)
    ).rejects.toThrow(/Could not persist|injected/);

    expect(fs.readFileSync(configPath, 'utf-8')).toBe(originalConfig);
    expect(fs.readFileSync(coordinationPath, 'utf-8')).toBe(originalCoordination);
    expect(fs.readFileSync(claudePath, 'utf-8')).toBe('# Existing instructions\n');
    const moduleSegment = LINK_MODULE_ID.replace(/\//g, '-');
    const claudeRoot = path.join(tmp, '.claude', 'rules', moduleSegment);
    expect(fs.existsSync(claudeRoot)).toBe(false);
  });
});
