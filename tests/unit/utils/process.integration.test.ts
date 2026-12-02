import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import {
  captureCommand,
  CommandCaptureError
} from '@cli/utils/process';

describe('captureCommand integration tests', () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-capture-test-'));
  });

  afterEach(() => {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('captures normal stdout, stderr, literal argv, and exit metadata', async () => {
    const result = await captureCommand(
      process.execPath,
      [
        '-e',
        'process.stdout.write(process.argv[process.argv.length - 1]); process.stderr.write("warning");',
        'literal argument with spaces'
      ],
      { cwd: tempDir, maxOutputBytes: 64 }
    );

    expect(result).toEqual({
      stdout: 'literal argument with spaces',
      stderr: 'warning',
      status: 0,
      signal: null
    });
  });

  it('preserves empty output and successful exit metadata', async () => {
    await expect(captureCommand(process.execPath, ['-e', 'void 0'], {
      cwd: tempDir,
      maxOutputBytes: 0
    })).resolves.toEqual({
      stdout: '',
      stderr: '',
      status: 0,
      signal: null
    });
  });

  it('rejects a timed-out synthetic child and terminates it', async () => {
    const capture = captureCommand(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
      cwd: tempDir,
      timeout: 50,
      maxOutputBytes: 64
    });

    await expect(capture).rejects.toMatchObject({
      name: 'CommandCaptureError',
      stage: 'timeout',
      message: 'Command help timed out; existing help was retained.'
    });
  });

  it('sanitizes a synthetic spawn failure', async () => {
    const missingDirectory = path.join(tempDir, 'missing-working-directory');

    const error = await captureCommand(process.execPath, [], {
      cwd: missingDirectory,
      timeout: 1000,
      maxOutputBytes: 64
    }).catch((failure: unknown) => failure);

    expect(error).toBeInstanceOf(CommandCaptureError);
    expect(error).toMatchObject({
      stage: 'spawn',
      executable: process.execPath
    });
    expect((error as Error).message).not.toMatch(/PATH|HOME|private/i);
  });

  it('accepts output exactly at the configured byte limit', async () => {
    const result = await captureCommand(process.execPath, ['-e', "process.stdout.write('12345678')"], {
      cwd: tempDir,
      maxOutputBytes: 8
    });

    expect(result).toEqual({
      stdout: '12345678',
      stderr: '',
      status: 0,
      signal: null
    });
  });

  it('supports Windows command wrappers with literal arguments containing spaces', async () => {
    if (process.platform !== 'win32') return;

    const wrapperPath = path.join(tempDir, 'help wrapper.cmd');
    fs.writeFileSync(wrapperPath, '@echo off\r\necho %~1\r\n', 'utf8');

    const result = await captureCommand(wrapperPath, ['literal argument with spaces'], {
      cwd: tempDir,
      maxOutputBytes: 64
    });

    expect(result.stdout.trim()).toBe('literal argument with spaces');
    expect(result.status).toBe(0);
  });
});
