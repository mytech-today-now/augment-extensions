import { spawn, type ChildProcess } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { persistMirrorEntries } from '../../lib/mirror-coordination';
import { registerSkillInCoordination } from '../skill-system';
import { syncBeadsToCoordination } from '../beads-sync';
import { syncOpenSpecToCoordination } from '../openspec-sync';
import { trackFileChange, trackFileChanges } from '../file-tracking';
import { migrateExistingData } from '../migrate';
import * as coordinationStore from '../coordination-manifest';
import {
  CoordinationManifestLockTimeoutError,
  CoordinationManifestPersistenceError
} from '../coordination-manifest';

const originalRename = vi.hoisted(() => ({
  renameSync: null as ((...args: any[]) => any) | null,
  writeFileSync: null as ((...args: any[]) => any) | null
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  originalRename.renameSync = actual.renameSync as any;
  originalRename.writeFileSync = actual.writeFileSync as any;
  return {
    ...actual,
    renameSync: vi.fn((...args: any[]) => originalRename.renameSync!(...args)),
    writeFileSync: vi.fn((...args: any[]) => originalRename.writeFileSync!(...args))
  };
});

const fixtureRoots: string[] = [];
const children: ChildProcess[] = [];

function createFixture(): { root: string; manifestPath: string } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-coordination-persistence-'));
  fixtureRoots.push(root);
  const augmentDir = path.join(root, '.augment');
  fs.mkdirSync(augmentDir, { recursive: true });
  const manifestPath = path.join(augmentDir, 'coordination.json');
  const manifest = {
    version: '1.0.0',
    lastUpdated: '2026-12-01T00:00:00.000Z',
    specs: {
      'existing-spec': {
        path: 'openspec/specs/existing-spec.md',
        status: 'active',
        relatedTasks: [],
        relatedRules: [],
        affectedFiles: ['src/**'],
        dependencies: []
      }
    },
    tasks: {
      'bd-integration': {
        title: 'Integration task',
        status: 'open',
        relatedSpecs: [],
        relatedRules: [],
        outputFiles: [],
        dependencies: []
      }
    },
    rules: {
      'integration-rule': {
        path: 'rules/integration.md',
        appliesTo: { filePatterns: ['src/**'], specs: [], tasks: [] },
        priority: 'medium'
      }
    },
    files: {},
    export: { targets: ['cursor'], ignore: ['**/examples/**'], mirror: false },
    mirrors: {
      'existing-module': [{ tool: 'cursor', sourcePath: 'source.md', targetPath: 'existing.mdc', mode: 'copy' }]
    },
    extensionBlock: { nested: ['preserve', { enabled: true }] }
  };
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');
  return { root, manifestPath };
}

function validLockOwner(overrides: Partial<{
  pid: number;
  token: string;
  startedAt: string;
  hostname: string;
}> = {}): { pid: number; token: string; startedAt: string; hostname: string } {
  return {
    pid: process.pid,
    token: 'a'.repeat(32),
    startedAt: new Date().toISOString(),
    hostname: os.hostname(),
    ...overrides
  };
}

