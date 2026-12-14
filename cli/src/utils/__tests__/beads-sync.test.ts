import { spawnSync, type SpawnSyncReturns } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { syncBeadsCommand } from '../../commands/sync';
import { migrateExistingData } from '../migrate';
import * as coordinationStore from '../coordination-manifest';
import { CoordinationManifestLockTimeoutError } from '../coordination-manifest';
import {
  BeadsSnapshotIncompleteError,
  CoordinationPersistenceError,
  describeBeadsSyncError,
  EmptySnapshotApprovalRequiredError,
  readBeadsTasks,
  syncBeadsToCoordination
} from '../beads-sync';

const originalFs = vi.hoisted(() => ({
  readFileSync: null as ((...args: any[]) => any) | null,
  writeFileSync: null as ((...args: any[]) => any) | null,
  renameSync: null as ((...args: any[]) => any) | null
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  originalFs.readFileSync = actual.readFileSync as any;
  originalFs.writeFileSync = actual.writeFileSync as any;
  originalFs.renameSync = actual.renameSync as any;
  return {
    ...actual,
    readFileSync: vi.fn((...args: any[]) => originalFs.readFileSync!(...args)),
    writeFileSync: vi.fn((...args: any[]) => originalFs.writeFileSync!(...args)),
    renameSync: vi.fn((...args: any[]) => originalFs.renameSync!(...args))
  };
});

type ProjectFixture = {
  root: string;
  beadsPath: string;
  manifestPath: string;
  nativeMarkerPath: string;
};

function makeTask(
  id: string,
  status: string = 'open',
  extra: Record<string, unknown> = {}
): Record<string, unknown> {
  return {
    _type: 'issue',
    id,
    title: `Task ${id}`,
    status,
    priority: 2,
    issue_type: 'task',
    created_at: '2026-11-30T12:00:00Z',
    updated_at: '2026-11-30T12:00:00Z',
    ...extra
  };
}

function makeManifest(): Record<string, unknown> {
  return {
    version: '1.0.0',
    lastUpdated: '2026-11-29T12:00:00Z',
    specs: {
      'manual-spec': {
        relatedTasks: ['bd-open', 'bd-prune'],
        customSpecField: { keep: true }
      }
    },
    tasks: {
      'bd-open': {
        title: 'Existing open task',
        status: 'in_progress',
        relatedSpecs: ['manual-spec'],
        relatedRules: ['manual-rule.md'],
        outputFiles: ['manual/output.ts'],
        dependencies: ['bd-manual-dependency'],
        customTaskField: { keep: true }
      },
      'bd-prune': {
        title: 'Task absent from the complete snapshot',
        status: 'closed',
        relatedSpecs: ['manual-spec'],
        relatedRules: [],
        outputFiles: [],
        dependencies: []
      }
    },
    rules: { 'manual-rule.md': { custom: true } },
    files: { 'manual/output.ts': { createdBy: 'bd-open', custom: 'keep' } },
    export: { targets: ['cursor'], ignore: ['**/examples/**'], mirror: false },
    mirrors: {
      'examples/design-patterns': [{ tool: 'cursor', sourcePath: 'source.md', targetPath: 'target.mdc', mode: 'copy' }]
    },
    extensionBlock: { nested: ['preserve', { enabled: true }] }
  };
}

function createFixture(snapshot?: string, manifest: Record<string, unknown> = makeManifest()): ProjectFixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-beads-sync-'));
  const beadsDir = path.join(root, '.beads');
  const nativeDir = path.join(beadsDir, 'embeddeddolt');
  const manifestDir = path.join(root, '.augment');
  fs.mkdirSync(nativeDir, { recursive: true });
  fs.mkdirSync(manifestDir, { recursive: true });

  const beadsPath = path.join(beadsDir, 'issues.jsonl');
  const manifestPath = path.join(manifestDir, 'coordination.json');
  const nativeMarkerPath = path.join(nativeDir, 'fixture-authority-marker.txt');
  if (snapshot !== undefined) {
    fs.writeFileSync(beadsPath, snapshot, 'utf-8');
  }
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');
  fs.writeFileSync(nativeMarkerPath, 'native fixture remains authoritative\n', 'utf-8');

  return { root, beadsPath, manifestPath, nativeMarkerPath };
}

