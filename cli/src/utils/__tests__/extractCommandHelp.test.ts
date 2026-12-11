import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { captureCommand } from '../process';
import { detectTools, executeHelp, extractCommandHelp, type Tool } from '../extractCommandHelp';

jest.mock('../process', () => {
  const actual = jest.requireActual('../process');
  return { ...actual, captureCommand: jest.fn() };
});

const mockCaptureCommand = captureCommand as jest.MockedFunction<typeof captureCommand>;
const actualCaptureCommand = jest.requireActual('../process').captureCommand as typeof captureCommand;

function quoteCommandToken(value: string): string {
  return `"${value.replace(/[\\"]/g, character => `\\${character}`)}"`;
}

function createNodeCommandFixture(projectRoot: string, name: string, source: string): string {
  const scriptPath = path.join(projectRoot, `${name}.cjs`);
  fs.writeFileSync(scriptPath, source, 'utf8');
  return `${quoteCommandToken(process.execPath)} ${quoteCommandToken(scriptPath)}`;
}

function shellQuote(value: string): string {
  return `'${value.replace(/'/g, "'\\''")}'`;
}

function createExecutableFixture(projectRoot: string, name: string, source: string): string {
  const scriptPath = path.join(projectRoot, `${name}.cjs`);
  fs.writeFileSync(scriptPath, source, 'utf8');

  if (process.platform === 'win32') {
    const executablePath = path.join(projectRoot, `${name}.cmd`);
    fs.writeFileSync(
      executablePath,
      `@echo off\r\n"${process.execPath}" "${scriptPath}" %*\r\n`,
      'utf8'
    );
    return quoteCommandToken(executablePath);
  }

  const executablePath = path.join(projectRoot, name);
  fs.writeFileSync(
    executablePath,
    `#!/bin/sh\nexec ${shellQuote(process.execPath)} ${shellQuote(scriptPath)} "$@"\n`,
    'utf8'
  );
  fs.chmodSync(executablePath, 0o755);
  return quoteCommandToken(executablePath);
}

