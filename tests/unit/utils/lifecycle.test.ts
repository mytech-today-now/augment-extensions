import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { existsSync, readdirSync, symlinkSync, truncateSync } from 'fs';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import {
  buildLifecycleSnapshot,
  restoreAiPromptsArchive,
  createAiPromptsArchive,
  createLifecycleBackup,
  exportLifecycleReport,
  getLifecycleArchiveRoot,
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

    await writeFile(
      project.configPath,
      JSON.stringify({
        version: '1.0.0',
        modules: [],
      }, null, 2),
      'utf-8'
    );
    await writeFile(artifactPath, '{ invalid json', 'utf-8');

    await restoreLifecycleBackup(project.path, backup);

    const restoredConfig = JSON.parse(await readFile(project.configPath, 'utf-8'));
    const restoredArtifact = await readFile(artifactPath, 'utf-8');

    expect(restoredConfig.modules).toEqual(snapshot.artifact.extensionsConfig.modules);
    expect(restoredArtifact).toContain('"schemaVersion": 1');
    expect(loadLifecycleArtifact(project.path)).not.toBeNull();
  });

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