function snapshotOf(tasks: Record<string, unknown>[]): string {
  return tasks.map(task => JSON.stringify(task)).join('\n') + (tasks.length ? '\n' : '');
}

function runCli(root: string, args: string[]): SpawnSyncReturns<string> {
  const repoRoot = process.cwd();
  const tsxCli = path.join(repoRoot, 'node_modules', 'tsx', 'dist', 'cli.mjs');
  const cliEntry = path.join(repoRoot, 'cli', 'src', 'cli.ts');
  return spawnSync(process.execPath, [tsxCli, cliEntry, ...args], {
    cwd: root,
    encoding: 'utf-8',
    env: { ...process.env, NO_COLOR: '1' },
    timeout: 15000
  });
}

function resetFsMocks(): void {
  const readMock = vi.mocked(fs.readFileSync);
  readMock.mockReset();
  readMock.mockImplementation((...args: any[]) => originalFs.readFileSync!(...args));

  const writeMock = vi.mocked(fs.writeFileSync);
  writeMock.mockReset();
  writeMock.mockImplementation((...args: any[]) => originalFs.writeFileSync!(...args));

  const renameMock = vi.mocked(fs.renameSync);
  renameMock.mockReset();
  renameMock.mockImplementation((...args: any[]) => originalFs.renameSync!(...args));
}