describe('command help generation', () => {
  let projectRoot: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleWarnSpy: jest.SpyInstance;
  const tools: Tool[] = [
    { name: 'Beads', command: 'fixture-bd', directory: '.beads' },
    { name: 'OpenSpec', command: 'fixture-openspec', directory: 'openspec' },
    { name: 'Augx', command: 'fixture-augx', directory: '.augment' }
  ];

  beforeEach(() => {
    projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-init-help-'));
    mockCaptureCommand.mockReset();
    mockCaptureCommand.mockResolvedValue({ stdout: 'Fixture help output\n', stderr: '', status: 0, signal: null });
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    fs.rmSync(projectRoot, { recursive: true, force: true });
  });

  it('detects integrations from repository directories only', () => {
    fs.mkdirSync(path.join(projectRoot, '.beads'));
    fs.mkdirSync(path.join(projectRoot, '.augment'));

    expect(detectTools(projectRoot, tools).map(tool => tool.name)).toEqual(['Beads', 'Augx']);
    expect(mockCaptureCommand).not.toHaveBeenCalled();
  });

  it('writes repeatable help with a verifiable Augx ownership marker', async () => {
    fs.mkdirSync(path.join(projectRoot, '.beads'));
    const outputPath = path.join('.augment', 'COMMAND_HELP.md');

    await extractCommandHelp(projectRoot, outputPath, [tools[0]]);
    const firstContent = fs.readFileSync(path.join(projectRoot, outputPath), 'utf8');
    expect(firstContent).toMatch(/^<!-- augx-generated:command-help sha256:[0-9a-f]{64} -->/);

    mockCaptureCommand.mockResolvedValueOnce({ stdout: 'Updated fixture help\n', stderr: '', status: 0, signal: null });
    await extractCommandHelp(projectRoot, outputPath, [tools[0]]);
    const updatedContent = fs.readFileSync(path.join(projectRoot, outputPath), 'utf8');
    expect(updatedContent).toContain('Updated fixture help');
    expect(updatedContent).not.toBe(firstContent);
  });

  it('preserves edited command help and refuses to overwrite it', async () => {
    fs.mkdirSync(path.join(projectRoot, '.beads'));
    const outputPath = path.join('.augment', 'COMMAND_HELP.md');
    await extractCommandHelp(projectRoot, outputPath, [tools[0]]);

    const fullPath = path.join(projectRoot, outputPath);
    const editedContent = `${fs.readFileSync(fullPath, 'utf8')}\nUser-authored note\n`;
    fs.writeFileSync(fullPath, editedContent, 'utf8');

    await expect(extractCommandHelp(projectRoot, outputPath, [tools[0]])).rejects.toThrow(
      'Existing command help has no intact Augx ownership marker'
    );
    expect(fs.readFileSync(fullPath, 'utf8')).toBe(editedContent);
  });

  it('preserves existing unmarked command help', async () => {
    fs.mkdirSync(path.join(projectRoot, '.beads'));
    fs.mkdirSync(path.join(projectRoot, '.augment'));
    const outputPath = path.join('.augment', 'COMMAND_HELP.md');
    const fullPath = path.join(projectRoot, outputPath);
    const userContent = '# Project command notes\nKeep this content.\n';
    fs.writeFileSync(fullPath, userContent, 'utf8');

    await expect(extractCommandHelp(projectRoot, outputPath, [tools[0]])).rejects.toThrow(
      'Existing command help has no intact Augx ownership marker'
    );
    expect(fs.readFileSync(fullPath, 'utf8')).toBe(userContent);
  });

  it('rejects signaled help even when the process emitted plausible output', async () => {
    mockCaptureCommand.mockResolvedValue({
      stdout: '# Fixture help\n',
      stderr: '',
      status: null,
      signal: 'SIGTERM'
    });

    await expect(executeHelp('fixture-bd')).rejects.toMatchObject({
      name: 'CommandCaptureError',
      stage: 'exit',
      signal: 'SIGTERM'
    });
  });

  it('tries the Cobra-style fallback after a failed primary probe', async () => {
    mockCaptureCommand
      .mockResolvedValueOnce({ stdout: '', stderr: 'primary diagnostic\n', status: 7, signal: null })
      .mockResolvedValueOnce({ stdout: 'Fallback fixture help\n', stderr: '', status: 0, signal: null });

    await expect(executeHelp('fixture-bd blocked')).resolves.toBe('Fallback fixture help\n');
    expect(mockCaptureCommand).toHaveBeenNthCalledWith(
      1,
      'fixture-bd',
      ['blocked', '--help'],
      { timeout: 5000, maxOutputBytes: 256 * 1024 }
    );
    expect(mockCaptureCommand).toHaveBeenNthCalledWith(
      2,
      'fixture-bd',
      ['help', 'blocked'],
      { timeout: 5000, maxOutputBytes: 256 * 1024 }
    );
  });

  describe('real executable fixtures', () => {
    beforeEach(() => {
      mockCaptureCommand.mockImplementation(actualCaptureCommand);
      fs.mkdirSync(path.join(projectRoot, '.beads'));
    });

    it.each([
      {
        label: 'nonzero stdout',
        source: "process.stdout.write('# Plausible fixture help\\n'); process.exitCode = 7;",
        expectedStage: 'exit'
      },
      {
        label: 'nonzero stderr',
        source: "process.stderr.write('fixture diagnostic\\n'); process.exitCode = 7;",
        expectedStage: 'exit'
      },
      {
        label: 'signal termination',
        source: "process.stdout.write('# Plausible fixture help\\n'); setTimeout(() => process.kill(process.pid, 'SIGTERM'), 50);",
        expectedStage: 'exit'
      },
      {
        label: 'empty output',
        source: 'process.exitCode = 0;',
        expectedStage: 'empty-output'
      }
    ])('preserves existing generated help after $label', async ({ label, source, expectedStage }) => {
      const outputPath = path.join('.augment', 'COMMAND_HELP.md');
      const validTool: Tool = {
        name: 'Fixture',
        command: createExecutableFixture(projectRoot, `${label}-valid`, "process.stdout.write('Valid fixture help\\n');"),
        directory: '.beads'
      };

      await extractCommandHelp(projectRoot, outputPath, [validTool]);
      const fullOutputPath = path.join(projectRoot, outputPath);
      const originalHelp = fs.readFileSync(fullOutputPath, 'utf8');
      const failedTool = {
        ...validTool,
        command: createExecutableFixture(projectRoot, `${label}-failed`, source)
      };

      const extraction = extractCommandHelp(projectRoot, outputPath, [failedTool]);
      await expect(extraction).rejects.toMatchObject({
        name: 'CommandCaptureError',
        stage: expectedStage
      });
      expect(fs.readFileSync(fullOutputPath, 'utf8')).toBe(originalHelp);
    });

    it.each([
      { stream: 'stdout', source: "process.stdout.write('Help from stdout\\n');", expected: 'Help from stdout\n' },
      { stream: 'stderr', source: "process.stderr.write('Help from stderr\\n');", expected: 'Help from stderr\n' }
    ])('accepts successful help from $stream', async ({ source, expected }) => {
      const command = createNodeCommandFixture(projectRoot, `success-${expected.length}`, source);
      await expect(executeHelp(command)).resolves.toBe(expected);
    });

    it('preserves timeout and output-limit failures', async () => {
      const slowCommand = createNodeCommandFixture(
        projectRoot,
        'slow-help',
        'setInterval(() => {}, 1000);'
      );
      await expect(executeHelp(slowCommand, '--help', 100)).rejects.toMatchObject({
        name: 'CommandCaptureError',
        stage: 'timeout'
      });

      const largeCommand = createNodeCommandFixture(
        projectRoot,
        'large-help',
        "process.stdout.write('x'.repeat(1024));"
      );
      await expect(executeHelp(largeCommand, '--help', 5000, 64)).rejects.toMatchObject({
        name: 'CommandCaptureError',
        stage: 'output-limit'
      });
    });

    it('preserves owned help when extraction times out or exceeds its output limit', async () => {
      const outputPath = path.join('.augment', 'COMMAND_HELP.md');
      const validTool: Tool = {
        name: 'Fixture',
        command: createExecutableFixture(projectRoot, 'bounded-valid', "process.stdout.write('Valid fixture help\\n');"),
        directory: '.beads'
      };
      await extractCommandHelp(projectRoot, outputPath, [validTool]);

      const fullOutputPath = path.join(projectRoot, outputPath);
      const originalHelp = fs.readFileSync(fullOutputPath, 'utf8');
      const slowTool = {
        ...validTool,
        command: createNodeCommandFixture(projectRoot, 'bounded-timeout', 'setInterval(() => {}, 1000);')
      };
      await expect(extractCommandHelp(projectRoot, outputPath, [slowTool])).rejects.toMatchObject({
        name: 'CommandCaptureError',
        stage: 'timeout'
      });
      expect(fs.readFileSync(fullOutputPath, 'utf8')).toBe(originalHelp);

      const largeTool = {
        ...validTool,
        command: createNodeCommandFixture(projectRoot, 'bounded-output-limit', "process.stdout.write('x'.repeat(1024));")
      };
      await expect(extractCommandHelp(projectRoot, outputPath, [largeTool], 64)).rejects.toMatchObject({
        name: 'CommandCaptureError',
        stage: 'output-limit'
      });
      expect(fs.readFileSync(fullOutputPath, 'utf8')).toBe(originalHelp);
    });

    it('keeps the fallback help invocation after a nonzero primary result', async () => {
      const command = createExecutableFixture(
        projectRoot,
        'fallback-help',
        [
          'const args = process.argv.slice(2);',
          "if (args[0] === 'blocked' && args[1] === '--help') { process.stderr.write('primary failed\\n'); process.exitCode = 7; }",
          "else if (args[0] === 'help' && args[1] === 'blocked') process.stdout.write('Fallback fixture help\\n');",
          "else process.stdout.write('Unexpected invocation\\n');"
        ].join('\n')
      );

      await expect(executeHelp(`${command} blocked`)).resolves.toBe('Fallback fixture help\n');
    });
  });
});