async function waitForFile(filePath: string, timeoutMs = 10000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (fs.existsSync(filePath)) return;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Timed out waiting for fixture signal: ${path.basename(filePath)}`);
}

function waitForExit(child: ChildProcess): Promise<{ code: number | null; stderr: string }> {
  return new Promise(resolve => {
    let stderr = '';
    child.stderr?.setEncoding('utf-8');
    child.stderr?.on('data', chunk => { stderr += String(chunk); });
    child.once('exit', code => resolve({ code, stderr }));
  });
}

afterEach(() => {
  for (const child of children.splice(0)) {
    if (child.exitCode === null && child.signalCode === null) child.kill();
  }
  const renameMock = vi.mocked(fs.renameSync);
  renameMock.mockReset();
  renameMock.mockImplementation((...args: any[]) => originalRename.renameSync!(...args));
  const writeMock = vi.mocked(fs.writeFileSync);
  writeMock.mockReset();
  writeMock.mockImplementation((...args: any[]) => originalRename.writeFileSync!(...args));
  vi.restoreAllMocks();
  for (const root of fixtureRoots.splice(0)) {
    const absoluteRoot = path.resolve(root);
    const tempRoot = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!absoluteRoot.startsWith(tempRoot)) {
      throw new Error('Refusing to remove a coordination fixture outside the temp directory');
    }
    fs.rmSync(absoluteRoot, { recursive: true, force: true });
  }
});

describe('coordination manifest persistence', () => {
  it('serializes disjoint updates from competing processes', async () => {
    const { root, manifestPath } = createFixture();
    const repoRoot = process.cwd();
    const worker = String.raw`
      const fs = require('node:fs');
      const path = require('node:path');
      const [manifestPath, writerId, role, fixtureRoot, repoRoot] = process.argv.slice(1);
      const lockPath = manifestPath + '.lock';
      if (role === 'contender') {
        const openSync = fs.openSync;
        fs.openSync = function (filePath, ...args) {
          try {
            return openSync.call(fs, filePath, ...args);
          } catch (error) {
            if (String(filePath) === lockPath && error.code === 'EEXIST') {
              fs.writeFileSync(path.join(fixtureRoot, 'contender-contended'), 'yes');
            }
            throw error;
          }
        };
      }
      const { updateCoordinationManifestSync } = require(path.join(repoRoot, 'cli/src/utils/coordination-manifest.ts'));
      updateCoordinationManifestSync(manifestPath, manifest => {
        if (role === 'holder') {
          fs.writeFileSync(path.join(fixtureRoot, 'holder-entered'), 'yes');
          const signal = new Int32Array(new SharedArrayBuffer(4));
          while (!fs.existsSync(path.join(fixtureRoot, 'release-holder'))) Atomics.wait(signal, 0, 0, 10);
        } else {
          fs.writeFileSync(path.join(fixtureRoot, 'contender-entered'), 'yes');
        }
        manifest.extensionBlock[writerId] = { committed: true };
      });
    `;

    const tsNodeRegister = require.resolve('ts-node/register/transpile-only');
    const start = (writerId: string, role: string): ChildProcess => {
      const child = spawn(process.execPath, [
        '-r', tsNodeRegister,
        '-e', worker,
        manifestPath,
        writerId,
        role,
        root,
        repoRoot
      ], { cwd: repoRoot, stdio: ['ignore', 'ignore', 'pipe'] });
      children.push(child);
      return child;
    };

    const holder = start('holder', 'holder');
    await waitForFile(path.join(root, 'holder-entered'));
    const contender = start('contender', 'contender');
    await waitForFile(path.join(root, 'contender-contended'));
    expect(fs.existsSync(path.join(root, 'contender-entered'))).toBe(false);

    fs.writeFileSync(path.join(root, 'release-holder'), 'yes');
    const [holderExit, contenderExit] = await Promise.all([waitForExit(holder), waitForExit(contender)]);
    expect(holderExit).toEqual({ code: 0, stderr: '' });
    expect(contenderExit).toEqual({ code: 0, stderr: '' });

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(manifest.extensionBlock).toMatchObject({
      holder: { committed: true },
      contender: { committed: true },
      nested: ['preserve', { enabled: true }]
    });
  }, 20000);

  it('keeps the previous valid manifest when atomic replacement fails', () => {
    const { manifestPath } = createFixture();
    const before = fs.readFileSync(manifestPath, 'utf-8');
    vi.mocked(fs.renameSync).mockImplementation(() => {
      throw new Error('INJECTED_RENAME_FAILURE');
    });

    expect(() => coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
      manifest.tasks['bd-new'] = { title: 'must not persist' };
    })).toThrow(CoordinationManifestPersistenceError);

    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(before);
    expect(() => JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))).not.toThrow();
    expect(fs.readdirSync(path.dirname(manifestPath)).some(name => name.endsWith('.tmp'))).toBe(false);
  });

  it('keeps the previous manifest when writing the staged replacement fails', () => {
    const { manifestPath } = createFixture();
    const before = fs.readFileSync(manifestPath, 'utf-8');
    vi.mocked(fs.writeFileSync).mockImplementation((fileOrDescriptor: any, ...args: any[]) => {
      if (typeof fileOrDescriptor === 'number') {
        originalRename.writeFileSync!(fileOrDescriptor, 'partial JSON', 'utf-8');
        throw new Error('INJECTED_TEMP_WRITE_FAILURE');
      }
      return originalRename.writeFileSync!(fileOrDescriptor, ...args);
    });

    expect(() => coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
      manifest.tasks['bd-new'] = { title: 'must not persist' };
    })).toThrow(CoordinationManifestPersistenceError);

    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(before);
    expect(() => JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))).not.toThrow();
    expect(fs.readdirSync(path.dirname(manifestPath)).some(name => name.endsWith('.tmp'))).toBe(false);
  });

  it('fails closed with path-specific guidance when the lock owner record is missing', () => {
    const { manifestPath } = createFixture();
    const before = fs.readFileSync(manifestPath, 'utf-8');
    const lockPath = `${manifestPath}.lock`;
    const lockDescriptor = fs.openSync(lockPath, 'wx');
    fs.closeSync(lockDescriptor);

    let failure: unknown;
    try {
      coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
        manifest.tasks['bd-new'] = { title: 'must not persist' };
      }, { lockTimeoutMs: 30 });
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(CoordinationManifestLockTimeoutError);
    expect((failure as Error).message).toContain(lockPath);
    expect((failure as Error).message).toMatch(/verify|confirm/i);

    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(before);
    expect(() => JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))).not.toThrow();
    expect(fs.readFileSync(lockPath, 'utf-8')).toBe('');
    fs.unlinkSync(lockPath);
  });

  it('does not reclaim a present PID that may have been reused', () => {
    const { manifestPath } = createFixture();
    const before = fs.readFileSync(manifestPath, 'utf-8');
    const lockPath = `${manifestPath}.lock`;
    const ownerBytes = `${JSON.stringify(validLockOwner())}\n`;
    fs.writeFileSync(lockPath, ownerBytes, 'utf-8');

    let failure: unknown;
    try {
      coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
        manifest.tasks['bd-new'] = { title: 'must not persist' };
      }, { lockTimeoutMs: 30 });
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(CoordinationManifestLockTimeoutError);
    expect((failure as Error).message).toContain(lockPath);
    expect((failure as Error).message).toMatch(/present|reused/i);
    expect(fs.readFileSync(lockPath, 'utf-8')).toBe(ownerBytes);
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(before);
    fs.unlinkSync(lockPath);
  });

  it('fails closed when the operating system cannot verify owner liveness', () => {
    const { manifestPath } = createFixture();
    const before = fs.readFileSync(manifestPath, 'utf-8');
    const lockPath = `${manifestPath}.lock`;
    const ownerBytes = `${JSON.stringify(validLockOwner({ pid: 987654321 }))}\n`;
    fs.writeFileSync(lockPath, ownerBytes, 'utf-8');
    vi.spyOn(process, 'kill').mockImplementation(() => {
      const error = new Error('sensitive process details') as NodeJS.ErrnoException;
      error.code = 'EPERM';
      throw error;
    });

    let failure: unknown;
    try {
      coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
        manifest.tasks['bd-new'] = { title: 'must not persist' };
      }, { lockTimeoutMs: 30 });
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(CoordinationManifestLockTimeoutError);
    expect((failure as Error).message).toContain(lockPath);
    expect((failure as Error).message).toMatch(/could not confirm|unable to verify/i);
    expect((failure as Error).message).not.toContain('sensitive process details');
    expect(fs.readFileSync(lockPath, 'utf-8')).toBe(ownerBytes);
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(before);
    fs.unlinkSync(lockPath);
  });

  it('does not release a lock whose owner token changed', () => {
    const { manifestPath } = createFixture();
    const lockPath = `${manifestPath}.lock`;
    let replacementToken = '';

    coordinationStore.updateCoordinationManifestSync(manifestPath, manifest => {
      const owner = JSON.parse(fs.readFileSync(lockPath, 'utf-8')) as ReturnType<typeof validLockOwner>;
      replacementToken = owner.token === 'f'.repeat(32) ? 'e'.repeat(32) : 'f'.repeat(32);
      fs.writeFileSync(lockPath, `${JSON.stringify({ ...owner, token: replacementToken })}\n`, 'utf-8');
      manifest.tasks['bd-new'] = { title: 'persisted before token mismatch' };
    });

    expect(JSON.parse(fs.readFileSync(lockPath, 'utf-8')).token).toBe(replacementToken);
    expect(JSON.parse(fs.readFileSync(manifestPath, 'utf-8')).tasks['bd-new']).toEqual({
      title: 'persisted before token mismatch'
    });
    fs.unlinkSync(lockPath);
  });

  it('routes Beads, OpenSpec, mirror, skill, and file tracking updates through the shared store', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const specDir = path.join(openSpecDir, 'specs');
    fs.mkdirSync(specDir, { recursive: true });
    fs.writeFileSync(path.join(specDir, 'existing-spec.md'), '# Existing OpenSpec document\n', 'utf-8');
    fs.writeFileSync(path.join(specDir, 'from-openspec.md'), [
      '---',
      'id: from-openspec',
      'status: active',
      'relatedTasks: []',
      'relatedRules: []',
      'affectedFiles:',
      '  - src/**',
      'dependencies: []',
      '---',
      '# Integration spec',
      ''
    ].join('\n'), 'utf-8');

    const beadsDir = path.join(root, '.beads');
    fs.mkdirSync(beadsDir, { recursive: true });
    const beadsPath = path.join(beadsDir, 'issues.jsonl');
    const bead = {
      _type: 'issue',
      id: 'bd-from-beads',
      title: 'Beads integration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z',
      spec: 'from-openspec'
    };
    const existingBead = { ...bead, id: 'bd-integration', title: 'Integration task' };
    fs.writeFileSync(beadsPath, `${JSON.stringify(bead)}\n${JSON.stringify(existingBead)}\n`, 'utf-8');

    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    const openSpecStats = syncOpenSpecToCoordination(openSpecDir, manifestPath);
    const beadsStats = syncBeadsToCoordination(beadsPath, manifestPath);
    trackFileChange('src/created.ts', 'bd-integration', true, manifestPath);
    trackFileChanges([{ filePath: 'src/modified.ts', taskId: 'bd-integration', isNew: false }], manifestPath);
    persistMirrorEntries(root, 'new-module', [
      { tool: 'cursor', sourcePath: 'modules/new-module/rules/main.md', targetPath: '.cursor/rules/augx-new-module.mdc', mode: 'copy' }
    ]);

    const originalCwd = process.cwd();
    try {
      process.chdir(root);
      registerSkillInCoordination({
        metadata: {
          id: 'integration-skill',
          name: 'Integration Skill',
          version: '1.0.0',
          category: 'utility',
          tokenBudget: 100
        },
        content: '# Integration Skill',
        filePath: path.join(root, 'skills', 'integration-skill.md')
      }, 'bd-integration');
    } finally {
      process.chdir(originalCwd);
    }

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(openSpecStats).toEqual({ added: 1, updated: 0, removed: 0 });
    expect(beadsStats).toEqual({ added: 1, updated: 0, removed: 0 });
    expect(manifest.specs['from-openspec'].status).toBe('active');
    expect(manifest.tasks['bd-from-beads'].relatedSpecs).toEqual(['from-openspec']);
    expect(manifest.files['src/created.ts'].createdBy).toBe('bd-integration');
    expect(manifest.files['src/modified.ts'].modifiedBy).toEqual(['bd-integration']);
    expect(manifest.files['skills/integration-skill.md'].createdBy).toBe('bd-integration');
    expect(manifest.tasks['bd-integration'].outputFiles).toEqual(expect.arrayContaining([
      'src/created.ts', 'src/modified.ts'
    ]));
    expect(manifest.mirrors['existing-module']).toBeDefined();
    expect(manifest.mirrors['new-module']).toHaveLength(1);
    expect(manifest.export.targets).toEqual(['cursor']);
    expect(manifest.extensionBlock).toEqual({ nested: ['preserve', { enabled: true }] });
    expect(storeSpy).toHaveBeenCalledTimes(6);
  });

  it('keeps migration validation and both source updates inside one shared transaction', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const specDir = path.join(openSpecDir, 'specs');
    fs.mkdirSync(specDir, { recursive: true });
    fs.writeFileSync(path.join(specDir, 'existing-spec.md'), '# Existing OpenSpec document\n', 'utf-8');
    fs.writeFileSync(path.join(specDir, 'migration-spec.md'), [
      '---',
      'id: migration-spec',
      'status: active',
      'relatedTasks: []',
      'relatedRules: []',
      'affectedFiles: []',
      'dependencies: []',
      '---',
      '# Migration spec',
      ''
    ].join('\n'), 'utf-8');

    const beadsPath = path.join(root, '.beads', 'issues.jsonl');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.writeFileSync(beadsPath, `${JSON.stringify({
      _type: 'issue',
      id: 'bd-migration',
      title: 'Migration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z'
    })}\n`, 'utf-8');

    const originalManifest = fs.readFileSync(manifestPath, 'utf-8');
    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const result = migrateExistingData(beadsPath, openSpecDir, manifestPath);

    expect(result.beads).toEqual({ added: 1, updated: 0, removed: 1 });
    expect(result.openspec).toEqual({ added: 1, updated: 0, removed: 0 });
    expect(storeSpy).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(result.backup)).toBe(true);
    expect(fs.readFileSync(result.backup, 'utf-8')).toBe(originalManifest);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(manifest.tasks).toHaveProperty('bd-migration');
    expect(manifest.tasks).not.toHaveProperty('bd-integration');
    expect(manifest.specs).toHaveProperty('migration-spec');
    expect(manifest.specs['existing-spec']).toEqual(expect.objectContaining({
      path: 'openspec/specs/existing-spec.md',
      status: 'active'
    }));
    expect(manifest.extensionBlock).toEqual({ nested: ['preserve', { enabled: true }] });
  });

  it('finds archived counterparts inside the supplied absolute root during migration', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const existingSpecDir = path.join(openSpecDir, 'specs');
    const archivedSpecPath = path.join(openSpecDir, 'changes', 'archive', 'completed', 'spec.md');
    fs.mkdirSync(existingSpecDir, { recursive: true });
    fs.writeFileSync(path.join(existingSpecDir, 'existing-spec.md'), '# Existing OpenSpec document\n', 'utf-8');
    fs.mkdirSync(path.dirname(archivedSpecPath), { recursive: true });
    fs.writeFileSync(archivedSpecPath, '# Archived OpenSpec document\n', 'utf-8');

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    manifest.specs['archived-change'] = {
      path: 'changes/completed/spec.md',
      status: 'active',
      relatedTasks: [],
      relatedRules: [],
      affectedFiles: [],
      dependencies: []
    };
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');

    const beadsPath = path.join(root, '.beads', 'issues.jsonl');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.writeFileSync(beadsPath, `${JSON.stringify({
      _type: 'issue',
      id: 'bd-archive-migration',
      title: 'Archive migration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z'
    })}\n`, 'utf-8');

    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    const result = migrateExistingData(beadsPath, openSpecDir, manifestPath);

    expect(result.openspec).toEqual({ added: 0, updated: 1, removed: 0 });
    expect(storeSpy).toHaveBeenCalledTimes(1);
    const updatedManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    expect(updatedManifest.specs['existing-spec']).toBeDefined();
    expect(updatedManifest.specs['archived-change']).toMatchObject({
      path: archivedSpecPath,
      status: 'archived'
    });
  });

  it('preserves the manifest when an OpenSpec source file cannot be read', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const specDir = path.join(openSpecDir, 'specs');
    const specPath = path.join(specDir, 'unreadable-spec.md');
    fs.mkdirSync(specDir, { recursive: true });
    fs.writeFileSync(specPath, '---\nid: unreadable-spec\n---\n# Unreadable spec\n', 'utf-8');

    const beadsPath = path.join(root, '.beads', 'issues.jsonl');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.writeFileSync(beadsPath, `${JSON.stringify({
      _type: 'issue',
      id: 'bd-unreadable-migration',
      title: 'Unreadable migration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z'
    })}\n`, 'utf-8');

    const originalManifest = fs.readFileSync(manifestPath, 'utf-8');
    const originalReadFileSync = fs.readFileSync;
    vi.spyOn(fs, 'readFileSync').mockImplementation((...args: Parameters<typeof fs.readFileSync>) => {
      if (String(args[0]) === specPath) {
        const error = new Error('RAW_SPEC_READ_FAILURE') as NodeJS.ErrnoException;
        error.code = 'EACCES';
        throw error;
      }
      return originalReadFileSync(...args);
    });
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    let failure: unknown;
    try {
      migrateExistingData(beadsPath, openSpecDir, manifestPath);
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe(
      `OpenSpec scan is incomplete: could not read source file ${specPath}. Check read access and retry.`
    );
    expect((failure as Error).stack).not.toContain('RAW_SPEC_READ_FAILURE');
    expect(storeSpy).not.toHaveBeenCalled();
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(originalManifest);
  });

  it('fails before manifest replacement when an OpenSpec source directory cannot be read', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const specDir = path.join(openSpecDir, 'specs');
    fs.mkdirSync(specDir, { recursive: true });
    fs.writeFileSync(path.join(specDir, 'blocked-spec.md'), '# Spec\n', 'utf-8');

    const beadsPath = path.join(root, '.beads', 'issues.jsonl');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.writeFileSync(beadsPath, `${JSON.stringify({
      _type: 'issue',
      id: 'bd-unreadable-tree',
      title: 'Unreadable tree migration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z'
    })}\n`, 'utf-8');

    const originalManifest = fs.readFileSync(manifestPath, 'utf-8');
    const originalReaddirSync = fs.readdirSync;
    vi.spyOn(fs, 'readdirSync').mockImplementation((...args: Parameters<typeof fs.readdirSync>) => {
      if (path.resolve(String(args[0])) === openSpecDir) {
        const error = new Error('RAW_DIRECTORY_READ_FAILURE') as NodeJS.ErrnoException;
        error.code = 'EACCES';
        throw error;
      }
      return originalReaddirSync(...args);
    });
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    let failure: unknown;
    try {
      migrateExistingData(beadsPath, openSpecDir, manifestPath);
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe(
      `OpenSpec scan is incomplete: could not read source directory ${openSpecDir}. Check read access and retry.`
    );
    expect((failure as Error).stack).not.toContain('RAW_DIRECTORY_READ_FAILURE');
    expect(storeSpy).not.toHaveBeenCalled();
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(originalManifest);
  });

  it('does not treat an unreadable OpenSpec root as an absent optional root', () => {
    const { root, manifestPath } = createFixture();
    const openSpecDir = path.join(root, 'openspec');
    const beadsPath = path.join(root, '.beads', 'issues.jsonl');
    fs.mkdirSync(path.dirname(beadsPath), { recursive: true });
    fs.writeFileSync(beadsPath, `${JSON.stringify({
      _type: 'issue',
      id: 'bd-unavailable-root',
      title: 'Unavailable root migration task',
      status: 'open',
      priority: 2,
      issue_type: 'task',
      created_at: '2026-12-01T00:00:00Z',
      updated_at: '2026-12-01T00:00:00Z'
    })}\n`, 'utf-8');

    const originalManifest = fs.readFileSync(manifestPath, 'utf-8');
    const originalStatSync = fs.statSync;
    vi.spyOn(fs, 'statSync').mockImplementation((...args: Parameters<typeof fs.statSync>) => {
      if (String(args[0]) === openSpecDir) {
        const error = new Error('RAW_ROOT_STAT_FAILURE') as NodeJS.ErrnoException;
        error.code = 'EACCES';
        throw error;
      }
      return originalStatSync(...args);
    });
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const storeSpy = vi.spyOn(coordinationStore, 'updateCoordinationManifestSync');
    let failure: unknown;
    try {
      migrateExistingData(beadsPath, openSpecDir, manifestPath);
    } catch (error) {
      failure = error;
    }

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe(
      `OpenSpec source root is unavailable: ${openSpecDir}. Verify the path and read access, then retry.`
    );
    expect((failure as Error).stack).not.toContain('RAW_ROOT_STAT_FAILURE');
    expect(storeSpy).not.toHaveBeenCalled();
    expect(fs.readFileSync(manifestPath, 'utf-8')).toBe(originalManifest);
  });
});
