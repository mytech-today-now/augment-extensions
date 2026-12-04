import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { captureCommand } from '../process';
import { detectTools, extractCommandHelp, type Tool } from '../extractCommandHelp';

jest.mock('../process', () => {
  const actual = jest.requireActual('../process');
  return { ...actual, captureCommand: jest.fn() };
});

const mockCaptureCommand = captureCommand as jest.MockedFunction<typeof captureCommand>;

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
});
