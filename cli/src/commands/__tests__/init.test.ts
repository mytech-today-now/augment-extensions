import * as fs from 'fs';
import * as path from 'path';
import { initCommand } from '../init';
import { parseInitIntegration } from '../init';
import { extractCommandHelp } from '../../utils/extractCommandHelp';
import { getInteractivePrompt, type InteractivePrompt } from '../../utils/interactive-prompt';
import { runJevInitOnboarding } from '../../utils/init-jev';
import { initializeOpenSpecProject } from '../../utils/init-integrations';
import { captureCommand, CommandCaptureError } from '../../utils/process';

jest.mock('fs');
jest.mock('../../utils/interactive-prompt');
jest.mock('../../utils/install-rules', () => ({
  installCharacterCountRule: jest.fn().mockResolvedValue({ success: true }),
  installEmDashRule: jest.fn().mockResolvedValue({ success: true }),
  installAsciiOnlyCodeRule: jest.fn().mockResolvedValue({ success: true }),
  installUtf8NonCodeRule: jest.fn().mockResolvedValue({ success: true }),
  installNoEmojiRule: jest.fn().mockResolvedValue({ success: true })
}));
jest.mock('../../utils/extractCommandHelp', () => {
  const actual = jest.requireActual('../../utils/extractCommandHelp');
  return { ...actual, extractCommandHelp: jest.fn().mockResolvedValue(undefined) };
});
jest.mock('../../utils/init-jev', () => ({ runJevInitOnboarding: jest.fn().mockResolvedValue(undefined) }));
jest.mock('../../utils/init-integrations', () => ({ initializeOpenSpecProject: jest.fn().mockResolvedValue(undefined) }));
jest.mock('../../utils/process', () => {
  const actual = jest.requireActual('../../utils/process');
  return { ...actual, captureCommand: jest.fn() };
});
jest.mock('chalk', () => ({
  default: {
    blue: (str: string) => str,
    green: (str: string) => str,
    red: (str: string) => str,
    gray: (str: string) => str,
    yellow: (str: string) => str,
    cyan: (str: string) => str,
    bold: {
      blue: (str: string) => str,
      green: (str: string) => str
    }
  },
  bold: {
    blue: (str: string) => str,
    green: (str: string) => str
  },
  blue: (str: string) => str,
  green: (str: string) => str,
  red: (str: string) => str,
  gray: (str: string) => str,
  yellow: (str: string) => str,
  cyan: (str: string) => str
}));

const mockFs = fs as jest.Mocked<typeof fs>;
const mockExtractCommandHelp = extractCommandHelp as jest.MockedFunction<typeof extractCommandHelp>;
const mockGetInteractivePrompt = getInteractivePrompt as jest.MockedFunction<typeof getInteractivePrompt>;
const mockRunJevInitOnboarding = runJevInitOnboarding as jest.MockedFunction<typeof runJevInitOnboarding>;
const mockInitializeOpenSpecProject = initializeOpenSpecProject as jest.MockedFunction<typeof initializeOpenSpecProject>;
const mockCaptureCommand = captureCommand as jest.MockedFunction<typeof captureCommand>;
const mockPrompt = jest.fn();
let extensionsConfigLockContents = '';
const interactivePrompt: InteractivePrompt = {
  prompt: mockPrompt as InteractivePrompt['prompt']
};

function mockConfigRead(contents: string): void {
  mockFs.readFileSync.mockImplementation((filePath: any) =>
    String(filePath).endsWith('extensions.json.lock') ? extensionsConfigLockContents : contents
  );
}

