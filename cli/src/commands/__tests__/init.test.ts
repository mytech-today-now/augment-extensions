import * as fs from 'fs';
import * as path from 'path';
import { initCommand } from '../init';
import { parseInitIntegration } from '../init';
import { extractCommandHelp } from '../../utils/extractCommandHelp';
import { getInteractivePrompt, type InteractivePrompt } from '../../utils/interactive-prompt';
import { runJevInitOnboarding } from '../../utils/init-jev';
import { initializeOpenSpecProject } from '../../utils/init-integrations';
import { CommandCaptureError } from '../../utils/process';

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
const mockPrompt = jest.fn();
const interactivePrompt: InteractivePrompt = {
  prompt: mockPrompt as InteractivePrompt['prompt']
};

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
    mockFs.mkdtempSync.mockImplementation(prefix => `${prefix}test`);
    mockFs.lstatSync.mockReturnValue({
      mode: 0o666,
      isSymbolicLink: () => false,
      isFile: () => true
    } as any);
    process.exitCode = 0;
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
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
    mockFs.readFileSync.mockReturnValue('Augment Extensions\n.augment/extensions.json');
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
      .toBe(directories.includes('.beads'));
  });

  it('explicit Beads mode creates only missing Beads files and skips core initialization', async () => {
    mockFs.existsSync.mockReturnValue(false);

    await initCommand({}, ['Beads']);

    const writtenPaths = mockFs.writeFileSync.mock.calls.map(([filePath]) => path.normalize(String(filePath)));
    expect(writtenPaths).toEqual(expect.arrayContaining([
      path.join(process.cwd(), '.beads', 'issues.jsonl'),
      path.join(process.cwd(), '.beads', 'config.json'),
      path.join(process.cwd(), 'scripts', 'completed.jsonl')
    ]));
    expect(writtenPaths.some(filePath => filePath.includes(`${path.sep}.augment${path.sep}`))).toBe(false);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('bd create'));
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
    expect(mockRunJevInitOnboarding).not.toHaveBeenCalled();
  });

  it('preserves existing Beads and completed files on repeat initialization', async () => {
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
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec project guidance is in openspec/'));
  });

  it('preserves existing OpenSpec files on repeat initialization', async () => {
    mockFs.existsSync.mockImplementation(filePath => path.normalize(String(filePath)) === path.join(process.cwd(), 'openspec'));

    await initCommand({}, ['openspec']);

    expect(mockInitializeOpenSpecProject).not.toHaveBeenCalled();
    expect(mockFs.writeFileSync).not.toHaveBeenCalled();
    expect(mockExtractCommandHelp).not.toHaveBeenCalled();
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