describe('Beads snapshot synchronization', () => {
  const roots: string[] = [];
  let originalCwd = '';
  let originalExitCode: number | undefined;

  beforeEach(() => {
    originalCwd = process.cwd();
    originalExitCode = process.exitCode;
    process.exitCode = undefined;
  });

  afterEach(() => {
    process.chdir(originalCwd);
    process.exitCode = originalExitCode;
    vi.restoreAllMocks();
    resetFsMocks();
    while (roots.length > 0) {
      fs.rmSync(roots.pop() as string, { recursive: true, force: true });
    }
  });

  function fixture(snapshot?: string, manifest?: Record<string, unknown>): ProjectFixture {
    const result = createFixture(snapshot, manifest);
    roots.push(result.root);
    return result;
  }

  function expectNoFilesystemWrites(): void {
    expect(vi.mocked(fs.writeFileSync)).not.toHaveBeenCalled();
    expect(vi.mocked(fs.renameSync)).not.toHaveBeenCalled();
  }

  it.each([
    ['a malformed middle line', `${snapshotOf([makeTask('bd-open')])}{broken record with RAW_RECORD_CONTENT}\n${snapshotOf([makeTask('bd-other')])}`],
    ['a malformed final line', `${snapshotOf([makeTask('bd-open')])}{broken final record with RAW_RECORD_CONTENT}`],
    ['a record without an ID', snapshotOf([{ title: 'RAW_RECORD_CONTENT', status: 'open', priority: 2, created_at: '2026-11-30T12:00:00Z', updated_at: '2026-11-30T12:00:00Z' }])],
    ['a dependency with no matching task', snapshotOf([makeTask('bd-open', 'open', { blocked_by: ['bd-missing'] })])]
  ])('rejects %s before writing the coordination manifest', (_description, snapshot) => {
    const project = fixture(snapshot as string);
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    expect(() => syncBeadsToCoordination(project.beadsPath, project.manifestPath)).toThrow(BeadsSnapshotIncompleteError);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expectNoFilesystemWrites();
  });

  it('rejects a missing snapshot instead of interpreting it as an empty export', () => {
    const project = fixture();
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    expect(() => readBeadsTasks(project.beadsPath)).toThrow(BeadsSnapshotIncompleteError);
    expect(() => syncBeadsToCoordination(project.beadsPath, project.manifestPath)).toThrow(BeadsSnapshotIncompleteError);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expectNoFilesystemWrites();
  });

  it('fails closed on a missing snapshot during migration without rewriting the manifest', () => {
    const project = fixture();
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    vi.spyOn(console, 'log').mockImplementation(() => undefined);

    expect(() => migrateExistingData(project.beadsPath, path.join(project.root, 'openspec'), project.manifestPath))
      .toThrow(BeadsSnapshotIncompleteError);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
  });

  it('sanitizes read errors and does not log raw snapshot data', () => {
    const project = fixture(snapshotOf([makeTask('bd-open')]));
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    const readMock = vi.mocked(fs.readFileSync);
    readMock.mockImplementation((...args: any[]) => {
      if (args[0] === project.beadsPath) {
        throw new Error('RAW_READ_FAILURE');
      }
      return originalFs.readFileSync!(...args);
    });
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    try {
      expect(() => syncBeadsToCoordination(project.beadsPath, project.manifestPath)).toThrow(BeadsSnapshotIncompleteError);
      expect(describeBeadsSyncError(new BeadsSnapshotIncompleteError())).toBe(
        'Beads snapshot is incomplete; coordination was not changed.'
      );
      expect(describeBeadsSyncError(new Error('RAW_READ_FAILURE'))).not.toContain('RAW_READ_FAILURE');
    } finally {
      resetFsMocks();
    }

    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expectNoFilesystemWrites();
  });

  it('prints only the incomplete-snapshot error and no success counts from the CLI command', () => {
    const project = fixture(`${snapshotOf([makeTask('bd-open')])}{"title":"RAW_RECORD_CONTENT"}`);
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    try {
      process.chdir(project.root);
      syncBeadsCommand();
    } finally {
      process.chdir(originalCwd);
    }

    const output = [...log.mock.calls, ...error.mock.calls].flat().join(' ');
    expect(error.mock.calls.flat().join(' ')).toContain('Beads snapshot is incomplete; coordination was not changed.');
    expect(output).not.toContain('RAW_RECORD_CONTENT');
    expect(output).not.toContain('Removed:');
    expect(output).not.toContain('Beads sync complete');
    expect(process.exitCode).toBe(1);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expectNoFilesystemWrites();
  });

  it('rejects a valid empty snapshot by default without writing the manifest', () => {
    const project = fixture('');
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    expect(() => syncBeadsToCoordination(project.beadsPath, project.manifestPath)).toThrow(EmptySnapshotApprovalRequiredError);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expectNoFilesystemWrites();
  });

  it('prints the distinct empty-snapshot approval message from the CLI command', () => {
    const project = fixture('');
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();

    try {
      process.chdir(project.root);
      syncBeadsCommand();
    } finally {
      process.chdir(originalCwd);
    }

    expect(error.mock.calls.flat().join(' ')).toContain(
      'Empty Beads export; coordination unchanged.'
    );
    expect(process.exitCode).toBe(1);
    expectNoFilesystemWrites();
  });

  it('passes explicit empty approval from the Beads command options', () => {
    const project = fixture('');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      process.chdir(project.root);
      syncBeadsCommand({ allowEmpty: true });
    } finally {
      process.chdir(originalCwd);
    }

    expect(process.exitCode).toBeUndefined();
    expect(error).not.toHaveBeenCalled();
    expect(log.mock.calls.flat().join(' ')).toContain('Removed: 2');
    expect(JSON.parse(fs.readFileSync(project.manifestPath, 'utf-8')).tasks).toEqual({});
  });

  it('forwards the Beads command flag through Commander in an isolated project', () => {
    const project = fixture('');
    const result = runCli(project.root, ['sync', 'beads', '--allow-empty']);

    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('Removed: 2');
    expect(JSON.parse(fs.readFileSync(project.manifestPath, 'utf-8')).tasks).toEqual({});
  }, 15000);

  it('forwards the sync-all empty-snapshot flag through Commander in an isolated project', () => {
    const project = fixture('');
    fs.mkdirSync(path.join(project.root, 'openspec'));
    const result = runCli(project.root, ['sync', 'all', '--allow-empty-beads']);

    expect(result.error).toBeUndefined();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('All syncs complete');
    expect(JSON.parse(fs.readFileSync(project.manifestPath, 'utf-8')).tasks).toEqual({});
  }, 15000);

  it('syncs complete open and closed tasks, retains manual context, then permits a backed-up approved empty prune', () => {
    const project = fixture(snapshotOf([
      makeTask('bd-open', 'open', { spec: 'manual-spec', blocked_by: [] }),
      makeTask('bd-closed', 'closed', {
        spec_id: 'manual-spec',
        blocked_by: ['bd-open'],
        metadata: {
          legacy: {
            dependency_attributes: [{ issue_id: 'bd-closed', depends_on_id: 'bd-open', type: 'blocks' }]
          }
        }
      })
    ]));
    const compatibilityBefore = fs.readFileSync(project.beadsPath);
    const nativeMarkerBefore = fs.readFileSync(project.nativeMarkerPath);

    const firstStats = syncBeadsToCoordination(project.beadsPath, project.manifestPath);
    const afterFirstSync = JSON.parse(fs.readFileSync(project.manifestPath, 'utf-8'));
    expect(firstStats).toEqual({ added: 1, updated: 1, removed: 1 });
    expect(fs.readFileSync(project.beadsPath)).toEqual(compatibilityBefore);
    expect(afterFirstSync.tasks['bd-open']).toEqual({
      title: 'Existing open task',
      status: 'open',
      relatedSpecs: ['manual-spec'],
      relatedRules: ['manual-rule.md'],
      outputFiles: ['manual/output.ts'],
      dependencies: ['bd-manual-dependency'],
      customTaskField: { keep: true }
    });
    expect(afterFirstSync.tasks['bd-closed']).toMatchObject({
      status: 'closed',
      relatedSpecs: ['manual-spec'],
      dependencies: ['bd-open']
    });
    expect(afterFirstSync.tasks['bd-prune']).toBeUndefined();
    expect(afterFirstSync.specs['manual-spec']).toEqual({
      relatedTasks: ['bd-open', 'bd-prune', 'bd-closed'],
      customSpecField: { keep: true }
    });
    expect(afterFirstSync.export).toEqual({ targets: ['cursor'], ignore: ['**/examples/**'], mirror: false });
    expect(afterFirstSync.mirrors['examples/design-patterns'][0].mode).toBe('copy');
    expect(afterFirstSync.extensionBlock).toEqual({ nested: ['preserve', { enabled: true }] });

    const approvedPruneBackup = `${project.manifestPath}.before-approved-empty-prune`;
    const manifestBeforeApprovedPrune = fs.readFileSync(project.manifestPath);
    fs.copyFileSync(project.manifestPath, approvedPruneBackup);
    expect(fs.readFileSync(approvedPruneBackup)).toEqual(manifestBeforeApprovedPrune);
    fs.writeFileSync(project.beadsPath, '', 'utf-8');
    const emptyCompatibilityBefore = fs.readFileSync(project.beadsPath);

    const emptyStats = syncBeadsToCoordination(project.beadsPath, project.manifestPath, { allowEmptySnapshot: true });
    const afterApprovedPrune = JSON.parse(fs.readFileSync(project.manifestPath, 'utf-8'));
    expect(emptyStats).toEqual({ added: 0, updated: 0, removed: 2 });
    expect(afterApprovedPrune.tasks).toEqual({});
    expect(afterApprovedPrune.specs['manual-spec']).toEqual(afterFirstSync.specs['manual-spec']);
    expect(afterApprovedPrune.rules).toEqual(afterFirstSync.rules);
    expect(afterApprovedPrune.files).toEqual(afterFirstSync.files);
    expect(afterApprovedPrune.export).toEqual(afterFirstSync.export);
    expect(afterApprovedPrune.mirrors).toEqual(afterFirstSync.mirrors);
    expect(afterApprovedPrune.extensionBlock).toEqual(afterFirstSync.extensionBlock);
    expect(fs.readFileSync(project.beadsPath)).toEqual(emptyCompatibilityBefore);
    expect(fs.readFileSync(project.nativeMarkerPath)).toEqual(nativeMarkerBefore);
    expect(fs.readFileSync(approvedPruneBackup)).toEqual(manifestBeforeApprovedPrune);
  });

  it('retains the old manifest and emits a safe operation code when atomic replacement fails', () => {
    const project = fixture(snapshotOf([makeTask('bd-open', 'open')]));
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();
    vi.mocked(fs.renameSync).mockImplementation(() => {
      throw new Error('RAW_PERSISTENCE_FAILURE');
    });

    let thrown: unknown;
    try {
      syncBeadsToCoordination(project.beadsPath, project.manifestPath);
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(CoordinationPersistenceError);
    const safeMessage = describeBeadsSyncError(thrown);
    expect(safeMessage).toContain('[AUGX_BEADS_SYNC_PERSIST_FAILED]');
    expect(safeMessage).not.toContain('RAW_PERSISTENCE_FAILURE');
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expect(vi.mocked(fs.writeFileSync)).toHaveBeenCalledTimes(1);
    expect(vi.mocked(fs.renameSync)).toHaveBeenCalledTimes(1);
    expect(fs.readdirSync(path.dirname(project.manifestPath)).some(name => name.endsWith('.tmp'))).toBe(false);
  });

  it('preserves sanitized lock recovery guidance through Beads sync errors', () => {
    const project = fixture(snapshotOf([makeTask('bd-open', 'open')]));
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    const lockPath = `${project.manifestPath}.lock`;
    const timeout = new CoordinationManifestLockTimeoutError(
      lockPath,
      321,
      'The recorded PID is present or may have been reused.'
    );
    vi.spyOn(coordinationStore, 'updateCoordinationManifestSync').mockImplementation(() => {
      throw timeout;
    });

    let thrown: unknown;
    try {
      syncBeadsToCoordination(project.beadsPath, project.manifestPath);
    } catch (error) {
      thrown = error;
    }

    expect(thrown).toBeInstanceOf(CoordinationPersistenceError);
    const safeMessage = describeBeadsSyncError(thrown);
    expect(safeMessage).toContain(lockPath);
    expect(safeMessage).toContain('Do not delete by age alone.');
    expect(safeMessage).toContain('[AUGX_BEADS_SYNC_PERSIST_FAILED]');
    expect(safeMessage).not.toContain('a'.repeat(32));
    expect(safeMessage).not.toContain('RAW_');
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);

    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const previousCwd = process.cwd();
    try {
      process.chdir(project.root);
      syncBeadsCommand();
    } finally {
      process.chdir(previousCwd);
    }
    const commandOutput = [...log.mock.calls, ...error.mock.calls].flat().join(' ');
    expect(error.mock.calls.flat().join(' ')).toContain(lockPath);
    expect(commandOutput).toContain('Do not delete by age alone.');
    expect(commandOutput).not.toContain('a'.repeat(32));
    expect(process.exitCode).toBe(1);
  });

  it('reports persistence failure without exposing raw errors or success counts', () => {
    const project = fixture(snapshotOf([makeTask('bd-open', 'open')]));
    const originalManifest = fs.readFileSync(project.manifestPath, 'utf-8');
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.mocked(fs.writeFileSync).mockClear();
    vi.mocked(fs.renameSync).mockClear();
    vi.mocked(fs.renameSync).mockImplementation(() => {
      throw new Error('RAW_PERSISTENCE_FAILURE');
    });

    try {
      process.chdir(project.root);
      syncBeadsCommand();
    } finally {
      process.chdir(originalCwd);
    }

    const output = [...log.mock.calls, ...error.mock.calls].flat().join(' ');
    expect(error.mock.calls.flat().join(' ')).toContain('[AUGX_BEADS_SYNC_PERSIST_FAILED]');
    expect(output).not.toContain('RAW_PERSISTENCE_FAILURE');
    expect(output).not.toContain('Removed:');
    expect(output).not.toContain('Beads sync complete');
    expect(process.exitCode).toBe(1);
    expect(fs.readFileSync(project.manifestPath, 'utf-8')).toBe(originalManifest);
    expect(fs.readdirSync(path.dirname(project.manifestPath)).some(name => name.endsWith('.tmp'))).toBe(false);
  });

  it('keeps fixed sync diagnostics within both 80- and 120-column terminal widths', () => {
    const messages = [
      describeBeadsSyncError(new BeadsSnapshotIncompleteError()),
      describeBeadsSyncError(new EmptySnapshotApprovalRequiredError()),
      describeBeadsSyncError(new CoordinationPersistenceError()),
      describeBeadsSyncError(new Error('untrusted failure details'))
    ];

    for (const width of [80, 120]) {
      expect(messages.every(message => message.length <= width)).toBe(true);
    }
  });
});
