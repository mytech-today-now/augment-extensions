import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { parseSkill } from '../../utils/skill-system';
import { skillCreateMcpCommand } from '../skill';

describe('skillCreateMcpCommand', () => {
  let workingDirectory: string;
  let originalDirectory: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;
  let processExitSpy: jest.SpyInstance;

  beforeEach(() => {
    originalDirectory = process.cwd();
    workingDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-skill-create-'));
    process.chdir(workingDirectory);
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    processExitSpy = jest.spyOn(process, 'exit').mockImplementation() as any;
  });

  afterEach(() => {
    process.chdir(originalDirectory);
    fs.rmSync(workingDirectory, { recursive: true, force: true });
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    processExitSpy.mockRestore();
  });

  it('serializes hostile-looking metadata and preserves multiline text through the skill loader', async () => {
    const name = 'MCP "server", YAML: value\nnext line';
    const description = 'Quoted: "text", value: [one, two]\nnext: line\n---\ntags: [not, metadata]';
    const tags = ['comma,colon: "quoted" # literal', '[brackets], value'];
    const packageSpec = '@scope/mcp-server@>=1.2.0 <2';

    await skillCreateMcpCommand({
      name,
      description,
      category: 'integration',
      package: packageSpec,
      tokenBudget: 2000,
      tags
    });

    const skillsDir = path.join(workingDirectory, 'skills', 'integration');
    const files = fs.readdirSync(skillsDir);
    expect(files).toHaveLength(1);

    const skill = parseSkill(path.join(skillsDir, files[0]!));
    expect(skill.metadata.name).toBe(name);
    expect(skill.metadata.tags).toEqual(['mcp', ...tags]);
    expect(skill.metadata.mcpServer).toBe(packageSpec);
    expect(skill.content).toContain(description);
    expect(skill.content).toContain(`npm install -g '${packageSpec}'`);
    expect(Object.keys(skill.metadata).sort()).toEqual([
      'category',
      'cliCommand',
      'dependencies',
      'id',
      'mcpServer',
      'name',
      'priority',
      'tags',
      'tokenBudget',
      'version'
    ]);
    expect(processExitSpy).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Skill created successfully'));
  });

  it('quotes supported package URLs in the generated Bash command', async () => {
    const packageUrl = "https://example.test/path/a';touch.tgz";

    await skillCreateMcpCommand({
      name: 'safe-server',
      description: 'A valid description',
      category: 'integration',
      package: packageUrl
    });

    const skill = parseSkill(path.join(workingDirectory, 'skills', 'integration', 'safe-server.md'));
    expect(skill.metadata.mcpServer).toBe(packageUrl);
    expect(skill.content).toContain("npm install -g 'https://example.test/path/a'\\'';touch.tgz'");
    expect(processExitSpy).not.toHaveBeenCalled();
  });

  it.each([
    'mcp-server;touch-pwned',
    'ftp://example.test/mcp-server.tgz',
    'https://user:password@example.test/mcp-server.tgz',
    'https://example.test/mcp-server.tgz?token=private',
    'https://example.test/mcp\n-server.tgz',
    'mcp-server:latest',
    'mcp-server@',
    'mcp-server@not a range?'
  ])('rejects unsupported package command %s before creating files', async packageSpec => {
    await skillCreateMcpCommand({
      name: 'safe-server',
      description: 'A valid description',
      category: 'integration',
      package: packageSpec
    });

    expect(processExitSpy).toHaveBeenCalledWith(1);
    expect(fs.existsSync(path.join(workingDirectory, 'skills'))).toBe(false);
  });

  it.each([
    { name: '   ', description: 'Description', tags: ['safe'] },
    { name: 'safe-server', description: 'Description', tags: [' has whitespace '] },
    { name: 'safe-server', description: 'Description', tokenBudget: 499 },
    { name: 'safe-server', description: '   ', tags: ['safe'] },
    { name: 'safe-server', description: 'Description', category: 'unsupported' }
  ])('rejects invalid metadata before creating files: %o', async invalidOptions => {
    const options = Object.assign({
      name: 'safe-server',
      description: 'Description',
      category: 'integration'
    }, invalidOptions);
    await skillCreateMcpCommand(options as Parameters<typeof skillCreateMcpCommand>[0]);

    expect(processExitSpy).toHaveBeenCalledWith(1);
    expect(fs.existsSync(path.join(workingDirectory, 'skills'))).toBe(false);
  });
});
