import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync, symlinkSync, truncateSync } from 'fs';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import { lifecycleCommand } from '@cli/commands/lifecycle';
import {
  createLifecycleBackup,
  getLifecycleArchiveRoot,
  getLifecycleBackupRoot,
  refreshLifecycleArtifact,
} from '@cli/utils/lifecycle';
import { DEFAULT_ZIP_CREATE_LIMITS } from '@cli/utils/zip-archive';
import { checksumFile, createZipArchiveFromEntries, extractZipArchiveSafely } from '@cli/utils/zip-archive';

async function createPromptRestoreFixture(testEnv: TestEnvironment, name: string) {
  const project = await testEnv.createProject({ name });
  const currentPromptPath = join(project.path, 'ai-prompts', 'notes', 'current.md');
  const unrelatedPromptPath = join(project.path, 'ai-prompts', 'private', 'keep.md');
  const currentBytes = Buffer.from('newer current prompt\n');
  const unrelatedBytes = Buffer.from('unrelated custom prompt\0bytes\n');
  const archivedBytes = Buffer.from('older archived prompt\n');
  await mkdir(join(project.path, 'ai-prompts', 'notes'), { recursive: true });
  await mkdir(join(project.path, 'ai-prompts', 'private'), { recursive: true });
  await writeFile(currentPromptPath, currentBytes);
  await writeFile(unrelatedPromptPath, unrelatedBytes);

  const archivePath = join(getLifecycleArchiveRoot(project.path), 'retained-older.zip');
  const created = await createZipArchiveFromEntries(
    [{ relativePath: 'ai-prompts/notes/current.md', data: archivedBytes }],
    archivePath
  );
  refreshLifecycleArtifact(project.path, {
    archive: {
      id: 'retained-older',
      createdAt: new Date().toISOString(),
      path: created.path,
      checksum: created.checksum,
      source: 'isolated command fixture',
    },
  });

  return {
    project,
    currentPromptPath,
    unrelatedPromptPath,
    currentBytes,
    unrelatedBytes,
    archivedBytes,
    archivePath,
  };
}

