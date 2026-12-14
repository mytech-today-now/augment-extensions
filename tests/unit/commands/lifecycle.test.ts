import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readdirSync, symlinkSync, truncateSync } from 'fs';
import { mkdir, readFile, writeFile } from 'fs/promises';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import { lifecycleCommand } from '@cli/commands/lifecycle';
import { createLifecycleBackup, getLifecycleArchiveRoot } from '@cli/utils/lifecycle';
import { DEFAULT_ZIP_CREATE_LIMITS } from '@cli/utils/zip-archive';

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