describe('Init Command', () => {
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    jest.clearAllMocks();
    mockPrompt.mockReset();
    mockGetInteractivePrompt.mockReset();
    mockGetInteractivePrompt.mockResolvedValue(interactivePrompt);
    mockInitializeOpenSpecProject.mockReset();
    mockInitializeOpenSpecProject.mockResolvedValue(undefined);
    mockCaptureCommand.mockReset();
    mockCaptureCommand.mockImplementation(async (_command, args) => {
      const beadsDir = path.join(process.cwd(), '.beads');
      const result = args?.includes('context')
        ? { backend: 'dolt', dolt_mode: 'embedded', beads_dir: beadsDir }
        : { database_path: path.join(beadsDir, 'embeddeddolt'), issue_count: 7 };
      return { stdout: JSON.stringify(result), stderr: '', status: 0, signal: null };
    });
    mockFs.mkdtempSync.mockImplementation(prefix => `${prefix}test`);
    extensionsConfigLockContents = '';
    mockFs.openSync.mockReturnValue(41);
    mockFs.writeSync.mockImplementation((_fd: any, data: any) => {
      extensionsConfigLockContents = String(data);
      return Buffer.byteLength(extensionsConfigLockContents);
    });
    mockFs.fsyncSync.mockImplementation(() => undefined);
    mockFs.closeSync.mockImplementation(() => undefined);
    mockFs.unlinkSync.mockImplementation(() => undefined);
    mockFs.lstatSync.mockReturnValue({
      mode: 0o666,
      isSymbolicLink: () => false,
      isFile: () => true
    } as any);
    process.exitCode = 0;
  });

  afterEach(() => {
    try {
      consoleLogSpy.mockRestore();
      consoleErrorSpy.mockRestore();
    } finally {
      process.exitCode = 0;
    }
  });

  it('prompts before overwriting an existing initialization', async () => {
    mockFs.existsSync.mockReturnValue(true);
    mockPrompt.mockResolvedValueOnce({ overwrite: false });

    await initCommand({});

    expect(mockPrompt).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          type: 'confirm',
          name: 'overwrite',
          message: 'Augment Extensions already initialized. Overwrite?'
        })
      ])
    );
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Initialization cancelled.'));
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
  });

  it('falls back cleanly when prompt support is unavailable', async () => {
    mockFs.existsSync.mockReturnValue(true);
    mockConfigRead('Augment Extensions\n.augment/extensions.json');
    mockGetInteractivePrompt.mockResolvedValueOnce(null);

    await initCommand({});

    expect(consoleLogSpy).toHaveBeenCalledWith(
      expect.stringContaining('Interactive prompts are unavailable in this terminal')
    );
    expect(mockRunJevInitOnboarding).toHaveBeenCalledWith(null, process.cwd());
    expect(mockPrompt).not.toHaveBeenCalled();
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
  });

  it('--yes completes base initialization and never turns on Jev provider behavior', async () => {
    mockFs.existsSync.mockReturnValue(false);

    await initCommand({ yes: true });

    expect(mockFs.writeFileSync.mock.calls.some(([filePath]) => {
      const normalized = path.normalize(String(filePath));
      return path.basename(normalized) === 'extensions.json' &&
        path.basename(path.dirname(normalized)).startsWith('.extensions-config-') &&
        path.dirname(path.dirname(normalized)) === path.join(process.cwd(), '.augment');
    })).toBe(true);
    expect(mockGetInteractivePrompt).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).toHaveBeenCalledWith(null, process.cwd());
    expect(mockPrompt).not.toHaveBeenCalled();
  });

  it('shows the bounded output-limit warning and retains generated help', async () => {
    mockFs.existsSync.mockReturnValue(false);
    mockExtractCommandHelp.mockRejectedValueOnce(
      new CommandCaptureError('output-limit', 'bd', 100)
    );

    await initCommand({ yes: true });

    expect(consoleLogSpy).toHaveBeenCalledWith(
      expect.stringContaining('Command help exceeded the output limit; existing help was retained.')
    );
  });

  it('shows the bounded timeout warning and retains generated help', async () => {
    mockFs.existsSync.mockReturnValue(false);
    mockExtractCommandHelp.mockRejectedValueOnce(
      new CommandCaptureError('timeout', 'bd', 100)
    );

    await initCommand({ yes: true });

    expect(consoleLogSpy).toHaveBeenCalledWith(
      expect.stringContaining('Command help timed out; existing help was retained.')
    );
  });

  it('still runs the optional Jev stage when optional rule prompts are disabled', async () => {
    mockFs.existsSync.mockReturnValue(false);

    await initCommand({ optionalRules: false });

    expect(mockGetInteractivePrompt).toHaveBeenCalledTimes(1);
    expect(mockRunJevInitOnboarding).toHaveBeenCalledWith(interactivePrompt, process.cwd());
  });

  it('completes base initialization without a TTY when optional rule prompts are disabled', async () => {
    mockFs.existsSync.mockReturnValue(false);
    mockGetInteractivePrompt.mockResolvedValueOnce(null);

    await initCommand({ optionalRules: false });

    expect(mockFs.writeFileSync.mock.calls.some(([filePath]) => {
      const normalized = path.normalize(String(filePath));
      return path.basename(normalized) === 'extensions.json' &&
        path.basename(path.dirname(normalized)).startsWith('.extensions-config-') &&
        path.dirname(path.dirname(normalized)) === path.join(process.cwd(), '.augment');
    })).toBe(true);
    expect(mockRunJevInitOnboarding).toHaveBeenCalledWith(null, process.cwd());
  });

  it.each([
    ['beads', ['beads']],
    ['Beads', ['Beads']],
    ['openspec', ['openspec']],
    ['OpenSpec', ['OpenSpec']],
    ['open spec', ['open', 'spec']],
    ['Open Spec', ['Open', 'Spec']],
    ['OPENSPEC', ['OPENSPEC']]
  ])('accepts the explicit integration spelling %s', (_label, args) => {
    expect(parseInitIntegration(args)).toBe(args[0].toLowerCase().startsWith('beads') ? 'beads' : 'openspec');
  });

  it.each([
    ['neither', []],
    ['Beads only', ['.beads']],
    ['OpenSpec only', ['openspec']],
    ['both', ['.beads', 'openspec']]
  ])('plain initialization detects only repository integrations: %s', async (_label, directories) => {
    const augmentDir = path.join(process.cwd(), '.augment');
    const existingDirectories = new Set([augmentDir, ...directories.map(directory => path.join(process.cwd(), directory))]);
    mockFs.existsSync.mockImplementation(filePath => existingDirectories.has(path.normalize(String(filePath))));

    await initCommand({ yes: true, optionalRules: false });

    const detectedTools = mockExtractCommandHelp.mock.calls[0]?.[2] ?? [];
    const tools = detectedTools.map(tool => tool.name);
    expect(tools).toContain('Augx');
    expect(tools.includes('Beads')).toBe(directories.includes('.beads'));
    expect(tools.includes('OpenSpec')).toBe(directories.includes('openspec'));
    expect(mockFs.writeFileSync.mock.calls.some(([filePath]) => String(filePath).includes(`${path.sep}.beads${path.sep}`)))
      .toBe(false);
  });

  it('keeps plain Augx success separate from an unready detected Beads integration', async () => {
    const augmentDir = path.join(process.cwd(), '.augment');
    const beadsDir = path.join(process.cwd(), '.beads');
    mockFs.existsSync.mockImplementation(filePath => {
      const normalizedPath = path.normalize(String(filePath));
      return normalizedPath === augmentDir || normalizedPath === beadsDir;
    });
    mockCaptureCommand.mockResolvedValueOnce({
      stdout: JSON.stringify({ backend: 'sqlite', beads_dir: beadsDir }),
      stderr: '',
      status: 0,
      signal: null
    });

    await initCommand({ yes: true, optionalRules: false });

    expect(process.exitCode).toBe(0);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Beads is not ready'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Augment Extensions initialized successfully'));
    expect(mockFs.writeFileSync.mock.calls.some(([filePath]) => String(filePath).includes(`${path.sep}.beads${path.sep}`)))
      .toBe(false);
  });

  it('explicit Beads mode reports a missing CLI without creating Beads files', async () => {
    mockFs.existsSync.mockReturnValue(false);
    mockCaptureCommand.mockRejectedValueOnce(new CommandCaptureError('spawn', 'bd'));

    await initCommand({}, ['Beads']);

    expect(process.exitCode).toBe(1);
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockFs.mkdirSync).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('`bd` CLI is unavailable'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('did not create or modify Beads files'));
    expect(mockCaptureCommand).toHaveBeenCalledWith(
      'bd',
      ['--readonly', '-C', process.cwd(), 'context', '--json'],
      expect.objectContaining({ cwd: process.cwd() })
    );
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).not.toHaveBeenCalled();
  });

  it('detects a missing CLI from Windows command-wrapper output without exposing it', async () => {
    const wrapperError = "'bd' is not recognized as an internal or external command.";
    mockCaptureCommand.mockResolvedValueOnce({
      stdout: '',
      stderr: wrapperError,
      status: 1,
      signal: null
    });

    await initCommand({}, ['beads']);

    expect(process.exitCode).toBe(1);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('`bd` CLI is unavailable'));
    expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain(wrapperError);
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
  });

  it('explicit Beads mode confirms a readable native store without changing it', async () => {
    mockFs.existsSync.mockReturnValue(true);

    await initCommand({}, ['beads']);

    expect(process.exitCode).toBe(0);
    expect(mockCaptureCommand).toHaveBeenCalledTimes(2);
    expect(mockCaptureCommand.mock.calls.every(([, args]) => args?.includes('--readonly'))).toBe(true);
    expect(mockCaptureCommand).toHaveBeenNthCalledWith(
      1,
      'bd',
      ['--readonly', '-C', process.cwd(), 'context', '--json'],
      expect.objectContaining({ timeout: 10_000, maxOutputBytes: 16 * 1024 })
    );
    expect(mockCaptureCommand).toHaveBeenNthCalledWith(
      2,
      'bd',
      ['--readonly', '-C', process.cwd(), 'info', '--json'],
      expect.objectContaining({ timeout: 10_000, maxOutputBytes: 16 * 1024 })
    );
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockFs.mkdirSync).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Native Beads embedded Dolt store is ready (7 issues)'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Augx did not modify Beads files.'));
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('bd create'));
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).not.toHaveBeenCalled();
  });

  it('explicit Beads mode rejects a non-native backend without probing task data', async () => {
    mockCaptureCommand.mockResolvedValueOnce({
      stdout: JSON.stringify({ backend: 'sqlite', beads_dir: path.join(process.cwd(), '.beads') }),
      stderr: '',
      status: 0,
      signal: null
    });

    await initCommand({}, ['beads']);

    expect(process.exitCode).toBe(1);
    expect(mockCaptureCommand).toHaveBeenCalledTimes(1);
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('no readable native embedded Dolt store'));
  });

  it('keeps Beads probe exceptions out of diagnostics', async () => {
    mockCaptureCommand.mockRejectedValueOnce(new Error('private command output'));

    await initCommand({}, ['beads']);

    expect(process.exitCode).toBe(1);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('readiness could not be verified'));
    expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain('private command output');
  });

  it('preserves existing Beads and completed files on a repeated readiness check', async () => {
    mockFs.existsSync.mockReturnValue(true);

    await initCommand({}, ['beads']);

    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockFs.mkdirSync).not.toHaveBeenCalled();
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).not.toHaveBeenCalled();
  });

  it('explicit OpenSpec mode runs only OpenSpec initialization', async () => {
    mockFs.existsSync.mockReturnValue(false);

    await initCommand({}, ['Open', 'Spec']);

    expect(mockInitializeOpenSpecProject).toHaveBeenCalledWith(process.cwd());
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockFs.mkdirSync).not.toHaveBeenCalled();
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).not.toHaveBeenCalled();
    expect(mockCaptureCommand).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec project guidance is in openspec/'));
  });

  it('reports a missing OpenSpec prerequisite without running core initialization', async () => {
    mockFs.existsSync.mockReturnValue(false);
    mockInitializeOpenSpecProject.mockRejectedValueOnce(
      new Error('The OpenSpec CLI is required for `augx init openspec`. Install OpenSpec, then retry.')
    );

    await initCommand({}, ['openspec']);

    expect(process.exitCode).toBe(1);
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('The OpenSpec CLI is required'));
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
  });

  it('rejects unknown init arguments without changing the project', async () => {
    await initCommand({}, ['database']);

    expect(process.exitCode).toBe(1);
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('Unknown init integration'));
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockInitializeOpenSpecProject).not.toHaveBeenCalled();
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
  });

  it('--yes preserves an existing Augx configuration', async () => {
    const configPath = path.join(process.cwd(), '.augment', 'extensions.json');
    mockFs.existsSync.mockImplementation(filePath => {
      const normalizedPath = path.normalize(String(filePath));
      return normalizedPath === path.join(process.cwd(), '.augment') || normalizedPath === configPath;
    });

    await initCommand({ yes: true, optionalRules: false });

    expect(mockFs.writeFileSync).not.toHaveBeenCalledWith(configPath, expect.any(String));
    expect(mockGetInteractivePrompt).not.toHaveBeenCalled();
  });
});