describe('lifecycle command archive diagnostics', () => {
  let testEnv: TestEnvironment;
  let originalCwd: string;
  let originalExitCode: number | undefined;

  beforeEach(async () => {
    originalCwd = process.cwd();
    originalExitCode = process.exitCode;
    testEnv = new TestEnvironment();
    await testEnv.setup();
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    process.exitCode = originalExitCode ?? 0;
    vi.restoreAllMocks();
    await testEnv.cleanup();
  });

  it('shows every prompt collision in dry-run without creating lifecycle outputs', async () => {
    const fixture = await createPromptRestoreFixture(testEnv, 'archive-command-dry-run-project');
    const artifactPath = join(fixture.project.path, '.augment', 'lifecycle.json');
    const artifactBefore = await readFile(artifactPath);
    const archiveBefore = await readFile(fixture.archivePath);
    process.chdir(fixture.project.path);
    const output = vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'restore-ai-prompts-directory', dryRun: true }, null);

    const outputText = output.mock.calls.flat().map(String).join('\n');
    expect(outputText).toContain('ai-prompts conflicts:');
    expect(outputText).toContain('ai-prompts/notes/current.md');
    expect(outputText).toContain('replaceable');
    expect(await readFile(fixture.currentPromptPath)).toEqual(fixture.currentBytes);
    expect((await readFile(artifactPath)).equals(artifactBefore)).toBe(true);
    expect((await readFile(fixture.archivePath)).equals(archiveBefore)).toBe(true);
    expect(readdirSync(getLifecycleBackupRoot(fixture.project.path))).toEqual([]);
    expect(readdirSync(getLifecycleArchiveRoot(fixture.project.path))).toEqual(['retained-older.zip']);
  });

  it('requires explicit force for noninteractive prompt replacement', async () => {
    const fixture = await createPromptRestoreFixture(testEnv, 'archive-command-noninteractive-project');
    const artifactPath = join(fixture.project.path, '.augment', 'lifecycle.json');
    const artifactBefore = await readFile(artifactPath);
    process.chdir(fixture.project.path);
    const diagnostic = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'restore-ai-prompts-directory' }, null);

    expect(process.exitCode).toBe(1);
    expect(String(diagnostic.mock.calls[0]?.[0])).toContain('--force');
    expect(String(diagnostic.mock.calls[0]?.[0])).toContain('ai-prompts/notes/current.md');
    expect(await readFile(fixture.currentPromptPath)).toEqual(fixture.currentBytes);
    expect((await readFile(artifactPath)).equals(artifactBefore)).toBe(true);
    expect(readdirSync(getLifecycleBackupRoot(fixture.project.path))).toEqual([]);
    expect(readdirSync(getLifecycleArchiveRoot(fixture.project.path))).toEqual(['retained-older.zip']);
  });

  it('writes nothing when the operator declines prompt replacement', async () => {
    const fixture = await createPromptRestoreFixture(testEnv, 'archive-command-declined-project');
    const artifactPath = join(fixture.project.path, '.augment', 'lifecycle.json');
    const artifactBefore = await readFile(artifactPath);
    const archiveBefore = await readFile(fixture.archivePath);
    process.chdir(fixture.project.path);
    const output = vi.spyOn(console, 'log').mockImplementation(() => {});
    const prompt = vi.fn(async () => ({ confirm: false }));

    await lifecycleCommand('repair', { fix: 'restore-ai-prompts-directory' }, { prompt });

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(String(output.mock.calls.flat().map(String).join('\n'))).toContain('no project files were changed');
    expect(await readFile(fixture.currentPromptPath)).toEqual(fixture.currentBytes);
    expect(await readFile(fixture.unrelatedPromptPath)).toEqual(fixture.unrelatedBytes);
    expect((await readFile(artifactPath)).equals(artifactBefore)).toBe(true);
    expect((await readFile(fixture.archivePath)).equals(archiveBefore)).toBe(true);
    expect(readdirSync(getLifecycleBackupRoot(fixture.project.path))).toEqual([]);
    expect(readdirSync(getLifecycleArchiveRoot(fixture.project.path))).toEqual(['retained-older.zip']);
  });

  it('requires a verified recovery archive before a forced repair replacement', async () => {
    const fixture = await createPromptRestoreFixture(testEnv, 'archive-command-forced-project');
    process.chdir(fixture.project.path);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'restore-ai-prompts-directory', force: true }, null);

    expect(await readFile(fixture.currentPromptPath)).toEqual(fixture.archivedBytes);
    expect(await readFile(fixture.unrelatedPromptPath)).toEqual(fixture.unrelatedBytes);
    const artifact = JSON.parse(await readFile(join(fixture.project.path, '.augment', 'lifecycle.json'), 'utf-8'));
    const recoveryArchive = artifact.archives.find((entry: { source?: string }) =>
      entry.source === 'pre-restore lifecycle recovery'
    );
    expect(recoveryArchive).toBeDefined();
    expect(checksumFile(recoveryArchive.path)).toBe(recoveryArchive.checksum);

    const recoveryDirectory = join(testEnv.tempDir, 'forced-restore-recovery');
    await mkdir(recoveryDirectory, { recursive: true });
    await extractZipArchiveSafely(recoveryArchive.path, recoveryDirectory);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'notes', 'current.md'))).toEqual(fixture.currentBytes);
    expect(await readFile(join(recoveryDirectory, 'ai-prompts', 'private', 'keep.md'))).toEqual(fixture.unrelatedBytes);
    expect(readFileSync(join(getLifecycleBackupRoot(fixture.project.path), readdirSync(getLifecycleBackupRoot(fixture.project.path))[0], 'manifest.json'), 'utf-8'))
      .not.toContain('ai-prompts');
  });

  it('accepts an explicit interactive confirmation before replacing prompt files', async () => {
    const fixture = await createPromptRestoreFixture(testEnv, 'archive-command-confirmed-project');
    process.chdir(fixture.project.path);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const prompt = vi.fn(async () => ({ confirm: true }));

    await lifecycleCommand('repair', { fix: 'restore-ai-prompts-directory' }, { prompt });

    expect(prompt).toHaveBeenCalledTimes(1);
    expect(await readFile(fixture.currentPromptPath)).toEqual(fixture.archivedBytes);
    expect(await readFile(fixture.unrelatedPromptPath)).toEqual(fixture.unrelatedBytes);
    const artifact = JSON.parse(await readFile(join(fixture.project.path, '.augment', 'lifecycle.json'), 'utf-8'));
    expect(artifact.archives.some((entry: { source?: string }) => entry.source === 'pre-restore lifecycle recovery')).toBe(true);
  });

  it('reports a root link refusal without external targets or an exception stack', async () => {
    const project = await testEnv.createProject({ name: 'archive-command-root-link-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const externalPromptsDir = join(testEnv.tempDir, 'external-command-prompts');
    await mkdir(externalPromptsDir, { recursive: true });
    await writeFile(join(externalPromptsDir, 'private-sentinel.txt'), 'EXTERNAL_ARCHIVE_SENTINEL', 'utf-8');
    symlinkSync(externalPromptsDir, promptsDir, process.platform === 'win32' ? 'junction' : 'dir');
    process.chdir(project.path);

    const diagnostic = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'rebuild-ai-prompts-archive', force: true });

    expect(process.exitCode).toBe(1);
    expect(diagnostic).toHaveBeenCalledTimes(1);
    const diagnosticText = String(diagnostic.mock.calls[0][0]);
    expect(diagnosticText).toContain(promptsDir);
    expect(diagnosticText).toContain('Replace it with a regular in-project directory and retry.');
    expect(diagnosticText).not.toContain(externalPromptsDir);
    expect(diagnosticText).not.toContain('EXTERNAL_ARCHIVE_SENTINEL');
    expect(diagnosticText).not.toContain(' at ');
    const archiveFiles = readdirSync(getLifecycleArchiveRoot(project.path)).filter((name) => name.endsWith('.zip'));
    expect(archiveFiles).toEqual([]);
    expect(existsSync(join(externalPromptsDir, 'private-sentinel.txt'))).toBe(true);
  });

  it('reports a creation-limit refusal without replacing retained archives or exposing a stack', async () => {
    const project = await testEnv.createProject({ name: 'archive-command-limit-project' });
    const promptsDir = join(project.path, 'ai-prompts');
    const oversizedFile = join(promptsDir, 'too-large.bin');
    await mkdir(promptsDir, { recursive: true });
    await writeFile(oversizedFile, Buffer.from([0]));
    truncateSync(oversizedFile, DEFAULT_ZIP_CREATE_LIMITS.maxFileBytes + 1);

    const archiveRoot = getLifecycleArchiveRoot(project.path);
    const retainedArchive = join(archiveRoot, 'retained.zip');
    const retainedContents = Buffer.from('retained archive contents');
    await mkdir(archiveRoot, { recursive: true });
    await writeFile(retainedArchive, retainedContents);
    process.chdir(project.path);

    const diagnostic = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'rebuild-ai-prompts-archive', force: true });

    expect(process.exitCode).toBe(1);
    expect(diagnostic).toHaveBeenCalledTimes(1);
    const diagnosticText = String(diagnostic.mock.calls[0][0]);
    expect(diagnosticText).toContain(promptsDir);
    expect(diagnosticText).toContain('64 MiB per file');
    expect(diagnosticText).toContain('Back up this directory before moving or reducing files, then retry.');
    expect(diagnosticText).not.toContain('ZipArchiveCreationLimitError');
    expect(diagnosticText).not.toContain(' at ');
    expect((await readFile(retainedArchive)).equals(retainedContents)).toBe(true);
    expect(readdirSync(archiveRoot).sort()).toEqual(['retained.zip']);
  });

  it('reports a malformed lifecycle backup field without changing targets or exposing a stack', async () => {
    const project = await testEnv.createProject({ name: 'backup-command-malformed-manifest-project' });
    const backup = createLifecycleBackup(project.path, 'command malformed manifest test');
    const manifestPath = join(backup.path, 'manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const externalSentinel = join(testEnv.tempDir, 'outside-command-sentinel.txt');
    const sentinelContents = Buffer.from('outside command sentinel');
    await writeFile(externalSentinel, sentinelContents);
    manifest.files.push({ path: '../outside-command-sentinel.txt', checksum: 'a'.repeat(64), size: 0 });
    await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');

    const currentConfig = Buffer.from('current project config must remain unchanged');
    await writeFile(project.configPath, currentConfig);
    process.chdir(project.path);

    const diagnostic = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});

    await lifecycleCommand('repair', { fix: 'restore-backup', force: true });

    expect(process.exitCode).toBe(1);
    expect(diagnostic).toHaveBeenCalledTimes(1);
    const diagnosticText = String(diagnostic.mock.calls[0][0]);
    expect(diagnosticText).toContain('files[1].path');
    expect(diagnosticText).toContain('Inspect .augment/lifecycle/backups');
    expect(diagnosticText).toContain('manual recovery into a new directory');
    expect(diagnosticText).not.toContain(externalSentinel);
    expect(diagnosticText).not.toContain('outside command sentinel');
    expect(diagnosticText).not.toContain(' at ');
    expect((await readFile(project.configPath)).equals(currentConfig)).toBe(true);
    expect((await readFile(externalSentinel)).equals(sentinelContents)).toBe(true);
  });
});
