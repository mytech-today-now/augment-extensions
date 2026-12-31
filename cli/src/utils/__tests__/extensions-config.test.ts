import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { writeExtensionsConfigContentsAtomically } from '../extensions-config';

jest.mock('fs', () => {
  const actual = jest.requireActual<typeof import('fs')>('fs');
  return {
    ...actual,
    renameSync: jest.fn((source: fs.PathLike, destination: fs.PathLike) => actual.renameSync(source, destination)),
  };
});

describe('atomic extensions config writes', () => {
  let projectRoot: string;
  let configPath: string;
  const originalRename = jest.requireActual<typeof import('fs')>('fs').renameSync;
  const renameMock = fs.renameSync as jest.MockedFunction<typeof fs.renameSync>;

  beforeEach(() => {
    renameMock.mockReset();
    renameMock.mockImplementation((...args) => originalRename(...args));
    projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-extensions-config-'));
    const augmentDirectory = path.join(projectRoot, '.augment');
    fs.mkdirSync(augmentDirectory);
    configPath = path.join(augmentDirectory, 'extensions.json');
    fs.writeFileSync(configPath, '{"modules":[]}\n', 'utf8');
  });

  afterEach(() => {
    renameMock.mockReset();
    fs.rmSync(projectRoot, { recursive: true, force: true });
  });

  it('retries transient Windows rename errors and commits the complete config', () => {
    let attempts = 0;
    renameMock.mockImplementation(((source, destination) => {
      attempts += 1;
      if (attempts <= 2) {
        throw Object.assign(new Error('sharing violation'), { code: 'EPERM' });
      }
      return originalRename(source, destination);
    }) as typeof fs.renameSync);

    if (process.platform === 'win32') {
      writeExtensionsConfigContentsAtomically(configPath, '{"modules":[{"name":"coding-standards/typescript","version":"1.0.0"}]}');
      expect(attempts).toBe(3);
      expect(fs.readFileSync(configPath, 'utf8')).toContain('coding-standards/typescript');
    } else {
      expect(() => writeExtensionsConfigContentsAtomically(configPath, '{"modules":[]}')).toThrow('sharing violation');
      expect(attempts).toBe(1);
      expect(fs.readFileSync(configPath, 'utf8')).toBe('{"modules":[]}\n');
    }
    expect(fs.readdirSync(path.dirname(configPath))).toEqual(['extensions.json']);
  });

  it('preserves the previous config and removes temporary files after persistent rename failure', () => {
    const originalContents = fs.readFileSync(configPath, 'utf8');
    let attempts = 0;
    renameMock.mockImplementation(() => {
      attempts += 1;
      throw Object.assign(new Error('persistent rename failure'), { code: 'EPERM' });
    });

    expect(() => writeExtensionsConfigContentsAtomically(configPath, '{"modules":[]}')).toThrow('persistent rename failure');
    expect(attempts).toBe(process.platform === 'win32' ? 6 : 1);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(originalContents);
    expect(fs.readdirSync(path.dirname(configPath))).toEqual(['extensions.json']);
  });
});
