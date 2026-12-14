import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { existsSync, readdirSync, symlinkSync, truncateSync } from 'fs';
import { mkdir, readFile, rename, writeFile } from 'fs/promises';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import {
  buildLifecycleSnapshot,
  restoreAiPromptsArchive,
  createAiPromptsArchive,
  createLifecycleBackup,
  exportLifecycleReport,
  getLifecycleArchiveRoot,
  getLifecycleBackupRoot,
  getLatestLifecycleBackup,
  loadLifecycleArtifact,
  restoreLifecycleBackup,
} from '@cli/utils/lifecycle';
import { DEFAULT_ZIP_CREATE_LIMITS, checksumFile, createZipArchiveFromEntries } from '@cli/utils/zip-archive';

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
    testEnv = new TestEnvironment();
    await testEnv.setup();
  });

  afterEach(async () => {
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

    await expect(restoreAiPromptsArchive(archivePath, project.path)).rejects.toThrow(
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
