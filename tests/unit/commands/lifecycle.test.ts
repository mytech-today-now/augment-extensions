import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readdirSync, symlinkSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { TestEnvironment } from '../../helpers/test-env';
import { lifecycleCommand } from '@cli/commands/lifecycle';
import { getLifecycleArchiveRoot } from '@cli/utils/lifecycle';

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
});
