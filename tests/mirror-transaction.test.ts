import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHash } from 'crypto';
import { spawnSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import type { ResolvedModule } from '@cli/adapters/types';
import type { MirrorEntry, MirrorTool } from '@cli/types/coordination-export';
import {
  ensureClaudeIncludeStub,
  mirrorModule,
  refreshCopyMirrors,
  unlinkModuleMirrors,
} from '@cli/lib/mirror-runner';
import { linkModule } from '@cli/commands/link';
import { findModule } from '@cli/utils/module-system';
import { unlinkModule } from '@cli/commands/unlink';
import { persistMirrorEntries, persistMirrorEntriesBatchIfCurrent } from '@cli/lib/mirror-coordination';

vi.mock('fs', async () => {
  const actual = await vi.importActual<typeof import('fs')>('fs');
  return {
    ...actual,
    default: actual,
    copyFileSync: vi.fn(actual.copyFileSync),
    lstatSync: vi.fn(actual.lstatSync),
    readlinkSync: vi.fn(actual.readlinkSync),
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

type MirrorChildFailpoint = 'first-target-write' | 'during-recovery' | 'after-commit';

function runMirrorChildAtFailpoint(failpoint: MirrorChildFailpoint) {
  const script = String.raw`
const fs = require('fs');
const path = require('path');
const projectRoot = process.env.AUGX_MIRROR_FIXTURE_ROOT;
const failpoint = process.env.AUGX_MIRROR_FAILPOINT;
const moduleId = 'coding-standards/transaction-demo';
const moduleRoot = path.join(projectRoot, 'augment-extensions', 'coding-standards', 'transaction-demo');
const target = path.join(projectRoot, '.cursor', 'rules', 'augx-coding-standards-transaction-demo.mdc');
if (failpoint === 'first-target-write') {
  const rename = fs.renameSync;
  fs.renameSync = function (from, to) {
    const result = rename.call(fs, from, to);
    if (path.resolve(String(to)) === path.resolve(target)) process.exit(86);
    return result;
  };
}
if (failpoint === 'during-recovery') {
  const unlink = fs.unlinkSync;
  fs.unlinkSync = function (destination) {
    const result = unlink.call(fs, destination);
    if (path.resolve(String(destination)) === path.resolve(target)) process.exit(89);
    return result;
  };
}
const { mirrorModule } = require('./cli/src/lib/mirror-runner.ts');
const rulesRoot = path.join(moduleRoot, 'rules');
const resolved = {
  id: moduleId,
  version: '1.0.0',
  rootPath: moduleRoot,
  rulesFiles: fs.readdirSync(rulesRoot).sort().map((name) => ({
    relativePath: 'rules/' + name,
    content: fs.readFileSync(path.join(rulesRoot, name), 'utf-8'),
  })),
  examplesFiles: [],
};
const commit = failpoint === 'after-commit' ? (result) => {
  const { persistMirrorEntries } = require('./cli/src/lib/mirror-coordination.ts');
  persistMirrorEntries(projectRoot, moduleId, result.entries);
  process.exit(88);
} : undefined;
mirrorModule(resolved, ['cursor', 'windsurf', 'copilot'], {
  projectRoot,
  augxVersion: '0.0.0-test',
  ignorePatterns: [],
  now: () => '2026-12-10T12:00:00Z',
  recordedByTarget: new Map(),
  commit,
});
`;

  return spawnSync(process.execPath, ['-r', 'tsx/cjs', '-e', script], {
    cwd: path.resolve(__dirname, '..'),
    env: {
      ...process.env,
      AUGX_MIRROR_FIXTURE_ROOT: tmp,
      AUGX_MIRROR_FAILPOINT: failpoint,
    },
    encoding: 'utf-8',
    timeout: 20_000,
  });
}

function operationJournals(): string[] {
  const recoveryDir = path.join(tmp, '.augment', 'mirror-recovery');
  if (!fs.existsSync(recoveryDir)) return [];
  return fs.readdirSync(recoveryDir)
    .filter((name) => name.startsWith('operation-') && name.endsWith('.json'))
    .map((name) => path.join(recoveryDir, name));
}

interface UnlinkFixture {
  configPath: string;
  manifestPath: string;
  originalConfig: string;
  originalManifest: string;
  moduleIds: string[];
  entries: Record<string, MirrorEntry[]>;
  targets: string[];
  targetContents: string[];
}

function createUnlinkFixture(moduleIds: string[], tool: MirrorTool = 'cursor'): UnlinkFixture {
  const augmentDir = path.join(tmp, '.augment');
  fs.mkdirSync(augmentDir, { recursive: true });
  const configPath = path.join(augmentDir, 'extensions.json');
  const manifestPath = path.join(augmentDir, 'coordination.json');
  const targets: string[] = [];
  const targetContents: string[] = [];
  const entries: Record<string, MirrorEntry[]> = {};

  moduleIds.forEach((moduleId, index) => {
    const segment = moduleId.replace(/\//g, '-');
    const sourcePath = `fixtures/sources/${segment}.md`;
    const targetPath = tool === 'claude-code'
      ? `.claude/rules/${segment}/rules/${segment}.md`
      : `.cursor/rules/augx-${segment}.mdc`;
    const sourceAbs = path.join(tmp, ...sourcePath.split('/'));
    const targetAbs = path.join(tmp, ...targetPath.split('/'));
    const content = `# ${moduleId} mirror ${index}\n`;
    fs.mkdirSync(path.dirname(sourceAbs), { recursive: true });
    fs.mkdirSync(path.dirname(targetAbs), { recursive: true });
    fs.writeFileSync(sourceAbs, content, 'utf-8');
    fs.writeFileSync(targetAbs, content, 'utf-8');
    targets.push(targetAbs);
    targetContents.push(content);
    entries[moduleId] = [{
      tool,
      sourcePath,
      targetPath,
      mode: 'copy',
      sourceDigest: createHash('sha256').update(content).digest('hex'),
    }];
  });

  const config = {
    version: '1.0.0',
    settings: { keep: true },
    modules: moduleIds.map((name) => ({ name, version: '1.0.0' })),
  };
  const manifest = { sentinel: 'preserve', mirrors: entries };
  const originalConfig = `${JSON.stringify(config, null, 2)}\n`;
  const originalManifest = `${JSON.stringify(manifest, null, 2)}\n`;
  fs.writeFileSync(configPath, originalConfig, 'utf-8');
  fs.writeFileSync(manifestPath, originalManifest, 'utf-8');

  if (tool === 'claude-code') {
    const stubs = moduleIds.map((moduleId) =>
      `<!-- augx-include: .claude/rules/${moduleId.replace(/\//g, '-')}/ -->`
    );
    fs.writeFileSync(path.join(tmp, 'CLAUDE.md'), `# Project rules\n\n${stubs.join('\n')}\n`, 'utf-8');
  }

  return { configPath, manifestPath, originalConfig, originalManifest, moduleIds, entries, targets, targetContents };
}

beforeEach(async () => {
  realFs = await vi.importActual<typeof import('fs')>('fs');
  vi.mocked(fs.copyFileSync).mockImplementation(realFs.copyFileSync);
  vi.mocked(fs.lstatSync).mockImplementation(realFs.lstatSync);
  vi.mocked(fs.readlinkSync).mockImplementation(realFs.readlinkSync);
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

  it('does not mutate targets when the durable recovery journal cannot be installed', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const recoveryDir = path.join(tmp, '.augment', 'mirror-recovery');
    vi.mocked(fs.renameSync).mockImplementation((source, destination) => {
      const destinationAbs = path.resolve(String(destination));
      if (
        destinationAbs.startsWith(`${path.resolve(recoveryDir)}${path.sep}`) &&
        path.basename(destinationAbs).startsWith('operation-')
      ) {
        throw injectedIoError();
      }
      return realFs.renameSync(source, destination);
    });

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context()))
      .toThrow('.augment/mirror-recovery');
    for (const target of targets) expect(fs.existsSync(target)).toBe(false);
    expect(operationJournals()).toEqual([]);
  });

  it('recovers a child-process interruption and remains idempotent if recovery is interrupted', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const interrupted = runMirrorChildAtFailpoint('first-target-write');
    expect(interrupted.status).toBe(86);
    expect(fs.existsSync(targets[0])).toBe(true);
    expect(fs.existsSync(targets[1])).toBe(false);
    expect(operationJournals()).toHaveLength(1);

    const recoveryInterruption = runMirrorChildAtFailpoint('during-recovery');
    expect(recoveryInterruption.status).toBe(89);
    expect(fs.existsSync(targets[0])).toBe(false);
    expect(operationJournals()).toHaveLength(1);

    const completed = mirrorModule(moduleFromDisk(), GENERATED_TOOLS, {
      ...context(),
      commit: (result) => persistMirrorEntries(tmp, MODULE_ID, result.entries),
    });
    expect(completed.entries).toHaveLength(3);
    const manifestPath = path.join(tmp, '.augment', 'coordination.json');
    const ownedEntries = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')).mirrors[MODULE_ID];
    expect(ownedEntries).toEqual(completed.entries);
    const bytesAfterCompletion = targets.map((target) => fs.readFileSync(target, 'utf-8'));
    for (const target of targets) expect(fs.existsSync(target)).toBe(true);
    expect(operationJournals()).toEqual([]);

    const repeated = mirrorModule(moduleFromDisk(), GENERATED_TOOLS, {
      ...context(new Map(ownedEntries.map((entry: MirrorEntry) => [entry.targetPath, entry]))),
    });
    expect(repeated.entries).toEqual(completed.entries);
    expect(targets.map((target) => fs.readFileSync(target, 'utf-8'))).toEqual(bytesAfterCompletion);
    expect(operationJournals()).toEqual([]);
  });

  it('runs pending recovery before copy refresh and unlink', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const refreshInterruption = runMirrorChildAtFailpoint('first-target-write');
    expect(refreshInterruption.status).toBe(86);

    const refreshed = refreshCopyMirrors(moduleFromDisk(), {
      projectRoot: tmp,
      augxVersion: '0.0.0-test',
      ignorePatterns: [],
      now: NOW,
    });
    expect(refreshed.failed).toEqual([]);
    expect(fs.existsSync(targets[0])).toBe(false);
    expect(operationJournals()).toEqual([]);

    const unlinkInterruption = runMirrorChildAtFailpoint('first-target-write');
    expect(unlinkInterruption.status).toBe(86);
    unlinkModuleMirrors(tmp, MODULE_ID, []);
    expect(targets.every((target) => !fs.existsSync(target))).toBe(true);
    expect(operationJournals()).toEqual([]);
  });

  it('preserves a target edited after interruption and performs no recovery writes', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const interrupted = runMirrorChildAtFailpoint('first-target-write');
    expect(interrupted.status).toBe(86);
    const edited = '# user edit made after the interrupted operation\n';
    fs.writeFileSync(targets[0], edited, 'utf-8');

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context()))
      .toThrow('.cursor/rules/augx-coding-standards-transaction-demo.mdc');

    expect(fs.readFileSync(targets[0], 'utf-8')).toBe(edited);
    expect(fs.existsSync(targets[1])).toBe(false);
    expect(fs.existsSync(targets[2])).toBe(false);
    expect(operationJournals()).toHaveLength(1);
  });

  it('finalizes a journal when ownership committed before process termination', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const interrupted = runMirrorChildAtFailpoint('after-commit');
    expect(interrupted.status).toBe(88);
    const manifestPath = path.join(tmp, '.augment', 'coordination.json');
    const ownedEntries = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')).mirrors[MODULE_ID];
    expect(ownedEntries).toHaveLength(3);
    expect(operationJournals()).toHaveLength(1);
    const bytesBeforeRecovery = targets.map((target) => fs.readFileSync(target, 'utf-8'));

    const result = mirrorModule(moduleFromDisk(), GENERATED_TOOLS, {
      ...context(new Map(ownedEntries.map((entry: MirrorEntry) => [entry.targetPath, entry]))),
    });

    expect(result.entries).toEqual(ownedEntries);
    expect(targets.map((target) => fs.readFileSync(target, 'utf-8'))).toEqual(bytesBeforeRecovery);
    expect(operationJournals()).toEqual([]);
  });

  it('preserves targets when another module claims an interrupted target', () => {
    const targets = GENERATED_TOOLS.map(generatedTarget);
    const interrupted = runMirrorChildAtFailpoint('first-target-write');
    expect(interrupted.status).toBe(86);
    const targetPath = path.relative(tmp, targets[0]).split(path.sep).join('/');
    const claimedEntry: MirrorEntry = {
      tool: 'cursor',
      sourcePath: 'fixtures/other-module/rules/index.md',
      targetPath,
      mode: 'copy',
      sourceDigest: 'a'.repeat(64),
    };
    fs.mkdirSync(path.dirname(path.join(tmp, '.augment', 'coordination.json')), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ mirrors: { 'other/module': [claimedEntry] } }),
      'utf-8'
    );
    const bytesBeforeRecovery = fs.readFileSync(targets[0], 'utf-8');

    expect(() => mirrorModule(moduleFromDisk(), GENERATED_TOOLS, context()))
      .toThrow(targetPath);

    expect(fs.readFileSync(targets[0], 'utf-8')).toBe(bytesBeforeRecovery);
    expect(fs.existsSync(targets[1])).toBe(false);
    expect(operationJournals()).toHaveLength(1);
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

  it('preserves linked config when link persistence partially writes then fails', async () => {
    const augmentDir = path.join(tmp, '.augment');
    fs.mkdirSync(augmentDir, { recursive: true });
    const configPath = path.join(augmentDir, 'extensions.json');
    const originalConfig = '{\n  "version": "1.0.0",\n  "modules": []\n}\n';
    fs.writeFileSync(configPath, originalConfig, 'utf-8');
    const coordinationPath = path.join(augmentDir, 'coordination.json');
    const originalCoordination = '{\n  "sentinel": "preserve"\n}\n';
    fs.writeFileSync(coordinationPath, originalCoordination, 'utf-8');
    let injected = false;
    vi.mocked(fs.writeFileSync).mockImplementation(((filePath, ...args) => {
      const candidate = String(filePath);
      if (
        !injected &&
        path.basename(candidate) === 'extensions.json' &&
        path.basename(path.dirname(candidate)).startsWith('.extensions-config-')
      ) {
        injected = true;
        realFs.writeFileSync(filePath as never, '{"partial":', 'utf-8');
        throw injectedIoError();
      }
      return realFs.writeFileSync(filePath as never, ...args as never[]);
    }) as typeof fs.writeFileSync);

    await expect(linkModule(LINK_MODULE_ID, { mirror: 'windsurf' }, tmp))
      .rejects.toThrow(/previous configuration was preserved/);

    expect(injected).toBe(true);
    expect(fs.readFileSync(configPath, 'utf-8')).toBe(originalConfig);
    expect(fs.readFileSync(coordinationPath, 'utf-8')).toBe(originalCoordination);
    expect(fs.readdirSync(augmentDir).filter((name) => name.startsWith('.extensions-config-'))).toEqual([]);
    expect(fs.existsSync(generatedTargetFor(LINK_MODULE_ID, 'windsurf'))).toBe(false);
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

  it('links the local source version and matches copy mirror digests to source bytes', async () => {
    const augmentDir = path.join(tmp, '.augment');
    fs.mkdirSync(augmentDir, { recursive: true });
    fs.writeFileSync(
      path.join(augmentDir, 'extensions.json'),
      JSON.stringify({ version: '1.0.0', modules: [] }),
      'utf-8'
    );
    fs.writeFileSync(path.join(augmentDir, 'coordination.json'), JSON.stringify({ sentinel: 'preserve' }), 'utf-8');

    const sourceModule = findModule(LINK_MODULE_ID);
    if (!sourceModule) throw new Error(`Missing local test module ${LINK_MODULE_ID}`);

    await linkModule(LINK_MODULE_ID, {
      version: sourceModule.metadata.version,
      mirror: 'claude-code',
    }, tmp);

    const config = JSON.parse(fs.readFileSync(path.join(augmentDir, 'extensions.json'), 'utf-8'));
    expect(config.modules[0].version).toBe(sourceModule.metadata.version);
    const manifest = JSON.parse(fs.readFileSync(path.join(augmentDir, 'coordination.json'), 'utf-8'));
    const entries = manifest.mirrors[LINK_MODULE_ID] as MirrorEntry[];
    expect(entries.length).toBeGreaterThan(0);

    for (const entry of entries) {
      const sourceAbs = path.resolve(tmp, entry.sourcePath);
      const targetAbs = path.resolve(tmp, entry.targetPath);
      const sourceDigest = createHash('sha256').update(fs.readFileSync(sourceAbs)).digest('hex');
      const targetDigest = createHash('sha256').update(fs.readFileSync(targetAbs)).digest('hex');
      expect(targetDigest).toBe(sourceDigest);
      if (entry.mode === 'copy') expect(entry.sourceDigest).toBe(sourceDigest);
    }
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

  describe('unlink recovery', () => {
    it('removes a single module and its managed mirror on success', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);

      await unlinkModule(LINK_MODULE_ID, {}, tmp);

      expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules).toEqual([]);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8'))).toEqual({ sentinel: 'preserve' });
      expect(fs.existsSync(fixture.targets[0])).toBe(false);
    });

    it('removes all collection mirrors and stubs in one successful operation', async () => {
      const moduleIds = ['coding-standards/html', 'coding-standards/css', 'coding-standards/js'];
      const fixture = createUnlinkFixture(moduleIds, 'claude-code');
      const claudePath = path.join(tmp, 'CLAUDE.md');

      await unlinkModule('collections/html-css-js', {}, tmp);

      expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules).toEqual([]);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8'))).toEqual({ sentinel: 'preserve' });
      fixture.targets.forEach((target) => expect(fs.existsSync(target)).toBe(false));
      expect(fs.readFileSync(claudePath, 'utf-8')).toBe('# Project rules\n\n');
    });

    it('unlinks one Claude stub while preserving another stub and surrounding project text', async () => {
      const moduleIds = ['coding-standards/html', 'coding-standards/css'];
      const fixture = createUnlinkFixture(moduleIds, 'claude-code');
      const claudePath = path.join(tmp, 'CLAUDE.md');
      const removedStub = '<!-- augx-include: .claude/rules/coding-standards-html/ -->';
      const retainedStub = '<!-- augx-include: .claude/rules/coding-standards-css/ -->';

      await unlinkModule(moduleIds[0], {}, tmp);

      const after = fs.readFileSync(claudePath, 'utf-8');
      expect(after).toContain('# Project rules\n\n');
      expect(after).not.toContain(removedStub);
      expect(after).toContain(retainedStub);
      expect(after).toContain('AUGX CLAUDE MIRROR INCLUDES START');
      expect(fs.existsSync(fixture.targets[0])).toBe(false);
      expect(fs.existsSync(fixture.targets[1])).toBe(true);
      const manifest = JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8'));
      expect(manifest.mirrors[moduleIds[0]]).toBeUndefined();
      expect(manifest.mirrors[moduleIds[1]]).toEqual(fixture.entries[moduleIds[1]]);
    });

    it('refuses an edited Claude ownership region before mirror targets or metadata change', async () => {
      const augmentDir = path.join(tmp, '.augment');
      fs.mkdirSync(augmentDir, { recursive: true });
      const configPath = path.join(augmentDir, 'extensions.json');
      const originalConfig = `${JSON.stringify({ version: '1.0.0', modules: [] }, null, 2)}\n`;
      fs.writeFileSync(configPath, originalConfig, 'utf-8');
      const manifestPath = path.join(augmentDir, 'coordination.json');
      const originalManifest = '{\n  "sentinel": "preserve"\n}\n';
      fs.writeFileSync(manifestPath, originalManifest, 'utf-8');

      const claudePath = path.join(tmp, 'CLAUDE.md');
      fs.writeFileSync(claudePath, '# User instructions\n', 'utf-8');
      ensureClaudeIncludeStub(tmp, LINK_MODULE_ID, 'add');
      const unedited = fs.readFileSync(claudePath, 'utf-8');
      const originalClaude = unedited.replace(
        '.claude/rules/coding-standards-typescript/',
        '.claude/rules/user-edited-typescript/'
      );
      fs.writeFileSync(claudePath, originalClaude, 'utf-8');

      const linkResult = await linkModule(LINK_MODULE_ID, { mirror: 'claude-code' }, tmp)
        .then(() => undefined, (error: unknown) => error);
      expect(linkResult).toBeInstanceOf(Error);
      const refusalMessage = linkResult instanceof Error ? linkResult.message : String(linkResult);
      expect(refusalMessage).toContain('Claude include ownership');
      expect(refusalMessage).toContain('Restore the include region from a backup');
      expect(refusalMessage).toContain('CLAUDE.md was not changed');

      expect(fs.readFileSync(configPath, 'utf-8')).toBe(originalConfig);
      expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(originalManifest);
      expect(fs.readFileSync(claudePath, 'utf-8')).toBe(originalClaude);
      const moduleSegment = LINK_MODULE_ID.replace(/\//g, '-');
      expect(fs.existsSync(path.join(tmp, '.claude', 'rules', moduleSegment))).toBe(false);
    });

    it('keeps a single module linked and restores a target when removal fails after deleting it', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      const [target] = fixture.targets;
      let injected = false;
      vi.mocked(fs.unlinkSync).mockImplementation((filePath) => {
        if (!injected && path.resolve(String(filePath)) === path.resolve(target)) {
          injected = true;
          realFs.unlinkSync(filePath);
          throw injectedIoError();
        }
        return realFs.unlinkSync(filePath);
      });

      await expect(unlinkModule(LINK_MODULE_ID, {}, tmp))
        .rejects.toThrow(/injected/);

      expect(fs.readFileSync(fixture.configPath, 'utf-8')).toBe(fixture.originalConfig);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors[LINK_MODULE_ID])
        .toEqual(fixture.entries[LINK_MODULE_ID]);
      expect(fs.readFileSync(target, 'utf-8')).toBe(fixture.targetContents[0]);
    });

    it('restores mirror files and the Claude stub when stub replacement fails', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID], 'claude-code');
      const claudePath = path.join(tmp, 'CLAUDE.md');
      const originalClaude = fs.readFileSync(claudePath, 'utf-8');
      let injected = false;
      vi.mocked(fs.renameSync).mockImplementation((oldPath, newPath) => {
        if (!injected && path.resolve(String(newPath)) === path.resolve(claudePath)) {
          injected = true;
          throw injectedIoError();
        }
        return realFs.renameSync(oldPath, newPath);
      });

      await expect(unlinkModule(LINK_MODULE_ID, {}, tmp))
        .rejects.toThrow(/injected/);

      expect(fs.readFileSync(fixture.configPath, 'utf-8')).toBe(fixture.originalConfig);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors[LINK_MODULE_ID])
        .toEqual(fixture.entries[LINK_MODULE_ID]);
      expect(fs.readFileSync(fixture.targets[0], 'utf-8')).toBe(fixture.targetContents[0]);
      expect(fs.readFileSync(claudePath, 'utf-8')).toBe(originalClaude);
    });

    it('restores removed targets when coordination-manifest persistence fails', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      vi.mocked(fs.renameSync).mockImplementation((oldPath, newPath) => {
        if (
          path.basename(String(oldPath)).startsWith('.coordination.json.') &&
          path.resolve(String(newPath)) === path.resolve(fixture.manifestPath)
        ) throw injectedIoError();
        return realFs.renameSync(oldPath, newPath);
      });

      await expect(unlinkModule(LINK_MODULE_ID, {}, tmp)).rejects.toThrow(/injected|persist/i);

      expect(fs.readFileSync(fixture.configPath, 'utf-8')).toBe(fixture.originalConfig);
      expect(fs.readFileSync(fixture.manifestPath, 'utf-8')).toBe(fixture.originalManifest);
      expect(fs.readFileSync(fixture.targets[0], 'utf-8')).toBe(fixture.targetContents[0]);
    });

    it('restores mirror ownership and targets when extension-config persistence fails', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      vi.mocked(fs.renameSync).mockImplementation((oldPath, newPath) => {
        if (path.resolve(String(newPath)) === path.resolve(fixture.configPath)) throw injectedIoError();
        return realFs.renameSync(oldPath, newPath);
      });

      await expect(unlinkModule(LINK_MODULE_ID, {}, tmp))
        .rejects.toThrow(/Could not save .*extensions\.json/);

      expect(fs.readFileSync(fixture.configPath, 'utf-8')).toBe(fixture.originalConfig);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')))
        .toEqual(JSON.parse(fixture.originalManifest));
      expect(fs.readFileSync(fixture.targets[0], 'utf-8')).toBe(fixture.targetContents[0]);
    });

    it('preserves config, mirror ownership, and targets when the atomic config temp write fails', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      let injected = false;
      vi.mocked(fs.writeFileSync).mockImplementation(((filePath, ...args) => {
        const candidate = String(filePath);
        if (
          !injected &&
          path.basename(candidate) === 'extensions.json' &&
          path.basename(path.dirname(candidate)).startsWith('.extensions-config-')
        ) {
          injected = true;
          realFs.writeFileSync(filePath as never, '{"partial":', 'utf-8');
          throw injectedIoError();
        }
        return realFs.writeFileSync(filePath as never, ...args as never[]);
      }) as typeof fs.writeFileSync);

      await expect(unlinkModule(LINK_MODULE_ID, {}, tmp))
        .rejects.toThrow(/Could not save .*extensions\.json/);

      expect(fs.readFileSync(fixture.configPath, 'utf-8')).toBe(fixture.originalConfig);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')))
        .toEqual(JSON.parse(fixture.originalManifest));
      expect(fs.readFileSync(fixture.targets[0], 'utf-8')).toBe(fixture.targetContents[0]);
    });

    it('unlinks the module while preserving hand-edited targets and releasing ownership', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      const editedContent = '# user-owned edit\n';
      fs.writeFileSync(fixture.targets[0], editedContent, 'utf-8');

      await unlinkModule(LINK_MODULE_ID, {}, tmp);

      expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules).toEqual([]);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors?.[LINK_MODULE_ID]).toBeUndefined();
      expect(fs.readFileSync(fixture.targets[0], 'utf-8')).toBe(editedContent);
    });

    it('unlinks a module with a redirected symlink and releases its ownership', async () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      const entry = fixture.entries[LINK_MODULE_ID][0];
      const alternateSource = path.join(tmp, 'fixtures', 'sources', 'alternate.md');
      fixture.entries[LINK_MODULE_ID] = [{
        tool: entry.tool,
        sourcePath: entry.sourcePath,
        targetPath: entry.targetPath,
        mode: 'symlink',
      }];
      const manifest = JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8'));
      manifest.mirrors[LINK_MODULE_ID] = fixture.entries[LINK_MODULE_ID];
      fixture.originalManifest = `${JSON.stringify(manifest, null, 2)}\n`;
      fs.writeFileSync(fixture.manifestPath, fixture.originalManifest, 'utf-8');

      const target = path.resolve(fixture.targets[0]);
      vi.mocked(fs.lstatSync).mockImplementation(((filePath) => {
        if (path.resolve(String(filePath)) === target) {
          return { isSymbolicLink: () => true } as unknown as fs.Stats;
        }
        return realFs.lstatSync(filePath);
      }) as typeof fs.lstatSync);
      vi.mocked(fs.readlinkSync).mockImplementation(((filePath) => {
        if (path.resolve(String(filePath)) === target) return alternateSource;
        return realFs.readlinkSync(filePath);
      }) as typeof fs.readlinkSync);

      await unlinkModule(LINK_MODULE_ID, {}, tmp);

      expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules.map((m: { name: string }) => m.name))
        .toEqual([]);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors?.[LINK_MODULE_ID]).toBeUndefined();
      expect(fs.lstatSync(fixture.targets[0]).isSymbolicLink()).toBe(true);
      expect(fs.readlinkSync(fixture.targets[0])).toBe(alternateSource);
    });

    it('unlinks a collection, removes clean targets, and releases ownership of hand-edited targets', async () => {
      const moduleIds = ['coding-standards/html', 'coding-standards/css', 'coding-standards/js'];
      const fixture = createUnlinkFixture(moduleIds);
      const editedContent = '# user-owned collection edit\n';
      fs.writeFileSync(fixture.targets[1], editedContent, 'utf-8');

      await unlinkModule('collections/html-css-js', {}, tmp);

      expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules.map((m: { name: string }) => m.name))
        .toEqual([]);
      expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors).toBeUndefined();
      expect(fs.existsSync(fixture.targets[0])).toBe(false);
      expect(fs.readFileSync(fixture.targets[1], 'utf-8')).toBe(editedContent);
      expect(fs.existsSync(fixture.targets[2])).toBe(false);
    });

    it('refuses to overwrite mirror ownership changed after planning', () => {
      const fixture = createUnlinkFixture([LINK_MODULE_ID]);
      const expected = new Map([[LINK_MODULE_ID, fixture.entries[LINK_MODULE_ID]]]);
      const replacements = new Map([[LINK_MODULE_ID, [] as MirrorEntry[]]]);
      const concurrentManifest = JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8'));
      concurrentManifest.mirrors[LINK_MODULE_ID][0].targetPath = '.cursor/rules/newer-owner.mdc';
      fs.writeFileSync(fixture.manifestPath, JSON.stringify(concurrentManifest), 'utf-8');
      const beforeAttempt = fs.readFileSync(fixture.manifestPath, 'utf-8');

      expect(() => persistMirrorEntriesBatchIfCurrent(tmp, expected, replacements))
        .toThrow(/changed during unlink/);
      expect(fs.readFileSync(fixture.manifestPath, 'utf-8')).toBe(beforeAttempt);
    });

    it.each([1, 2, 3])(
      'restores all collection members when target removal fails at position %i',
      async (failAt) => {
        const moduleIds = ['coding-standards/html', 'coding-standards/css', 'coding-standards/js'];
        const fixture = createUnlinkFixture(moduleIds);
        const failedTarget = fixture.targets[failAt - 1];
        let injected = false;
        vi.mocked(fs.unlinkSync).mockImplementation((filePath) => {
          if (!injected && path.resolve(String(filePath)) === path.resolve(failedTarget)) {
            injected = true;
            realFs.unlinkSync(filePath);
            throw injectedIoError();
          }
          return realFs.unlinkSync(filePath);
        });

        await expect(unlinkModule('collections/html-css-js', {}, tmp)).rejects.toThrow(/injected/);

        expect(JSON.parse(fs.readFileSync(fixture.configPath, 'utf-8')).modules.map((m: { name: string }) => m.name))
          .toEqual(moduleIds);
        expect(JSON.parse(fs.readFileSync(fixture.manifestPath, 'utf-8')).mirrors)
          .toEqual(fixture.entries);
        fixture.targets.forEach((target, index) => {
          expect(fs.readFileSync(target, 'utf-8')).toBe(fixture.targetContents[index]);
        });
      }
    );
  });
});
