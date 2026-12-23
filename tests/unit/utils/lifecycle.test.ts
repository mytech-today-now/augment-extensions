import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import { createHash } from 'crypto';
import { existsSync, readdirSync, symlinkSync, truncateSync } from 'fs';
import { mkdir, readFile, rename, writeFile } from 'fs/promises';
import * as path from 'path';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import {
  buildLifecycleSnapshot,
  inspectAiPromptsArchiveRestore,
  restoreAiPromptsArchive,
  createAiPromptsArchive,
  createLifecycleBackup,
  exportLifecycleReport,
  getLifecycleArchiveRoot,
  getLifecycleBackupRoot,
  getLatestLifecycleBackup,
  loadLifecycleArtifact,
  restoreLifecycleBackup,
  LifecycleBackupPartialRecoveryError,
} from '@cli/utils/lifecycle';
import {
  DEFAULT_ZIP_CREATE_LIMITS,
  checksumFile,
  createZipArchiveFromEntries,
  extractZipArchiveSafely,
} from '@cli/utils/zip-archive';

const lifecycleFsTestHooks = vi.hoisted(() => ({
  afterMkdir: null as null | ((pathValue: string) => void),
  afterOpendir: null as null | ((pathValue: string) => void),
  beforeRename: null as null | ((sourcePath: string, destinationPath: string) => void),
  beforeChmod: null as null | ((pathValue: string) => void),
  beforeFsync: null as null | (() => void),
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const actualPromises = actual.promises;
  return {
    ...actual,
    promises: {
      ...actualPromises,
      opendir: async (...args: Parameters<typeof actualPromises.opendir>) => {
        const directory = await actualPromises.opendir(...args);
        lifecycleFsTestHooks.afterOpendir?.(String(args[0]));
        return directory;
      },
    },
    mkdirSync: (...args: Parameters<typeof actual.mkdirSync>) => {
      const result = actual.mkdirSync(...args);
      lifecycleFsTestHooks.afterMkdir?.(String(args[0]));
      return result;
    },
    renameSync: (...args: Parameters<typeof actual.renameSync>) => {
      lifecycleFsTestHooks.beforeRename?.(String(args[0]), String(args[1]));
      return actual.renameSync(...args);
    },
    chmodSync: (...args: Parameters<typeof actual.chmodSync>) => {
      lifecycleFsTestHooks.beforeChmod?.(String(args[0]));
      return actual.chmodSync(...args);
    },
    fsyncSync: (...args: Parameters<typeof actual.fsyncSync>) => {
      lifecycleFsTestHooks.beforeFsync?.();
      return actual.fsyncSync(...args);
    },
  };
});

type LifecycleTargetSnapshot = {
  path: string;
  exists: boolean;
  contents?: Buffer;
  mode?: number;
};

function snapshotLifecycleTargets(targetPaths: string[]): LifecycleTargetSnapshot[] {
  return targetPaths.map((targetPath) => {
    try {
      const stats = fs.lstatSync(targetPath);
      return {
        path: targetPath,
        exists: true,
        contents: fs.readFileSync(targetPath),
        mode: stats.mode & 0o777,
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return { path: targetPath, exists: false };
      }
      throw error;
    }
  });
}

function expectLifecycleTargetsMatch(snapshots: LifecycleTargetSnapshot[]): void {
  for (const snapshot of snapshots) {
    let stats: ReturnType<typeof fs.lstatSync> | undefined;
    try {
      stats = fs.lstatSync(snapshot.path);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }

    expect(Boolean(stats), `${snapshot.path} existence`).toBe(snapshot.exists);
    if (!snapshot.exists) continue;
    expect(stats!.isFile(), `${snapshot.path} file type`).toBe(true);
    expect(fs.readFileSync(snapshot.path).equals(snapshot.contents!), `${snapshot.path} contents`).toBe(true);
    expect(stats!.mode & 0o777, `${snapshot.path} mode`).toBe(snapshot.mode);
  }
}

async function createMultiFileRestoreFixture(project: Awaited<ReturnType<TestEnvironment['createProject']>>) {
  const targetPaths = [
    project.configPath,
    join(project.path, '.augment', 'lifecycle.json'),
    join(project.path, '.augment', 'COMMAND_HELP.md'),
    join(project.path, '.vscode', 'extensions.json'),
  ];
  await mkdir(join(project.path, '.vscode'), { recursive: true });

  for (const [index, targetPath] of targetPaths.entries()) {
    const backupContents = index === 0
      ? Buffer.from(JSON.stringify({ version: '1.0.0', modules: [], source: 'backup' }, null, 2))
      : Buffer.from(`backup version ${index}: ${path.relative(project.path, targetPath)}\n`);
    await writeFile(targetPath, backupContents);
    fs.chmodSync(targetPath, [0o640, 0o600, 0o644, 0o600][index]);
  }

  const backup = createLifecycleBackup(project.path, 'multi-file restore transaction test');
  for (const [index, targetPath] of targetPaths.entries()) {
    const currentContents = index === 0
      ? Buffer.from(JSON.stringify({ version: '1.0.0', modules: [], source: 'pre-restore' }, null, 2))
      : Buffer.from(`pre-restore version ${index}: ${path.relative(project.path, targetPath)}\n`);
    await writeFile(targetPath, currentContents);
    fs.chmodSync(targetPath, [0o660, 0o640, 0o600, 0o644][index]);
  }

  const backupSnapshots = targetPaths.map((targetPath) => {
    const backupFilePath = join(backup.path, path.relative(project.path, targetPath));
    const stats = fs.lstatSync(backupFilePath);
    return {
      path: targetPath,
      exists: true,
      contents: fs.readFileSync(backupFilePath),
      mode: stats.mode & 0o777,
    };
  });
  const beforeRestore = snapshotLifecycleTargets(targetPaths);
  const restoredSnapshots = backupSnapshots.map((snapshot, index) => ({
    ...snapshot,
    // The extensions-config transaction keeps the current config mode on success.
    mode: index === 0 ? beforeRestore[0].mode : snapshot.mode,
  }));

  return {
    backup,
    targetPaths,
    beforeRestore,
    restoredSnapshots,
  };
}

function makeValidArtifact(projectRoot: string, overrides: Record<string, unknown> = {}): Record<string, unknown> {
  const now = new Date().toISOString();
  return {
    schemaVersion: 1,
    application: {
      name: 'augment-extensions',
      version: '3.1.3',
    },
    projectRoot,
    status: 'installation-completed',
    createdAt: now,
    updatedAt: now,
    lastOperation: {
      name: 'diagnose',
      status: 'succeeded',
      startedAt: now,
      finishedAt: now,
    },
    extensionsConfig: {
      version: '0.1.0',
      modules: [],
      settings: {
        autoUpdate: false,
        checkUpdatesOnInit: true,
      },
    },
    backups: [],
    archives: [],
    issues: [],
    ...overrides,
  };
}

describe('lifecycle utilities', () => {
  let testEnv: TestEnvironment;
  let originalCwd: string;

  beforeEach(async () => {
    originalCwd = process.cwd();
    lifecycleFsTestHooks.beforeRename = null;
    lifecycleFsTestHooks.beforeChmod = null;
    lifecycleFsTestHooks.beforeFsync = null;
    testEnv = new TestEnvironment();
    await testEnv.setup();
  });

  afterEach(async () => {
    lifecycleFsTestHooks.beforeRename = null;
    lifecycleFsTestHooks.beforeChmod = null;
    lifecycleFsTestHooks.beforeFsync = null;
    process.chdir(originalCwd);
    await testEnv.cleanup();
  });

  it('creates a snapshot for a fresh project and writes the lifecycle artifact', async () => {
    const project = await testEnv.createProject({ name: 'fresh-lifecycle-project' });

    const snapshot = buildLifecycleSnapshot(project.path);

    expect(snapshot.status).toBe('installation-partially-completed');
    expect(snapshot.issues.some((issue) => issue.safeFix === 'reinstall-core-rules' || issue.safeFix === 'rebuild-command-help')).toBe(true);
    expect(loadLifecycleArtifact(project.path)).not.toBeNull();
  });

  it('reports a corrupted lifecycle artifact without overwriting it', async () => {
    const project = await testEnv.createProject({ name: 'corrupted-lifecycle-project' });
    const artifactPath = join(project.path, '.augment', 'lifecycle.json');
    const originalContents = '{ this is not valid json';

    await writeFile(artifactPath, originalContents, 'utf-8');

    const snapshot = buildLifecycleSnapshot(project.path);
    const currentContents = await readFile(artifactPath, 'utf-8');

    expect(snapshot.status).toBe('recovery-required');
    expect(snapshot.issues.some((issue) => issue.id === 'lifecycle-artifact-corrupted')).toBe(true);
    expect(currentContents).toBe(originalContents);
  });

  it('reports an unsupported lifecycle artifact schema', async () => {
    const project = await testEnv.createProject({ name: 'schema-lifecycle-project' });
    const artifactPath = join(project.path, '.augment', 'lifecycle.json');

    await writeFile(
      artifactPath,
      JSON.stringify(
        makeValidArtifact(project.path, {
          schemaVersion: 99,
        }),
        null,
        2
      ),
      'utf-8'
    );

    const snapshot = buildLifecycleSnapshot(project.path);

    expect(snapshot.status).toBe('recovery-required');
    expect(snapshot.issues.some((issue) => issue.id === 'lifecycle-artifact-unsupported-schema')).toBe(true);
  });

  it('reports a wrong application identity in the lifecycle artifact', async () => {
    const project = await testEnv.createProject({ name: 'identity-lifecycle-project' });
    const artifactPath = join(project.path, '.augment', 'lifecycle.json');

    await writeFile(
      artifactPath,
      JSON.stringify(
        makeValidArtifact(project.path, {
          application: {
            name: 'different-app',
            version: '1.0.0',
          },
        }),
        null,
        2
      ),
      'utf-8'
    );

    const snapshot = buildLifecycleSnapshot(project.path);

    expect(snapshot.status).toBe('recovery-required');
    expect(snapshot.issues.some((issue) => issue.id === 'lifecycle-artifact-wrong-identity')).toBe(true);
  });

  it('creates a compatible in-project ai-prompts archive with a checksum and restorable content', async () => {
    const project = await testEnv.createProject({ name: 'archive-create-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const promptContents = '# Prompt\nKeep this in the project archive.\n';
    await mkdir(join(promptsDir, 'notes'), { recursive: true });
    await writeFile(join(promptsDir, 'notes', 'prompt.md'), promptContents, 'utf-8');

    const archive = await createAiPromptsArchive(project.path, 'test archive');
    const restoreDir = join(testEnv.tempDir, 'restored-project');
    await mkdir(restoreDir, { recursive: true });
    const restored = await restoreAiPromptsArchive(archive.path, restoreDir);

    expect(archive.path).toBe(join(getLifecycleArchiveRoot(project.path), `${archive.id}.zip`));
    expect(existsSync(archive.path)).toBe(true);
    expect(archive.checksum).toBe(checksumFile(archive.path));
    expect(restored.extracted).toBe(1);
    expect(await readFile(join(restoreDir, 'ai-prompts', 'notes', 'prompt.md'), 'utf-8')).toBe(promptContents);
  });

  it('creates missing lifecycle roots for backups and archives and keeps backup restore compatible', async () => {
    const project = await testEnv.createProject({ name: 'missing-lifecycle-roots-project', withAugmentDir: false });
    const sourceConfigPath = join(project.path, '.vscode', 'extensions.json');
    const sourceConfig = '{"recommendations":["example.extension"]}\n';
    await mkdir(join(project.path, '.vscode'), { recursive: true });
    await writeFile(sourceConfigPath, sourceConfig, 'utf-8');
    await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
    await writeFile(join(project.path, 'ai-prompts', 'prompt.md'), '# Prompt\n', 'utf-8');

    const backup = createLifecycleBackup(project.path, 'missing lifecycle roots test');
    const manifest = JSON.parse(await readFile(join(backup.path, 'manifest.json'), 'utf-8'));
    const archive = await createAiPromptsArchive(project.path, 'missing lifecycle roots test');

    expect(existsSync(getLifecycleBackupRoot(project.path))).toBe(true);
    expect(existsSync(getLifecycleArchiveRoot(project.path))).toBe(true);
    expect(manifest.path).toBe(backup.id);
    expect(manifest.files[0].path).toBe(join('.vscode', 'extensions.json'));
    expect(manifest.files[0].checksum).toBe(checksumFile(join(backup.path, '.vscode', 'extensions.json')));
    expect(archive.checksum).toBe(checksumFile(archive.path));

    await writeFile(sourceConfigPath, '{"recommendations":[]}\n', 'utf-8');
    await restoreLifecycleBackup(project.path, backup);
    expect(await readFile(sourceConfigPath, 'utf-8')).toBe(sourceConfig);
  });

  it.each(['backup', 'archive'] as const)(
    'rejects an escaping .augment link before %s output',
    async (operation, context) => {
      const project = await testEnv.createProject({
        name: `escaping-augment-${operation}-project`,
        withAugmentDir: false,
      });
      const externalRoot = join(testEnv.tempDir, `external-augment-${operation}`);
      const sentinelPath = join(externalRoot, 'sentinel.txt');
      const sentinelContents = Buffer.from('external target remains unchanged');
      await mkdir(externalRoot, { recursive: true });
      await writeFile(sentinelPath, sentinelContents);
      if (operation === 'archive') {
        await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
        await writeFile(join(project.path, 'ai-prompts', 'prompt.md'), '# Prompt\n', 'utf-8');
      }

      try {
        symlinkSync(externalRoot, project.augmentDir, process.platform === 'win32' ? 'junction' : 'dir');
      } catch {
        context.skip('The current platform does not permit creating the required directory link.');
        return;
      }

      if (operation === 'backup') {
        expect(() => createLifecycleBackup(project.path, 'escaping augment root test')).toThrow(project.augmentDir);
      } else {
        await expect(createAiPromptsArchive(project.path, 'escaping augment root test')).rejects.toThrow(
          project.augmentDir
        );
      }

      expect((await readFile(sentinelPath)).equals(sentinelContents)).toBe(true);
      expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
    }
  );

  it.each(['backups', 'archives'] as const)(
    'rejects an escaping lifecycle/%s link without external output',
    async (outputName, context) => {
      const project = await testEnv.createProject({ name: `escaping-lifecycle-${outputName}-project` });
      const externalRoot = join(testEnv.tempDir, `external-lifecycle-${outputName}`);
      const sentinelPath = join(externalRoot, 'sentinel.txt');
      const sentinelContents = Buffer.from('external lifecycle target remains unchanged');
      await mkdir(externalRoot, { recursive: true });
      await writeFile(sentinelPath, sentinelContents);
      await mkdir(join(project.augmentDir, 'lifecycle'), { recursive: true });
      const outputRoot = join(project.augmentDir, 'lifecycle', outputName);

      try {
        symlinkSync(externalRoot, outputRoot, process.platform === 'win32' ? 'junction' : 'dir');
      } catch {
        context.skip('The current platform does not permit creating the required directory link.');
        return;
      }

      if (outputName === 'backups') {
        expect(() => createLifecycleBackup(project.path, 'escaping backup root test')).toThrow(outputRoot);
      } else {
        await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
        await writeFile(join(project.path, 'ai-prompts', 'prompt.md'), '# Prompt\n', 'utf-8');
        await expect(createAiPromptsArchive(project.path, 'escaping archive root test')).rejects.toThrow(outputRoot);
      }

      expect((await readFile(sentinelPath)).equals(sentinelContents)).toBe(true);
      expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
    }
  );

  it.each(['backups', 'archives'] as const)(
    'rejects a dangling lifecycle/%s link without creating its target',
    async (outputName, context) => {
      const project = await testEnv.createProject({ name: `dangling-lifecycle-${outputName}-project` });
      const missingTarget = join(testEnv.tempDir, `missing-lifecycle-${outputName}`);
      await mkdir(join(project.augmentDir, 'lifecycle'), { recursive: true });
      const outputRoot = join(project.augmentDir, 'lifecycle', outputName);

      try {
        symlinkSync(missingTarget, outputRoot, process.platform === 'win32' ? 'junction' : 'dir');
      } catch {
        context.skip('The current platform does not permit creating the required dangling directory link.');
        return;
      }

      if (outputName === 'backups') {
        expect(() => createLifecycleBackup(project.path, 'dangling backup root test')).toThrow(outputRoot);
      } else {
        await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
        await writeFile(join(project.path, 'ai-prompts', 'prompt.md'), '# Prompt\n', 'utf-8');
        await expect(createAiPromptsArchive(project.path, 'dangling archive root test')).rejects.toThrow(outputRoot);
      }

      expect(existsSync(missingTarget)).toBe(false);
    }
  );

  it('fails closed when a lifecycle output ancestor is not an accessible directory', async () => {
    const project = await testEnv.createProject({ name: 'non-directory-lifecycle-root-project' });
    const lifecyclePath = join(project.augmentDir, 'lifecycle');
    await writeFile(lifecyclePath, 'not a directory', 'utf-8');

    expect(() => createLifecycleBackup(project.path, 'inaccessible lifecycle root test')).toThrow(lifecyclePath);
    expect(await readFile(lifecyclePath, 'utf-8')).toBe('not a directory');
  });

  it('revalidates the backup root after preflight and before copying files', async (context) => {
    const project = await testEnv.createProject({ name: 'retargeted-backup-root-project' });
    const externalRoot = join(testEnv.tempDir, 'retargeted-external-backup-root');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const sentinelContents = Buffer.from('external target remains unchanged');
    const backupRoot = getLifecycleBackupRoot(project.path);
    const retainedBackupRoot = `${backupRoot}-retained`;
    const probeLink = join(project.path, 'link-permission-probe');
    const linkType = process.platform === 'win32' ? 'junction' : 'dir';
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);

    try {
      symlinkSync(externalRoot, probeLink, linkType);
      fs.rmSync(probeLink, { recursive: true, force: true });
    } catch {
      context.skip('The current platform does not permit creating the required directory link.');
      return;
    }

    let retargeted = false;
    lifecycleFsTestHooks.afterMkdir = (targetPath) => {
      const resolvedTargetPath = path.resolve(targetPath);
      if (!retargeted && path.dirname(resolvedTargetPath) === path.resolve(backupRoot)) {
        fs.renameSync(backupRoot, retainedBackupRoot);
        symlinkSync(externalRoot, backupRoot, linkType);
        retargeted = true;
      }
    };

    try {
      expect(() => createLifecycleBackup(project.path, 'retargeted backup root test')).toThrow(backupRoot);
      expect(retargeted).toBe(true);
      expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
      expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
      const retainedBackupIds = readdirSync(retainedBackupRoot);
      expect(retainedBackupIds).toHaveLength(1);
      expect(existsSync(join(retainedBackupRoot, retainedBackupIds[0], 'manifest.json'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.afterMkdir = null;
      if (fs.existsSync(backupRoot)) {
        fs.rmSync(backupRoot, { recursive: true, force: true });
      }
      if (fs.existsSync(retainedBackupRoot)) {
        fs.renameSync(retainedBackupRoot, backupRoot);
      }
    }
  });

  it('revalidates the archive root after preflight and before temporary output', async (context) => {
    const project = await testEnv.createProject({ name: 'retargeted-archive-root-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const externalRoot = join(testEnv.tempDir, 'retargeted-external-archive-root');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const sentinelContents = Buffer.from('external archive target remains unchanged');
    const archiveRoot = getLifecycleArchiveRoot(project.path);
    const retainedArchiveRoot = `${archiveRoot}-retained`;
    const probeLink = join(project.path, 'archive-link-permission-probe');
    const linkType = process.platform === 'win32' ? 'junction' : 'dir';
    await mkdir(promptsDir, { recursive: true });
    await writeFile(join(promptsDir, 'prompt.md'), '# Prompt\n', 'utf-8');
    await mkdir(archiveRoot, { recursive: true });
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);

    try {
      symlinkSync(externalRoot, probeLink, linkType);
      fs.rmSync(probeLink, { recursive: true, force: true });
    } catch {
      context.skip('The current platform does not permit creating the required directory link.');
      return;
    }

    let retargeted = false;
    lifecycleFsTestHooks.afterOpendir = (readPath) => {
      const resolvedReadPath = fs.realpathSync.native(readPath);
      const resolvedPromptsDir = fs.realpathSync.native(promptsDir);
      if (!retargeted && path.relative(resolvedPromptsDir, resolvedReadPath) === '') {
        fs.renameSync(archiveRoot, retainedArchiveRoot);
        symlinkSync(externalRoot, archiveRoot, linkType);
        retargeted = true;
      }
    };

    try {
      await expect(createAiPromptsArchive(project.path, 'retargeted archive root test')).rejects.toThrow(
        archiveRoot
      );
      expect(retargeted).toBe(true);
      expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
      expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
      expect(readdirSync(retainedArchiveRoot)).toEqual([]);
    } finally {
      lifecycleFsTestHooks.afterOpendir = null;
      if (fs.existsSync(archiveRoot)) {
        fs.rmSync(archiveRoot, { recursive: true, force: true });
      }
      if (fs.existsSync(retainedArchiveRoot)) {
        fs.renameSync(retainedArchiveRoot, archiveRoot);
      }
    }
  });

  it('reports safe creation limits and preserves existing lifecycle archives', async () => {
    const project = await testEnv.createProject({ name: 'archive-create-limit-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const oversizedFile = join(promptsDir, 'too-large.bin');
    await mkdir(promptsDir, { recursive: true });
    await writeFile(oversizedFile, Buffer.from([0]));
    truncateSync(oversizedFile, DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes + 1);

    const archiveRoot = getLifecycleArchiveRoot(project.path);
    const retainedArchive = join(archiveRoot, 'retained.zip');
    const previousArchive = Buffer.from('previous archive remains available');
    await mkdir(archiveRoot, { recursive: true });
    await writeFile(retainedArchive, previousArchive);

    const archiveFailure = createAiPromptsArchive(project.path, 'test oversized source');
    await expect(archiveFailure).rejects.toThrow(
      `Could not create the ai-prompts archive from ${promptsDir}`
    );
    await expect(archiveFailure).rejects.toThrow(
      'Back up this directory before moving or reducing files, then retry.'
    );

    expect((await readFile(retainedArchive)).equals(previousArchive)).toBe(true);
    expect(readdirSync(archiveRoot)).toEqual(['retained.zip']);
  });

  it('refuses an external ai-prompts root symlink or junction before creating archive output', async () => {
    const project = await testEnv.createProject({ name: 'archive-root-link-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const externalPromptsDir = join(testEnv.tempDir, 'external-ai-prompts');
    const sentinelPath = join(externalPromptsDir, 'private-sentinel.txt');
    await mkdir(externalPromptsDir, { recursive: true });
    await writeFile(sentinelPath, 'EXTERNAL_ARCHIVE_SENTINEL', 'utf-8');
    symlinkSync(externalPromptsDir, promptsDir, process.platform === 'win32' ? 'junction' : 'dir');

    await expect(createAiPromptsArchive(project.path, 'test external root')).rejects.toThrow(
      new RegExp(`Refusing to archive.*${promptsDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*in-project directory`)
    );
    expect(existsSync(sentinelPath)).toBe(true);
    expect(existsSync(getLifecycleArchiveRoot(project.path))).toBe(false);
  });

  it('rejects nested ai-prompts links before creating a lifecycle ZIP', async () => {
    const project = await testEnv.createProject({ name: 'archive-nested-link-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const externalPromptsDir = join(testEnv.tempDir, 'nested-external-prompts');
    await mkdir(promptsDir, { recursive: true });
    await mkdir(externalPromptsDir, { recursive: true });
    await writeFile(join(externalPromptsDir, 'private-sentinel.txt'), 'EXTERNAL_ARCHIVE_SENTINEL', 'utf-8');
    symlinkSync(externalPromptsDir, join(promptsDir, 'external'), process.platform === 'win32' ? 'junction' : 'dir');

    await expect(createAiPromptsArchive(project.path, 'test nested link')).rejects.toThrow('nested symbolic link');
    expect(existsSync(getLifecycleArchiveRoot(project.path))).toBe(false);
  });

  it('restores ai-prompts from a retained archive without changing the archive or receipt', async () => {
    const project = await testEnv.createProject({ name: 'archive-restore-project' });
    const archivePath = join(project.path, '.augment', 'lifecycle', 'archives', 'recovery.zip');
    const archive = await createZipArchiveFromEntries(
      [{ relativePath: 'ai-prompts/recovered.md', data: Buffer.from('# Recovered prompt\n') }],
      archivePath
    );
    const receiptPath = join(project.path, '.augment', 'lifecycle.json');
    const receipt = JSON.stringify(
      makeValidArtifact(project.path, {
        archives: [{
          id: 'recovery',
          createdAt: new Date().toISOString(),
          path: archive.path,
          checksum: archive.checksum,
          source: 'test fixture',
        }],
      }),
      null,
      2
    );
    await writeFile(receiptPath, receipt, 'utf-8');
    const archiveBefore = await readFile(archivePath);

    const result = await restoreAiPromptsArchive(archivePath, project.path);

    expect(result.extracted).toBe(1);
    expect(await readFile(join(project.path, 'ai-prompts', 'recovered.md'), 'utf-8')).toBe('# Recovered prompt\n');
    expect(existsSync(archivePath)).toBe(true);
    expect((await readFile(archivePath)).equals(archiveBefore)).toBe(true);
    expect(await readFile(receiptPath, 'utf-8')).toBe(receipt);
  });

  it('refuses prompt collisions by default without creating a recovery archive', async () => {
    const project = await testEnv.createProject({ name: 'archive-restore-default-conflict-project' });
    const archivePath = join(getLifecycleArchiveRoot(project.path), 'older.zip');
    const archivedBytes = Buffer.from('older prompt bytes\n');
    const currentBytes = Buffer.from('newer user prompt bytes\n');
    await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
    await writeFile(join(project.path, 'ai-prompts', 'current.md'), currentBytes);
    await createZipArchiveFromEntries(
      [{ relativePath: 'ai-prompts/current.md', data: archivedBytes }],
      archivePath
    );

    await expect(restoreAiPromptsArchive(archivePath, project.path)).rejects.toThrow(
      'Refusing to overwrite existing ai-prompts files without confirmation or --force'
    );

    expect(await readFile(join(project.path, 'ai-prompts', 'current.md'))).toEqual(currentBytes);
    expect(readdirSync(getLifecycleArchiveRoot(project.path))).toEqual(['older.zip']);
  });

  it('creates a verified pre-restore archive and preserves unrelated prompt files byte-for-byte', async () => {
    const project = await testEnv.createProject({ name: 'archive-restore-recoverable-project' });
    const archivePath = join(getLifecycleArchiveRoot(project.path), 'older-nested.zip');
    const archivedBytes = Buffer.from([0, 10, 13, 128, 255]);
    const archiveOnlyBytes = Buffer.from('# Archived additional prompt\r\n');
    const newerBytes = Buffer.from([255, 128, 13, 10, 0]);
    const customOnlyBytes = Buffer.from('locally authored prompt absent from archive\n');
    const privateBytes = Buffer.from('unrelated nested prompt bytes\0');
    await mkdir(join(project.path, 'ai-prompts', 'notes'), { recursive: true });
    await mkdir(join(project.path, 'ai-prompts', 'private', 'work'), { recursive: true });
    await writeFile(join(project.path, 'ai-prompts', 'notes', 'current.md'), newerBytes);
    await writeFile(join(project.path, 'ai-prompts', 'notes', 'custom-only.md'), customOnlyBytes);
    await writeFile(join(project.path, 'ai-prompts', 'private', 'work', 'keep.bin'), privateBytes);
    await createZipArchiveFromEntries([
      { relativePath: 'ai-prompts/notes/current.md', data: archivedBytes },
      { relativePath: 'ai-prompts/notes/archive-only.md', data: archiveOnlyBytes },
    ], archivePath);

    const plan = await inspectAiPromptsArchiveRestore(archivePath, project.path);
    expect(plan.conflicts).toEqual([
      { path: 'ai-prompts/notes/current.md', reason: 'an existing file will be replaced', replaceable: true },
    ]);
    const restored = await restoreAiPromptsArchive(archivePath, project.path, {
      force: true,
      expectedConflicts: plan.conflicts,
    });

    expect(await readFile(join(project.path, 'ai-prompts', 'notes', 'current.md'))).toEqual(archivedBytes);
    expect(await readFile(join(project.path, 'ai-prompts', 'notes', 'archive-only.md'))).toEqual(archiveOnlyBytes);
    expect(await readFile(join(project.path, 'ai-prompts', 'notes', 'custom-only.md'))).toEqual(customOnlyBytes);
    expect(await readFile(join(project.path, 'ai-prompts', 'private', 'work', 'keep.bin'))).toEqual(privateBytes);
    expect(restored.preRestoreArchive).toBeDefined();

    const recoveryArchive = restored.preRestoreArchive!;
    expect(checksumFile(recoveryArchive.path)).toBe(recoveryArchive.checksum);
    const recoveryDirectory = join(testEnv.tempDir, 'verified-pre-restore-recovery');
    await mkdir(recoveryDirectory, { recursive: true });
    await extractZipArchiveSafely(recoveryArchive.path, recoveryDirectory);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'notes', 'current.md'))).toEqual(newerBytes);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'notes', 'custom-only.md'))).toEqual(customOnlyBytes);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'private', 'work', 'keep.bin'))).toEqual(privateBytes);
  });

  it('retains a recoverable pre-restore archive when prompt commit fails', async () => {
    const project = await testEnv.createProject({ name: 'archive-restore-commit-failure-project' });
    const archivePath = join(getLifecycleArchiveRoot(project.path), 'failing-restore.zip');
    const firstBefore = Buffer.from('first current bytes\n');
    const secondBefore = Buffer.from('second current bytes\n');
    const unrelatedBefore = Buffer.from('unrelated prompt bytes\n');
    const firstTarget = join(project.path, 'ai-prompts', 'first.md');
    const secondTarget = join(project.path, 'ai-prompts', 'second.md');
    await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
    await writeFile(firstTarget, firstBefore);
    await writeFile(secondTarget, secondBefore);
    await writeFile(join(project.path, 'ai-prompts', 'unrelated.md'), unrelatedBefore);
    await createZipArchiveFromEntries([
      { relativePath: 'ai-prompts/first.md', data: Buffer.from('restored first\n') },
      { relativePath: 'ai-prompts/second.md', data: Buffer.from('restored second\n') },
    ], archivePath);
    const plan = await inspectAiPromptsArchiveRestore(archivePath, project.path);
    let injected = false;
    lifecycleFsTestHooks.beforeRename = (sourcePath, destinationPath) => {
      if (
        !injected &&
        destinationPath === secondTarget &&
        sourcePath.includes(`${path.sep}files${path.sep}ai-prompts${path.sep}second.md`)
      ) {
        injected = true;
        throw new Error('injected lifecycle restore commit failure');
      }
    };

    let failure: unknown;
    try {
      await restoreAiPromptsArchive(archivePath, project.path, {
        force: true,
        expectedConflicts: plan.conflicts,
      });
    } catch (error) {
      failure = error;
    } finally {
      lifecycleFsTestHooks.beforeRename = null;
    }

    expect(injected).toBe(true);
    expect(failure).toBeInstanceOf(Error);
    const message = (failure as Error).message;
    expect(message).toContain('Archive restore failed during commit: injected lifecycle restore commit failure');
    const recoveryMatch = message.match(/Pre-restore ai-prompts archive retained at (.+) \(SHA-256 ([a-f0-9]{64})\)\./);
    expect(recoveryMatch).not.toBeNull();
    const recoveryArchivePath = recoveryMatch![1];
    expect(checksumFile(recoveryArchivePath)).toBe(recoveryMatch![2]);

    expect(await readFile(firstTarget)).toEqual(firstBefore);
    expect(await readFile(secondTarget)).toEqual(secondBefore);
    expect(await readFile(join(project.path, 'ai-prompts', 'unrelated.md'))).toEqual(unrelatedBefore);
    const recoveryDirectory = join(testEnv.tempDir, 'failed-restore-recovery');
    await mkdir(recoveryDirectory, { recursive: true });
    await extractZipArchiveSafely(recoveryArchivePath, recoveryDirectory);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'first.md'))).toEqual(firstBefore);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'second.md'))).toEqual(secondBefore);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'unrelated.md'))).toEqual(unrelatedBefore);
  });

  it('stops before commit when prompt bytes change after the recovery archive is created', async () => {
    const project = await testEnv.createProject({ name: 'archive-restore-concurrent-edit-project' });
    const archivePath = join(getLifecycleArchiveRoot(project.path), 'concurrent-edit.zip');
    const target = join(project.path, 'ai-prompts', 'current.md');
    const originalBytes = Buffer.from('content captured by recovery archive\n');
    const concurrentBytes = Buffer.from('new edit during staged restore\n');
    await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
    await writeFile(target, originalBytes);
    await createZipArchiveFromEntries(
      [{ relativePath: 'ai-prompts/current.md', data: Buffer.from('older archive bytes\n') }],
      archivePath
    );
    const plan = await inspectAiPromptsArchiveRestore(archivePath, project.path);
    let injected = false;
    lifecycleFsTestHooks.afterMkdir = (pathValue) => {
      if (!injected && pathValue.includes(`${path.sep}files${path.sep}ai-prompts`)) {
        injected = true;
        fs.writeFileSync(target, concurrentBytes);
      }
    };

    let failure: unknown;
    try {
      await restoreAiPromptsArchive(archivePath, project.path, {
        force: true,
        expectedConflicts: plan.conflicts,
      });
    } catch (error) {
      failure = error;
    } finally {
      lifecycleFsTestHooks.afterMkdir = null;
    }

    expect(injected).toBe(true);
    expect(failure).toBeInstanceOf(Error);
    const message = (failure as Error).message;
    expect(message).toContain('ai-prompts changed after its pre-restore archive was created');
    expect(await readFile(target)).toEqual(concurrentBytes);
    const recoveryMatch = message.match(/Pre-restore ai-prompts archive retained at (.+) \(SHA-256 ([a-f0-9]{64})\)\./);
    expect(recoveryMatch).not.toBeNull();
    expect(checksumFile(recoveryMatch![1])).toBe(recoveryMatch![2]);
  });

  it('preserves lifecycle receipts and existing prompts when archive metadata exceeds safe limits', async () => {
    const project = await testEnv.createProject({ name: 'rejected-archive-restore-project' });
    const archivePath = join(project.path, '.augment', 'lifecycle', 'archives', 'rejected.zip');
    await createZipArchiveFromEntries(
      [{ relativePath: 'ai-prompts/current.md', data: Buffer.from('small fixture') }],
      archivePath
    );
    const archiveBytes = await readFile(archivePath);
    const localHeader = archiveBytes.indexOf(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
    const centralHeader = archiveBytes.indexOf(Buffer.from([0x50, 0x4b, 0x01, 0x02]));
    archiveBytes.writeUInt32LE(0xffff_ffff, localHeader + 22);
    archiveBytes.writeUInt32LE(0xffff_ffff, centralHeader + 24);
    await writeFile(archivePath, archiveBytes);

    const receiptPath = join(project.path, '.augment', 'lifecycle.json');
    const receipt = JSON.stringify(
      makeValidArtifact(project.path, { archives: [{ id: 'rejected', path: archivePath }] }),
      null,
      2
    );
    await writeFile(receiptPath, receipt, 'utf-8');
    const archiveBefore = await readFile(archivePath);
    await mkdir(join(project.path, 'ai-prompts'), { recursive: true });
    await writeFile(join(project.path, 'ai-prompts', 'current.md'), 'existing prompts');

    await expect(restoreAiPromptsArchive(archivePath, project.path, { force: true })).rejects.toThrow(
      'Archive exceeds safe restore limits; existing files were preserved.\n' +
        'The retained archive is available for selective manual recovery into a new directory.'
    );

    expect(await readFile(join(project.path, 'ai-prompts', 'current.md'), 'utf-8')).toBe('existing prompts');
    expect((await readFile(archivePath)).equals(archiveBefore)).toBe(true);
    expect(await readFile(receiptPath, 'utf-8')).toBe(receipt);
  });

  it('restores the config and artifact from a lifecycle backup', async () => {
    const project = await testEnv.createProject({ name: 'backup-lifecycle-project' });
    const config = JSON.parse(await readFile(project.configPath, 'utf-8'));
    config.modules.push({
      name: 'coding-standards/typescript',
      version: '1.0.0',
      type: 'coding-standards',
      description: 'TypeScript standards',
    });
    await writeFile(project.configPath, JSON.stringify(config, null, 2), 'utf-8');

    const snapshot = buildLifecycleSnapshot(project.path);
    const backup = createLifecycleBackup(project.path, 'test backup');
    const artifactPath = join(project.path, '.augment', 'lifecycle.json');
    const storedManifest = JSON.parse(await readFile(join(backup.path, 'manifest.json'), 'utf-8'));

    expect(storedManifest.path).toBe(backup.id);

    await writeFile(
      project.configPath,
      JSON.stringify({
        version: '1.0.0',
        modules: [],
      }, null, 2),
      'utf-8'
    );
    await writeFile(artifactPath, '{ invalid json', 'utf-8');

    const selectedBackup = getLatestLifecycleBackup(project.path);
    if (!selectedBackup) throw new Error('Expected the test backup to be selected');
    await restoreLifecycleBackup(project.path, selectedBackup);

    const restoredConfig = JSON.parse(await readFile(project.configPath, 'utf-8'));
    const restoredArtifact = await readFile(artifactPath, 'utf-8');

    expect(restoredConfig.modules).toEqual(snapshot.artifact.extensionsConfig.modules);
    expect(restoredArtifact).toContain('"schemaVersion": 1');
    expect(loadLifecycleArtifact(project.path)).not.toBeNull();
  });

  it('backs up and restores only the exact core rule paths byte-for-byte', async () => {
    const project = await testEnv.createProject({ name: 'backup-core-rules-project' });
    const rulesDir = join(project.path, '.augment', 'rules');
    const characterRulePath = join(rulesDir, 'character-count-management.md');
    const emDashRulePath = join(rulesDir, 'no-em-dash.md');
    const unrelatedRulePath = join(rulesDir, 'project-local-rule.md');
    const characterBefore = Buffer.from([0x00, 0xff, 0x2d, 0x0a, 0x31]);
    const emDashBefore = Buffer.from('project-specific no-em-dash edit\n');
    const unrelatedBefore = Buffer.from('keep this unrelated rule\n');
    await mkdir(rulesDir, { recursive: true });
    await writeFile(characterRulePath, characterBefore);
    await writeFile(emDashRulePath, emDashBefore);
    await writeFile(unrelatedRulePath, unrelatedBefore);

    const backup = createLifecycleBackup(project.path, 'core rule repair test');
    const manifest = JSON.parse(await readFile(join(backup.path, 'manifest.json'), 'utf-8'));
    const backedUpRulePaths = backup.files
      .map((file) => file.path.replace(/\\/g, '/'))
      .filter((filePath) => filePath.startsWith('.augment/rules/'))
      .sort();
    expect(backedUpRulePaths).toEqual([
      '.augment/rules/character-count-management.md',
      '.augment/rules/no-em-dash.md',
    ]);
    for (const [filePath, contents] of [
      ['.augment/rules/character-count-management.md', characterBefore],
      ['.augment/rules/no-em-dash.md', emDashBefore],
    ] as const) {
      const entry = manifest.files.find((file: { path: string }) => file.path.replace(/\\/g, '/') === filePath);
      expect(entry.size).toBe(contents.length);
      expect(entry.checksum).toBe(createHash('sha256').update(contents).digest('hex'));
      expect((await readFile(join(backup.path, filePath))).equals(contents)).toBe(true);
    }

    await writeFile(characterRulePath, Buffer.from('replacement character rule\n'));
    await writeFile(emDashRulePath, Buffer.from('replacement em dash rule\n'));
    await writeFile(unrelatedRulePath, Buffer.from('unrelated rule changed after backup\n'));

    const selectedBackup = getLatestLifecycleBackup(project.path);
    if (!selectedBackup) throw new Error('Expected the core rule backup to be selected');
    await restoreLifecycleBackup(project.path, selectedBackup);

    expect((await readFile(characterRulePath)).equals(characterBefore)).toBe(true);
    expect((await readFile(emDashRulePath)).equals(emDashBefore)).toBe(true);
    expect((await readFile(unrelatedRulePath)).toString('utf-8')).toBe('unrelated rule changed after backup\n');
  });

  it('compensates when the second replacement fails', async () => {
    const project = await testEnv.createProject({ name: 'backup-middle-write-failure-project' });
    const { backup, targetPaths, beforeRestore } = await createMultiFileRestoreFixture(project);
    const failedTarget = targetPaths[1];
    const attemptedTargets: string[] = [];

    lifecycleFsTestHooks.beforeRename = (_sourcePath, destinationPath) => {
      if (targetPaths.includes(destinationPath)) attemptedTargets.push(destinationPath);
      if (destinationPath === failedTarget) throw new Error('Injected second replacement failure');
    };

    try {
      expect(() => restoreLifecycleBackup(project.path, backup)).toThrow();
      expect(attemptedTargets).toEqual([targetPaths[0], failedTarget, targetPaths[0]]);
      expectLifecycleTargetsMatch(beforeRestore);
      expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.beforeRename = null;
    }
  });

  it.each([
    { label: 'first', index: 0 },
    { label: 'middle', index: 2 },
    { label: 'last', index: 3 },
  ])('restores exact bytes and modes when the $label replacement fails', async ({ index: failureIndex }) => {
    const project = await testEnv.createProject({ name: `backup-write-failure-${failureIndex}-project` });
    const { backup, targetPaths, beforeRestore } = await createMultiFileRestoreFixture(project);
    const failedTarget = targetPaths[failureIndex];
    lifecycleFsTestHooks.beforeRename = (_sourcePath, destinationPath) => {
      if (destinationPath === failedTarget) throw new Error(`Injected replacement ${failureIndex} failure`);
    };

    try {
      expect(() => restoreLifecycleBackup(project.path, backup)).toThrow();
      expectLifecycleTargetsMatch(beforeRestore);
      expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.beforeRename = null;
    }
  });

  it('compensates an earlier config write after a later permission failure', async () => {
    const project = await testEnv.createProject({ name: 'backup-permission-failure-project' });
    const { backup, targetPaths, beforeRestore } = await createMultiFileRestoreFixture(project);
    const failedTemporaryPath = '.lifecycle.json.restore-';
    lifecycleFsTestHooks.beforeChmod = (pathValue) => {
      if (pathValue.includes(failedTemporaryPath)) {
        throw Object.assign(new Error('Injected permission denial'), { code: 'EACCES' });
      }
    };

    try {
      expect(() => restoreLifecycleBackup(project.path, backup)).toThrow();
      expectLifecycleTargetsMatch(beforeRestore);
      expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.beforeChmod = null;
    }
  });

  it('leaves targets unchanged when recovery material cannot be flushed', async () => {
    const project = await testEnv.createProject({ name: 'backup-recovery-flush-failure-project' });
    const { backup, beforeRestore } = await createMultiFileRestoreFixture(project);
    let fsyncCalls = 0;
    lifecycleFsTestHooks.beforeFsync = () => {
      fsyncCalls += 1;
      if (fsyncCalls === 2) {
        throw Object.assign(new Error('Injected recovery flush failure'), { code: 'EIO' });
      }
    };

    try {
      expect(() => restoreLifecycleBackup(project.path, backup)).toThrow('pre-restore recovery material');
      expectLifecycleTargetsMatch(beforeRestore);
      expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.beforeFsync = null;
    }
  });

  it('retains recovery files and identifies partial recovery when compensation fails', async () => {
    const project = await testEnv.createProject({ name: 'backup-compensation-failure-project' });
    const { backup, targetPaths, beforeRestore } = await createMultiFileRestoreFixture(project);
    const failedCommitTarget = targetPaths[1];
    let configRenameAttempts = 0;
    lifecycleFsTestHooks.beforeRename = (_sourcePath, destinationPath) => {
      if (destinationPath === failedCommitTarget) throw new Error('Injected commit failure');
      if (destinationPath === targetPaths[0]) {
        configRenameAttempts += 1;
        if (configRenameAttempts === 2) throw new Error('Injected compensation failure');
      }
    };

    let failure: unknown;
    try {
      restoreLifecycleBackup(project.path, backup);
    } catch (error) {
      failure = error;
    } finally {
      lifecycleFsTestHooks.beforeRename = null;
    }

    expect(failure).toBeInstanceOf(LifecycleBackupPartialRecoveryError);
    expect((failure as Error).message).toContain('partial recovery');
    const partialRecovery = failure as LifecycleBackupPartialRecoveryError;
    expect(partialRecovery.affectedPaths).toEqual([path.relative(project.path, targetPaths[0])]);
    expect(partialRecovery.recoveryPath).toContain(path.join('.augment', 'lifecycle', 'restore-recovery'));

    const recoveryDirectory = join(project.path, partialRecovery.recoveryPath);
    const recoveryManifest = JSON.parse(await readFile(join(recoveryDirectory, 'manifest.json'), 'utf-8'));
    expect(recoveryManifest.files).toHaveLength(targetPaths.length);
    for (const entry of recoveryManifest.files) {
      if (!entry.exists) continue;
      const recoveryFilePath = join(project.path, entry.recoveryFile);
      expect(existsSync(recoveryFilePath)).toBe(true);
      const original = beforeRestore.find((snapshot) => path.relative(project.path, snapshot.path) === entry.path);
      expect(original).toBeDefined();
      expect((await readFile(recoveryFilePath)).equals(original!.contents!)).toBe(true);
      expect(entry.mode).toBe(original!.mode);
    }
    expect((await readFile(targetPaths[0])).equals(beforeRestore[0].contents!)).toBe(false);
  });

  it('restores a missing target and removes temporary recovery files after success', async () => {
    const project = await testEnv.createProject({ name: 'backup-missing-target-project' });
    const { backup, targetPaths, restoredSnapshots } = await createMultiFileRestoreFixture(project);
    fs.unlinkSync(targetPaths[2]);

    await restoreLifecycleBackup(project.path, backup);

    expectLifecycleTargetsMatch(restoredSnapshots);
    expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
  });

  it('removes a target that was absent before a later replacement fails', async () => {
    const project = await testEnv.createProject({ name: 'backup-missing-target-compensation-project' });
    const { backup, targetPaths } = await createMultiFileRestoreFixture(project);
    fs.unlinkSync(targetPaths[1]);
    const beforeRestore = snapshotLifecycleTargets(targetPaths);
    const failedTarget = targetPaths[2];
    lifecycleFsTestHooks.beforeRename = (_sourcePath, destinationPath) => {
      if (destinationPath === failedTarget) throw new Error('Injected failure after restoring an absent target');
    };

    try {
      expect(() => restoreLifecycleBackup(project.path, backup)).toThrow();
      expectLifecycleTargetsMatch(beforeRestore);
      expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
    } finally {
      lifecycleFsTestHooks.beforeRename = null;
    }
  });

  it('restores multiple files with their backup modes and cleans recovery material', async () => {
    const project = await testEnv.createProject({ name: 'backup-multi-file-success-project' });
    const { backup, restoredSnapshots } = await createMultiFileRestoreFixture(project);

    await restoreLifecycleBackup(project.path, backup);

    expectLifecycleTargetsMatch(restoredSnapshots);
    expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
  });

  it('rejects a later checksum mismatch before creating recovery files or changing targets', async () => {
    const project = await testEnv.createProject({ name: 'backup-last-checksum-failure-project' });
    const { backup, targetPaths, beforeRestore } = await createMultiFileRestoreFixture(project);
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    manifest.files[manifest.files.length - 1].checksum = 'f'.repeat(64);
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
    const selected = getLatestLifecycleBackup(project.path);
    if (!selected) throw new Error('Expected the test backup to be selected');

    expect(() => restoreLifecycleBackup(project.path, selected)).toThrow('files[3].checksum');
    expectLifecycleTargetsMatch(beforeRestore);
    expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
  });

  it('restores a legacy backup whose absolute path exactly matches its directory', async () => {
    const project = await testEnv.createProject({ name: 'legacy-backup-path-project' });
    const backup = createLifecycleBackup(project.path, 'legacy path compatibility test');
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const expectedConfig = await readFile(join(backup.path, '.augment', 'extensions.json'));
    manifest.path = backup.path;
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
    await writeFile(project.configPath, JSON.stringify({ version: '1.0.0', modules: [] }, null, 2), 'utf-8');

    const selected = getLatestLifecycleBackup(project.path);
    if (!selected) throw new Error('Expected the legacy test backup to be selected');
    await restoreLifecycleBackup(project.path, selected);

    expect((await readFile(project.configPath)).equals(expectedConfig)).toBe(true);
  });

  it.each(['traversal', 'absolute'] as const)(
    'rejects %s manifest paths before restoring any target',
    async (pathKind) => {
      const project = await testEnv.createProject({ name: `backup-${pathKind}-path-project` });
      const backup = createLifecycleBackup(project.path, 'malformed path test');
      const manifestPath = join(backup.path, 'manifest.json');
      const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
      const externalSentinel = join(testEnv.tempDir, 'outside-sentinel.txt');
      const sentinelContents = Buffer.from('outside project sentinel');
      await writeFile(externalSentinel, sentinelContents);

      const invalidPath = pathKind === 'traversal' ? '../outside-sentinel.txt' : externalSentinel;
      manifest.files.push({ path: invalidPath, checksum: 'a'.repeat(64), size: 0 });
      await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

      const currentConfig = Buffer.from('current project config must remain unchanged');
      await writeFile(project.configPath, currentConfig);
      const manifestBefore = await readFile(manifestPath);

      expect(() => {
        const selected = getLatestLifecycleBackup(project.path);
        if (!selected) throw new Error('Expected the test backup to be selected');
        restoreLifecycleBackup(project.path, selected);
      }).toThrow('files[1].path');

      expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
      expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
      expect((await readFile(manifestPath)).equals(manifestBefore)).toBe(true);
      expect(readdirSync(testEnv.tempDir).filter((name) => name === 'outside-sentinel.txt')).toEqual([
        'outside-sentinel.txt',
      ]);
    }
  );

  it('rejects a traversal manifest alongside an external destination junction before restoring any target', async (context) => {
    const project = await testEnv.createProject({ name: 'backup-traversal-and-destination-link-project' });
    const backup = createLifecycleBackup(project.path, 'traversal and destination link test');
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const externalRoot = join(testEnv.tempDir, 'outside-target');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const destinationLink = join(project.path, 'redirect');
    const sentinelContents = Buffer.from('outside sentinel must remain byte-identical');
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);

    const sourcePath = join(backup.path, 'redirect', 'sentinel.txt');
    const backupContents = Buffer.from('verified backup content');
    await mkdir(join(backup.path, 'redirect'), { recursive: true });
    await writeFile(sourcePath, backupContents);
    manifest.files.push({
      path: 'redirect/sentinel.txt',
      checksum: checksumFile(sourcePath),
      size: backupContents.length,
    });
    manifest.files.push({
      path: '../outside-target/sentinel.txt',
      checksum: 'a'.repeat(64),
      size: 0,
    });
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

    try {
      symlinkSync(externalRoot, destinationLink, process.platform === 'win32' ? 'junction' : 'dir');
    } catch {
      context.skip('The current platform does not permit creating the required directory link.');
      return;
    }

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);
    const manifestBefore = await readFile(manifestPath);
    const outsideEntriesBefore = readdirSync(testEnv.tempDir).sort();

    expect(() => {
      const selected = getLatestLifecycleBackup(project.path);
      if (!selected) throw new Error('Expected the test backup to be selected');
      restoreLifecycleBackup(project.path, selected);
    }).toThrow('files[2].path');

    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
    expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
    expect((await readFile(manifestPath)).equals(manifestBefore)).toBe(true);
    expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
    expect(readdirSync(testEnv.tempDir).sort()).toEqual(outsideEntriesBefore);
    expect(existsSync(destinationLink)).toBe(true);
    expect(existsSync(join(project.path, '.augment', 'lifecycle', 'restore-recovery'))).toBe(false);
  });

  it('rejects a destination junction before restoring an earlier valid entry', async (context) => {
    const project = await testEnv.createProject({ name: 'backup-destination-link-project' });
    const backup = createLifecycleBackup(project.path, 'destination link test');
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const externalRoot = join(testEnv.tempDir, 'external-restore-target');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const sentinelContents = Buffer.from('external destination must remain unchanged');
    const destinationLink = join(project.path, 'redirect');
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);

    const sourcePath = join(backup.path, 'redirect', 'sentinel.txt');
    const backupContents = Buffer.from('verified backup content');
    await mkdir(join(backup.path, 'redirect'), { recursive: true });
    await writeFile(sourcePath, backupContents);
    manifest.files.push({
      path: 'redirect/sentinel.txt',
      checksum: checksumFile(sourcePath),
      size: backupContents.length,
    });
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

    try {
      symlinkSync(externalRoot, destinationLink, process.platform === 'win32' ? 'junction' : 'dir');
    } catch {
      context.skip('The current platform does not permit creating the required directory link.');
      return;
    }

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);

    expect(() => {
      const selected = getLatestLifecycleBackup(project.path);
      if (!selected) throw new Error('Expected the test backup to be selected');
      restoreLifecycleBackup(project.path, selected);
    }).toThrow('files[1].path');

    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
    expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
    expect(readdirSync(externalRoot)).toEqual(['sentinel.txt']);
  });

  it('rejects a source junction before reading its external target', async (context) => {
    const project = await testEnv.createProject({ name: 'backup-source-link-project' });
    const backup = createLifecycleBackup(project.path, 'source link test');
    const sourcePath = join(backup.path, '.augment', 'extensions.json');
    const originalBackupContents = await readFile(sourcePath);
    const savedAugmentDirectory = join(backup.path, 'augment-original');
    const externalRoot = join(testEnv.tempDir, 'external-backup-source');
    const externalSource = join(externalRoot, 'extensions.json');
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSource, originalBackupContents);
    await rename(join(backup.path, '.augment'), savedAugmentDirectory);

    try {
      symlinkSync(externalRoot, join(backup.path, '.augment'), process.platform === 'win32' ? 'junction' : 'dir');
    } catch {
      context.skip('The current platform does not permit creating the required source link.');
      return;
    }

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);
    const externalBefore = await readFile(externalSource);

    expect(() => {
      const selected = getLatestLifecycleBackup(project.path);
      if (!selected) throw new Error('Expected the test backup to be selected');
      restoreLifecycleBackup(project.path, selected);
    }).toThrow('files[0].path');

    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
    expect((await readFile(externalSource)).equals(externalBefore)).toBe(true);
  });

  it('rejects a symlinked backup root without following it', async (context) => {
    const project = await testEnv.createProject({ name: 'backup-root-link-project' });
    const backup = createLifecycleBackup(project.path, 'backup root link test');
    const backupRoot = getLifecycleBackupRoot(project.path);
    const retainedRoot = `${backupRoot}-retained`;
    const externalRoot = join(testEnv.tempDir, 'external-backup-root');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const sentinelContents = Buffer.from('external backup root sentinel');
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);
    await rename(backupRoot, retainedRoot);

    try {
      symlinkSync(externalRoot, backupRoot, process.platform === 'win32' ? 'junction' : 'dir');
    } catch {
      context.skip('The current platform does not permit creating the required backup-root link.');
      return;
    }

    expect(() => getLatestLifecycleBackup(project.path)).toThrow('backup.root');
    expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
    expect(existsSync(join(retainedRoot, backup.id, 'manifest.json'))).toBe(true);
  });

  it('rejects a malformed newest manifest instead of falling back to an older backup', async () => {
    const project = await testEnv.createProject({ name: 'backup-malformed-newest-project' });
    createLifecycleBackup(project.path, 'older valid backup');
    const malformedDirectory = join(getLifecycleBackupRoot(project.path), 'zzzz-malformed');
    await mkdir(malformedDirectory, { recursive: true });
    await writeFile(
      join(malformedDirectory, 'manifest.json'),
      JSON.stringify({
        id: 'zzzz-malformed',
        createdAt: new Date().toISOString(),
        reason: 'malformed newest backup',
        path: 'zzzz-malformed',
        files: [{ path: '../outside.txt', checksum: 'a'.repeat(64), size: 0 }],
      }),
      'utf-8'
    );

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);

    expect(() => getLatestLifecycleBackup(project.path)).toThrow('files[0].path');
    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
  });

  it('rejects a manifest backup path that resolves outside the backup root', async () => {
    const project = await testEnv.createProject({ name: 'backup-manifest-root-escape-project' });
    const backup = createLifecycleBackup(project.path, 'manifest root escape test');
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const externalRoot = join(testEnv.tempDir, 'external-manifest-backup');
    const externalSentinel = join(externalRoot, 'sentinel.txt');
    const sentinelContents = Buffer.from('external manifest backup sentinel');
    await mkdir(externalRoot, { recursive: true });
    await writeFile(externalSentinel, sentinelContents);
    manifest.path = externalRoot;
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);

    expect(() => getLatestLifecycleBackup(project.path)).toThrow('path');
    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
    expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
  });

  it.each(['size', 'checksum'] as const)(
    'rejects a mismatched source %s before changing the target',
    async (field) => {
      const project = await testEnv.createProject({ name: `backup-invalid-${field}-project` });
      const backup = createLifecycleBackup(project.path, `invalid ${field} test`);
      const manifestPath = join(backup.path, 'manifest.json');
      const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
      if (field === 'size') {
        manifest.files[0].size += 1;
      } else {
        manifest.files[0].checksum = 'f'.repeat(64);
      }
      await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

      const currentConfig = Buffer.from('current project config must remain unchanged');
      await writeFile(project.configPath, currentConfig);
      const selected = getLatestLifecycleBackup(project.path);
      if (!selected) throw new Error('Expected the test backup to be selected');

      expect(() => restoreLifecycleBackup(project.path, selected)).toThrow(`files[0].${field}`);
      expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
      expect(existsSync(manifestPath)).toBe(true);
    }
  );

  it('redacts path-like evidence in lifecycle reports', async () => {
    const project = await testEnv.createProject({ name: 'redaction-lifecycle-project' });
    const snapshot = buildLifecycleSnapshot(project.path);

    expect(snapshot.issues.length).toBeGreaterThan(0);
    snapshot.issues[0].evidence = ['C:\\secret\\tokens\\api-key.txt'];

    const report = exportLifecycleReport(snapshot);
    const redactedEvidence = (report.issues as Array<{ evidence: string[] }>)[0].evidence[0];

    expect(redactedEvidence).toBe('<redacted-path>');
  });
});
