import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { initCommand } from '../init';
import { initializeOpenSpecProject } from '../../utils/init-integrations';

jest.mock('../../utils/init-integrations', () => ({
  initializeOpenSpecProject: jest.fn()
}));
jest.mock('chalk', () => ({
  default: {
    blue: (value: string) => value,
    green: (value: string) => value,
    red: (value: string) => value,
    gray: (value: string) => value,
    bold: {
      blue: (value: string) => value
    }
  },
  bold: {
    blue: (value: string) => value,
    green: (value: string) => value
  },
  blue: (value: string) => value,
  green: (value: string) => value,
  red: (value: string) => value,
  gray: (value: string) => value,
  yellow: (value: string) => value,
  cyan: (value: string) => value
}));

const mockInitializeOpenSpecProject = initializeOpenSpecProject as jest.MockedFunction<typeof initializeOpenSpecProject>;

describe('augx init openspec filesystem states', () => {
  let projectRoot: string;
  let originalCwd: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    originalCwd = process.cwd();
    projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-init-openspec-'));
    process.chdir(projectRoot);
    process.exitCode = 0;
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    mockInitializeOpenSpecProject.mockReset();
    mockInitializeOpenSpecProject.mockImplementation(async targetRoot => {
      createCompleteOpenSpec(targetRoot);
    });
  });

  afterEach(() => {
    try {
      process.chdir(originalCwd);
      fs.rmSync(projectRoot, { recursive: true, force: true });
    } finally {
      consoleLogSpy.mockRestore();
      consoleErrorSpy.mockRestore();
      process.exitCode = 0;
    }
  });

  it('initializes an absent path and recognizes the completed setup on repeat', async () => {
    await initCommand({}, ['openspec']);

    expect(mockInitializeOpenSpecProject).toHaveBeenCalledTimes(1);
    expect(fs.statSync(path.join(projectRoot, 'openspec', 'config.yaml')).isFile()).toBe(true);
    expect(fs.statSync(path.join(projectRoot, 'openspec', 'specs')).isDirectory()).toBe(true);
    expect(fs.statSync(path.join(projectRoot, 'openspec', 'changes')).isDirectory()).toBe(true);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec initialization complete'));

    await initCommand({}, ['openspec']);

    expect(mockInitializeOpenSpecProject).toHaveBeenCalledTimes(1);
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec is already present'));
    expect(process.exitCode).toBe(0);
  });

  it('reports an empty directory as incomplete without changing it', async () => {
    fs.mkdirSync(path.join(projectRoot, 'openspec'));

    await initCommand({}, ['openspec']);

    expectIncompleteErrorContaining('config.yaml', 'specs/', 'changes/');
    expect(fs.readdirSync(path.join(projectRoot, 'openspec'))).toEqual([]);
  });

  it('reports missing markers in a partial setup and preserves existing files', async () => {
    const openSpecRoot = path.join(projectRoot, 'openspec');
    fs.mkdirSync(path.join(openSpecRoot, 'specs'), { recursive: true });
    fs.writeFileSync(path.join(openSpecRoot, 'config.yaml'), 'schema: spec-driven\n');
    fs.writeFileSync(path.join(openSpecRoot, 'notes.md'), 'user-owned content\n');

    await initCommand({}, ['openspec']);

    expectIncompleteErrorContaining('changes/');
    expect(fs.readFileSync(path.join(openSpecRoot, 'config.yaml'), 'utf8')).toBe('schema: spec-driven\n');
    expect(fs.readFileSync(path.join(openSpecRoot, 'notes.md'), 'utf8')).toBe('user-owned content\n');
    expect(fs.statSync(path.join(openSpecRoot, 'specs')).isDirectory()).toBe(true);
    expect(fs.existsSync(path.join(openSpecRoot, 'changes'))).toBe(false);
  });

  it('rejects a marker file that does not declare an OpenSpec schema', async () => {
    const openSpecRoot = path.join(projectRoot, 'openspec');
    fs.mkdirSync(path.join(openSpecRoot, 'specs'), { recursive: true });
    fs.mkdirSync(path.join(openSpecRoot, 'changes'), { recursive: true });
    fs.writeFileSync(path.join(openSpecRoot, 'config.yaml'), '# unfinished config\n');

    await initCommand({}, ['openspec']);

    expectIncompleteErrorContaining('openspec/config.yaml must declare a schema');
    expect(fs.readFileSync(path.join(openSpecRoot, 'config.yaml'), 'utf8')).toBe('# unfinished config\n');
  });

  it('recognizes a complete setup and leaves it unchanged', async () => {
    createCompleteOpenSpec(projectRoot);

    await initCommand({}, ['openspec']);

    expect(mockInitializeOpenSpecProject).not.toHaveBeenCalled();
    expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec is already present'));
    expect(fs.readFileSync(path.join(projectRoot, 'openspec', 'config.yaml'), 'utf8')).toBe('schema: spec-driven\n');
    expect(process.exitCode).toBe(0);
  });

  it('reports a regular file named openspec as a conflict and preserves it', async () => {
    const conflictPath = path.join(projectRoot, 'openspec');
    fs.writeFileSync(conflictPath, 'user-owned file\n');

    await initCommand({}, ['openspec']);

    expect(mockInitializeOpenSpecProject).not.toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('openspec path exists but is not a directory'));
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('Preserve or rename it'));
    expect(fs.readFileSync(conflictPath, 'utf8')).toBe('user-owned file\n');
    expect(process.exitCode).toBe(1);
  });

  function expectIncompleteErrorContaining(...markers: string[]): void {
    expect(mockInitializeOpenSpecProject).not.toHaveBeenCalled();
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('OpenSpec setup at openspec/ is incomplete'));
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('Back up or rename openspec/'));
    for (const marker of markers) {
      expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining(marker));
    }
    expect(process.exitCode).toBe(1);
  }
});

function createCompleteOpenSpec(projectRoot: string): void {
  const openSpecRoot = path.join(projectRoot, 'openspec');
  fs.mkdirSync(path.join(openSpecRoot, 'specs'), { recursive: true });
  fs.mkdirSync(path.join(openSpecRoot, 'changes'), { recursive: true });
  fs.writeFileSync(path.join(openSpecRoot, 'config.yaml'), 'schema: spec-driven\n');
}
