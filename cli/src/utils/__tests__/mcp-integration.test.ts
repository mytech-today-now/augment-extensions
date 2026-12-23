import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync, spawn, spawnSync, type ChildProcess } from 'child_process';
import { EventEmitter } from 'events';
import { spawnCommand, terminateProcessTree } from '../process';
import { vi } from 'vitest';
import {
  addMCPServer,
  discoverMCPTools,
  executeMCPCommand,
  generateMCPSkillWrapper,
  loadMCPConfigs,
  removeMCPServer,
  resolveMCPWrapperTarget,
  MCP_CONFIG_READ_FAILURE_MESSAGE,
  MCPConfigWriteError,
  MCP_HTTP_ENDPOINT_INVALID_MESSAGE,
  MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE,
  UNSUPPORTED_MCP_TRANSPORT_MESSAGE,
} from '../mcp-integration';
import {
  discoverSkills,
  parseSkillCliCommand,
  parseSkillContent,
  validateSkillMetadata,
} from '../skill-system';

const originalFs = vi.hoisted(() => ({
  readFileSync: null as ((...args: any[]) => any) | null,
  writeFileSync: null as ((...args: any[]) => any) | null,
  renameSync: null as ((...args: any[]) => any) | null,
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  originalFs.readFileSync = actual.readFileSync as any;
  originalFs.writeFileSync = actual.writeFileSync as any;
  originalFs.renameSync = actual.renameSync as any;
  return {
    ...actual,
    readFileSync: vi.fn((...args: any[]) => originalFs.readFileSync!(...args)),
    writeFileSync: vi.fn((...args: any[]) => originalFs.writeFileSync!(...args)),
    renameSync: vi.fn((...args: any[]) => originalFs.renameSync!(...args)),
  };
});

vi.mock('../process', async importOriginal => {
  const actual = await importOriginal<typeof import('../process')>();
  return {
    ...actual,
    spawnCommand: vi.fn(),
    spawnCommandSync: vi.fn(),
  };
});

const mockSpawn = vi.mocked(spawnCommand);

type MockChildProcess = EventEmitter & {
  stdout: EventEmitter;
  stderr: EventEmitter;
  stdin: {
    write: ReturnType<typeof vi.fn>;
    end: ReturnType<typeof vi.fn>;
  };
  kill: ReturnType<typeof vi.fn>;
};

const activeMutationWorkers: ChildProcess[] = [];

function waitForMutationWorkerExit(child: ChildProcess): Promise<{ code: number | null; stderr: string }> {
  return new Promise(resolve => {
    let stderr = '';
    child.stderr?.setEncoding('utf-8');
    child.stderr?.on('data', chunk => { stderr += String(chunk); });
    if (child.exitCode !== null || child.signalCode !== null) {
      resolve({ code: child.exitCode, stderr });
      return;
    }
    child.once('exit', code => resolve({ code, stderr }));
  });
}

async function waitForFixtureFile(
  filePath: string,
  timeoutMs = 15_000,
  worker?: ChildProcess
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (fs.existsSync(filePath)) return;
    if (worker && (worker.exitCode !== null || worker.signalCode !== null)) {
      const result = await waitForMutationWorkerExit(worker);
      const observedSignals = fs.existsSync(path.dirname(filePath))
        ? fs.readdirSync(path.dirname(filePath)).map(name => {
          const signalPath = path.join(path.dirname(filePath), name);
          return `${name}=${fs.readFileSync(signalPath, 'utf-8')}`;
        }).join('; ')
        : 'signal directory missing';
      throw new Error(`MCP mutation worker exited before signaling (${result.code}): ${result.stderr} Signals: ${observedSignals}`);
    }
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Timed out waiting for MCP test signal: ${path.basename(filePath)}`);
}

async function waitForAnyFixtureFile(filePaths: string[], timeoutMs = 15_000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const found = filePaths.find(filePath => fs.existsSync(filePath));
    if (found) return found;
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Timed out waiting for MCP test signals: ${filePaths.map(filePath => path.basename(filePath)).join(', ')}`);
}

function isProcessRunning(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function waitForHeartbeatToStop(filePath: string, stableMs = 250, timeoutMs = 3000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  let lastHeartbeat = fs.readFileSync(filePath, 'utf-8');
  let stableSince = Date.now();

  while (Date.now() < deadline) {
    await new Promise(resolve => setTimeout(resolve, 25));
    const currentHeartbeat = fs.readFileSync(filePath, 'utf-8');
    if (currentHeartbeat !== lastHeartbeat) {
      lastHeartbeat = currentHeartbeat;
      stableSince = Date.now();
    } else if (Date.now() - stableSince >= stableMs) {
      return;
    }
  }

  throw new Error('MCP process-tree heartbeat continued after cancellation.');
}

const mcpMutationWorker = String.raw`
  const fs = require('fs');
  const path = require('node:path');
  const [configFile, fixtureRoot, repoRoot, role, operation, serverName] = process.argv.slice(1);
  const signals = path.join(fixtureRoot, 'signals');
  const releaseFile = path.join(signals, 'release-holder');
  const originalOpenSync = fs.openSync;
  const originalWriteFileSync = fs.writeFileSync;
  const originalRenameSync = fs.renameSync;
  originalWriteFileSync.call(fs, path.join(signals, role + '-started'), JSON.stringify({ configFile, fixtureRoot, repoRoot, role, operation, serverName }));

  fs.openSync = function (filePath, ...args) {
    try {
      return originalOpenSync.call(fs, filePath, ...args);
    } catch (error) {
      if (error.code === 'EEXIST') {
        originalWriteFileSync.call(fs, path.join(signals, role + '-open-eexist'), String(filePath));
      }
      if (String(filePath) === configFile + '.lock' && error.code === 'EEXIST') {
        originalWriteFileSync.call(fs, path.join(signals, role + '-lock-contended'), 'yes');
      }
      throw error;
    }
  };

  fs.renameSync = function (temporaryFile, destinationFile, ...args) {
    if (String(destinationFile) === configFile) {
      originalWriteFileSync.call(fs, path.join(signals, role + '-at-rename'), 'yes');
      if (role === 'holder') {
        const wait = new Int32Array(new SharedArrayBuffer(4));
        while (!fs.existsSync(releaseFile)) Atomics.wait(wait, 0, 0, 10);
      }
    }
    return originalRenameSync.call(fs, temporaryFile, destinationFile, ...args);
  };

  const integration = require(path.join(repoRoot, 'cli', 'src', 'utils', 'mcp-integration.ts'));
  if (operation === 'add') {
    integration.addMCPServer({ name: serverName, command: 'node', transport: 'stdio' }, fixtureRoot);
  } else {
    integration.removeMCPServer(serverName, fixtureRoot);
  }
  originalWriteFileSync.call(fs, path.join(signals, role + '-done'), 'yes');
`;

function createTempRoot(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-'));
}

function writeServersConfig(repoRoot: string, servers: unknown[]): void {
  writeMCPConfigDocument(repoRoot, { servers });
}

function writeMCPConfigDocument(repoRoot: string, document: unknown): string {
  const configDir = path.join(repoRoot, '.augment', 'mcp');
  fs.mkdirSync(configDir, { recursive: true });
  const configFile = path.join(configDir, 'servers.json');
  fs.writeFileSync(configFile, JSON.stringify(document, null, 2), 'utf-8');
  return configFile;
}

function createMockChildProcess(): MockChildProcess {
  const child = new EventEmitter() as MockChildProcess;
  child.stdout = new EventEmitter();
  child.stderr = new EventEmitter();
  child.stdin = {
    write: vi.fn(),
    end: vi.fn(),
  };
  child.kill = vi.fn(() => true);
  return child;
}

function restoreFsMocks(): void {
  const readMock = vi.mocked(fs.readFileSync);
  readMock.mockReset();
  readMock.mockImplementation((...args: any[]) => originalFs.readFileSync!(...args));

  const writeMock = vi.mocked(fs.writeFileSync);
  writeMock.mockReset();
  writeMock.mockImplementation((...args: any[]) => originalFs.writeFileSync!(...args));

  const renameMock = vi.mocked(fs.renameSync);
  renameMock.mockReset();
  renameMock.mockImplementation((...args: any[]) => originalFs.renameSync!(...args));
}

describe('MCP integration transport handling', () => {
  const tempRoots: string[] = [];
  let warningSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    mockSpawn.mockReset();
    warningSpy = vi.spyOn(process, 'emitWarning').mockImplementation(() => {});
  });

  afterEach(async () => {
    const workers = activeMutationWorkers.splice(0);
    const stillRunning = workers.filter(child => child.exitCode === null && child.signalCode === null);
    stillRunning.forEach(child => child.kill());
    await Promise.all(stillRunning.map(waitForMutationWorkerExit));

    while (tempRoots.length > 0) {
      fs.rmSync(tempRoots.pop() as string, { recursive: true, force: true });
    }

    restoreFsMocks();
    warningSpy.mockRestore();
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  function newTempRoot(): string {
    const repoRoot = createTempRoot();
    tempRoots.push(repoRoot);
    return repoRoot;
  }

  async function runContendedMCPMutations(
    repoRoot: string,
    configFile: string,
    first: { operation: 'add' | 'remove'; name: string },
    second: { operation: 'add' | 'remove'; name: string }
  ): Promise<{ firstExit: { code: number | null; stderr: string }; secondExit: { code: number | null; stderr: string } }> {
    const signals = path.join(repoRoot, 'signals');
    fs.mkdirSync(signals);
    const tsNodeRegister = require.resolve('ts-node/register/transpile-only');
    const startWorker = (
      role: string,
      mutation: { operation: 'add' | 'remove'; name: string }
    ): ChildProcess => {
      const child = spawn(process.execPath, [
        '-r', tsNodeRegister,
        '-e', mcpMutationWorker,
        configFile,
        repoRoot,
        process.cwd(),
        role,
        mutation.operation,
        mutation.name,
      ], { cwd: process.cwd(), stdio: ['ignore', 'ignore', 'pipe'] });
      activeMutationWorkers.push(child);
      return child;
    };

    const firstWorker = startWorker('holder', first);
    let secondWorker: ChildProcess | undefined;
    try {
      await waitForFixtureFile(path.join(signals, 'holder-at-rename'), 15_000, firstWorker);
      secondWorker = startWorker('contender', second);
      const contenderSignal = await waitForAnyFixtureFile([
        path.join(signals, 'contender-lock-contended'),
        path.join(signals, 'contender-open-eexist'),
        path.join(signals, 'contender-at-rename'),
      ]);
      if (path.basename(contenderSignal) === 'contender-at-rename') {
        await waitForFixtureFile(path.join(signals, 'contender-done'));
      } else if (path.basename(contenderSignal) === 'contender-open-eexist') {
        expect(fs.readFileSync(contenderSignal, 'utf-8')).toBe(`${configFile}.lock`);
      } else {
        expect(fs.existsSync(path.join(signals, 'contender-at-rename'))).toBe(false);
      }
    } finally {
      fs.writeFileSync(path.join(signals, 'release-holder'), 'yes');
    }

    const [firstExit, secondExit] = await Promise.all([
      waitForMutationWorkerExit(firstWorker),
      secondWorker ? waitForMutationWorkerExit(secondWorker) : Promise.resolve({ code: null, stderr: '' }),
    ]);
    return { firstExit, secondExit };
  }

  it('saves stdio server configs unchanged', () => {
    const repoRoot = newTempRoot();

    addMCPServer(
      {
        name: 'beads',
        command: 'python',
        args: ['-m', 'beads_mcp'],
        transport: 'stdio',
        inheritEnv: ['HOME', 'AWS_PROFILE'],
        env: {
          BEADS_DIR: '${workspaceFolder}/.beads',
        },
      },
      repoRoot
    );

    const configs = loadMCPConfigs(repoRoot);
    expect(configs).toHaveLength(1);
    expect(configs[0]).toMatchObject({
      name: 'beads',
      command: 'python',
      transport: 'stdio',
      args: ['-m', 'beads_mcp'],
      inheritEnv: ['HOME', 'AWS_PROFILE'],
    });
  });

  it('stores environment references in a trackable file without secret bytes and restricts file permissions', () => {
    const repoRoot = newTempRoot();
    const token = 'private-mcp-token-that-must-not-be-persisted';
    const reference = '${AUGX_TEST_MCP_TOKEN}';
    vi.stubEnv('AUGX_TEST_MCP_TOKEN', token);

    addMCPServer({
      name: 'private-server',
      command: 'node',
      transport: 'stdio',
      env: { API_TOKEN: reference },
    }, repoRoot);

    const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
    const firstBytes = fs.readFileSync(configFile, 'utf-8');
    expect(firstBytes).toContain(reference);
    expect(firstBytes).not.toContain(token);
    if (process.platform !== 'win32') {
      expect(fs.statSync(configFile).mode & 0o777).toBe(0o600);
      fs.chmodSync(configFile, 0o644);
      addMCPServer({
        name: 'second-server',
        command: 'node',
        transport: 'stdio',
      }, repoRoot);
      expect(fs.statSync(configFile).mode & 0o777).toBe(0o600);
    }

    const repositoryGitignore = path.resolve(__dirname, '../../../../.gitignore');
    fs.copyFileSync(repositoryGitignore, path.join(repoRoot, '.gitignore'));
    execFileSync('git', ['init', '--quiet'], { cwd: repoRoot, stdio: 'ignore' });
    const ignoreCheck = spawnSync(
      'git',
      ['check-ignore', '--quiet', '--no-index', '--', '.augment/mcp/servers.json'],
      { cwd: repoRoot, encoding: 'utf-8' }
    );
    expect(ignoreCheck.error).toBeUndefined();
    expect(ignoreCheck.status).toBe(1);
  });

  it('saves HTTP server configs without a process command', () => {
    const repoRoot = newTempRoot();

    addMCPServer({
      name: 'remote-beads',
      transport: 'http',
      url: 'https://example.invalid/mcp',
    }, repoRoot);
    addMCPServer({
      name: 'local-server',
      transport: 'http',
      url: 'http://127.0.0.1:3000/mcp',
    }, repoRoot);

    expect(loadMCPConfigs(repoRoot)).toEqual([
      {
        name: 'remote-beads',
        transport: 'http',
        url: 'https://example.invalid/mcp',
      },
      {
        name: 'local-server',
        transport: 'http',
        url: 'http://127.0.0.1:3000/mcp',
      },
    ]);
    expect(mockSpawn).not.toHaveBeenCalled();
  });

  it('rejects an invalid HTTP endpoint before changing existing config bytes', () => {
    const repoRoot = newTempRoot();
    const configFile = writeMCPConfigDocument(repoRoot, {
      customSettings: { keep: true },
      servers: [{ name: 'existing', command: 'node', transport: 'stdio' }],
    });
    const originalBytes = fs.readFileSync(configFile, 'utf-8');

    expect(() => addMCPServer({
      name: 'remote-beads',
      transport: 'http',
      url: 'file:///tmp/mcp',
    } as any, repoRoot)).toThrow(MCP_HTTP_ENDPOINT_INVALID_MESSAGE);

    expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
  });

  it('rejects a previously saved remote cleartext endpoint while loading configuration', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [{
      name: 'remote',
      transport: 'http',
      url: 'http://mcp.example.invalid/mcp',
    }]);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow(MCP_CONFIG_READ_FAILURE_MESSAGE);
    expect(mockSpawn).not.toHaveBeenCalled();
  });

  it.each([
    ['non-array allowlist', 'HOME'],
    ['invalid variable name', ['BAD-NAME']],
  ])('rejects a saved %s before launching a stdio server', async (_label, inheritEnv) => {
    const repoRoot = newTempRoot();
    writeMCPConfigDocument(repoRoot, {
      servers: [{
        name: 'invalid-allowlist',
        command: 'node',
        transport: 'stdio',
        inheritEnv,
      }],
    });

    await expect(discoverMCPTools('invalid-allowlist', repoRoot)).rejects.toThrow(MCP_CONFIG_READ_FAILURE_MESSAGE);
    expect(mockSpawn).not.toHaveBeenCalled();
  });

  it.each([
    ['missing URL', { name: 'remote-beads', transport: 'http' }],
    ['credentials in URL', { name: 'remote-beads', transport: 'http', url: 'https://user:pass@example.invalid/mcp' }],
    ['non-loopback cleartext HTTP endpoint', { name: 'remote-beads', transport: 'http', url: 'http://mcp.example.invalid/mcp' }],
    ['credential query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?access_token=private-value' }],
    ['API key query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?X-Api-Key=private-value' }],
    ['signed URL query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?X-Goog-Signature=private-value' }],
    ['URL fragment', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp#fragment' }],
    ['process options on HTTP', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp', command: 'node' }],
    ['inherited environment on HTTP', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp', inheritEnv: ['HOME'] }],
    ['unsupported transport', { name: 'remote-beads', transport: 'websocket', url: 'https://example.invalid/mcp' }],
  ])('rejects %s before changing existing config bytes', (_label, invalidConfig) => {
    const repoRoot = newTempRoot();
    const configFile = writeMCPConfigDocument(repoRoot, {
      customSettings: { keep: true },
      servers: [{ name: 'existing', command: 'node', transport: 'stdio' }],
    });
    const originalBytes = fs.readFileSync(configFile, 'utf-8');

    expect(() => addMCPServer(invalidConfig as any, repoRoot)).toThrow();
    expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
  });

  describe('MCP configuration integrity', () => {
    const secretValue = 'must-not-appear-in-diagnostics';

    function seedTwoServerDocument(repoRoot: string): string {
      return writeMCPConfigDocument(repoRoot, {
        version: '1.0',
        customSettings: { preserve: true },
        servers: [
          {
            name: 'first',
            command: 'node',
            transport: 'stdio',
            env: { API_TOKEN: secretValue },
          },
          {
            name: 'second',
            command: 'python',
            transport: 'stdio',
            env: { API_TOKEN: secretValue },
          },
        ],
      });
    }

    function expectPathWriteRejected(run: () => void, configFile: string): void {
      let thrown: unknown;
      try {
        run();
      } catch (error) {
        thrown = error;
      }
      expect(thrown).toBeInstanceOf(MCPConfigWriteError);
      expect((thrown as Error).message).toContain(configFile);
      expect((thrown as Error).message).toContain('selected project');
      expect((thrown as Error).message).not.toContain('Error:');
    }

    it.each(['add', 'remove'] as const)(
      'rejects truncated JSON during %s without writing or exposing configuration values',
      (operation) => {
        const repoRoot = newTempRoot();
        const configFile = seedTwoServerDocument(repoRoot);
        const originalBytes = fs.readFileSync(configFile, 'utf-8');
        const readMock = vi.mocked(fs.readFileSync);
        readMock.mockClear();
        readMock.mockImplementation(((filePath: unknown, ...args: unknown[]) => {
          if (String(filePath) === configFile) {
            return '{"servers":[';
          }
          return originalFs.readFileSync!(filePath, ...args);
        }) as any);
        const writeMock = vi.mocked(fs.writeFileSync);
        writeMock.mockClear();

        let thrown: unknown;
        try {
          if (operation === 'add') {
            addMCPServer({ name: 'third', command: 'node', transport: 'stdio' }, repoRoot);
          } else {
            removeMCPServer('first', repoRoot);
          }
        } catch (error) {
          thrown = error;
        }

        expect(thrown).toBeInstanceOf(Error);
        expect((thrown as Error).message).toContain(MCP_CONFIG_READ_FAILURE_MESSAGE);
        expect((thrown as Error).message).toContain(configFile);
        expect((thrown as Error).message).not.toContain(secretValue);
        expect(writeMock).not.toHaveBeenCalled();
        restoreFsMocks();
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      }
    );

    it.each(['add', 'remove'] as const)(
      'rejects EACCES during %s without writing or exposing configuration values',
      (operation) => {
        const repoRoot = newTempRoot();
        const configFile = seedTwoServerDocument(repoRoot);
        const originalBytes = fs.readFileSync(configFile, 'utf-8');
        const permissionError = Object.assign(new Error(secretValue), { code: 'EACCES' });
        const readMock = vi.mocked(fs.readFileSync);
        readMock.mockClear();
        readMock.mockImplementation(((filePath: unknown, ...args: unknown[]) => {
          if (String(filePath) === configFile) {
            throw permissionError;
          }
          return originalFs.readFileSync!(filePath, ...args);
        }) as any);
        const writeMock = vi.mocked(fs.writeFileSync);
        writeMock.mockClear();

        let thrown: unknown;
        try {
          if (operation === 'add') {
            addMCPServer({ name: 'third', command: 'node', transport: 'stdio' }, repoRoot);
          } else {
            removeMCPServer('first', repoRoot);
          }
        } catch (error) {
          thrown = error;
        }

        expect(thrown).toBeInstanceOf(Error);
        expect((thrown as Error).message).toContain(MCP_CONFIG_READ_FAILURE_MESSAGE);
        expect((thrown as Error).message).toContain(configFile);
        expect((thrown as Error).message).not.toContain(secretValue);
        expect(writeMock).not.toHaveBeenCalled();
        restoreFsMocks();
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      }
    );

    it('preserves unknown top-level fields and server order when replacing and repeating an add', () => {
      const repoRoot = newTempRoot();
      const configFile = writeMCPConfigDocument(repoRoot, {
        version: '1.0',
        customSettings: { preserve: true },
        servers: [
          { name: 'first', command: 'node', transport: 'stdio', extra: 'keep' },
          { name: 'replace-me', command: 'old', transport: 'stdio' },
          { name: 'last', command: 'python', transport: 'stdio' },
        ],
      });
      const replacement = {
        name: 'replace-me',
        command: 'new',
        args: ['server.js'],
        transport: 'stdio' as const,
      };

      addMCPServer(replacement, repoRoot);
      const firstResult = fs.readFileSync(configFile, 'utf-8');
      addMCPServer(replacement, repoRoot);
      const secondResult = fs.readFileSync(configFile, 'utf-8');
      const saved = JSON.parse(secondResult);

      expect(saved.version).toBe('1.0');
      expect(saved.customSettings).toEqual({ preserve: true });
      expect(saved.servers.map((server: { name: string }) => server.name)).toEqual([
        'first',
        'replace-me',
        'last',
      ]);
      expect(saved.servers[0].extra).toBe('keep');
      expect(saved.servers[1]).toMatchObject(replacement);
      expect(secondResult).toBe(firstResult);
    });

    it('adds to a valid empty servers array and retains top-level settings', () => {
      const repoRoot = newTempRoot();
      const configFile = writeMCPConfigDocument(repoRoot, {
        version: '1.0',
        settings: { enableCache: true },
        servers: [],
      });
      const renameMock = vi.mocked(fs.renameSync);
      renameMock.mockClear();

      addMCPServer({ name: 'first', command: 'node', transport: 'stdio' }, repoRoot);
      const saved = JSON.parse(fs.readFileSync(configFile, 'utf-8'));
      const [temporaryFile, destinationFile] = renameMock.mock.calls[0] as unknown as [string, string];

      expect(saved.version).toBe('1.0');
      expect(saved.settings).toEqual({ enableCache: true });
      expect(saved.servers).toEqual([{ name: 'first', command: 'node', transport: 'stdio' }]);
      expect(path.dirname(temporaryFile)).toBe(path.dirname(configFile));
      expect(destinationFile).toBe(configFile);
    });

    it.each(['.augment', path.join('.augment', 'mcp')])(
      'rejects an escaping MCP parent link at %s before creating external files',
      (relativeLinkPath) => {
        const repoRoot = newTempRoot();
        const externalRoot = createTempRoot();
        tempRoots.push(externalRoot);
        const linkPath = path.join(repoRoot, relativeLinkPath);
        fs.mkdirSync(path.dirname(linkPath), { recursive: true });
        fs.symlinkSync(externalRoot, linkPath, process.platform === 'win32' ? 'junction' : 'dir');
        const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');

        expectPathWriteRejected(() => addMCPServer(
          { name: 'outside', command: 'node', transport: 'stdio' },
          repoRoot
        ), configFile);

        expect(fs.readdirSync(externalRoot)).toEqual([]);
        expect(fs.existsSync(configFile)).toBe(false);
      }
    );

    it('rejects remove through an escaping .augment/mcp link before creating external files', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const augmentDir = path.join(repoRoot, '.augment');
      fs.mkdirSync(augmentDir);
      const linkedMcpDir = path.join(augmentDir, 'mcp');
      fs.symlinkSync(externalRoot, linkedMcpDir, process.platform === 'win32' ? 'junction' : 'dir');
      const configFile = path.join(linkedMcpDir, 'servers.json');

      expectPathWriteRejected(() => removeMCPServer('outside', repoRoot), configFile);

      expect(fs.readdirSync(externalRoot)).toEqual([]);
      expect(fs.existsSync(configFile)).toBe(false);
    });

    it.skipIf(process.platform === 'win32')('rejects a destination symlink without reading or changing its external target', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      const externalConfig = path.join(externalRoot, 'servers.json');
      const externalBytes = '{"servers":[],"outside":"preserve"}';
      fs.writeFileSync(externalConfig, externalBytes, 'utf-8');
      fs.symlinkSync(externalConfig, configFile, 'file');

      expectPathWriteRejected(() => addMCPServer(
        { name: 'outside', command: 'node', transport: 'stdio' },
        repoRoot
      ), configFile);

      expect(fs.readFileSync(externalConfig, 'utf-8')).toBe(externalBytes);
      expect(fs.lstatSync(configFile).isSymbolicLink()).toBe(true);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
      expect(fs.readdirSync(externalRoot)).toEqual(['servers.json']);
    });

    it.skipIf(process.platform === 'win32')('rejects a dangling destination symlink without creating its target', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      const missingTarget = path.join(externalRoot, 'missing-servers.json');
      fs.symlinkSync(missingTarget, configFile, 'file');

      expectPathWriteRejected(() => addMCPServer(
        { name: 'outside', command: 'node', transport: 'stdio' },
        repoRoot
      ), configFile);

      expect(fs.existsSync(missingTarget)).toBe(false);
      expect(fs.lstatSync(configFile).isSymbolicLink()).toBe(true);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
      expect(fs.readdirSync(externalRoot)).toEqual([]);
    });

    it.skipIf(process.platform !== 'win32')('rejects an escaping Windows junction before creating external files', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const augmentDir = path.join(repoRoot, '.augment');
      fs.symlinkSync(externalRoot, augmentDir, 'junction');
      const configFile = path.join(augmentDir, 'mcp', 'servers.json');

      expectPathWriteRejected(() => addMCPServer(
        { name: 'outside', command: 'node', transport: 'stdio' },
        repoRoot
      ), configFile);

      expect(fs.readdirSync(externalRoot)).toEqual([]);
      expect(fs.existsSync(configFile)).toBe(false);
    });

    it.skipIf(process.platform !== 'win32')('rejects a destination junction without creating external files', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      fs.symlinkSync(externalRoot, configFile, 'junction');

      expectPathWriteRejected(() => addMCPServer(
        { name: 'outside', command: 'node', transport: 'stdio' },
        repoRoot
      ), configFile);

      expect(fs.readdirSync(externalRoot)).toEqual([]);
      expect(fs.lstatSync(configFile).isSymbolicLink()).toBe(true);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
    });

    it.skipIf(process.platform !== 'win32')('rejects a dangling destination junction without recreating its target', () => {
      const repoRoot = newTempRoot();
      const externalRoot = createTempRoot();
      tempRoots.push(externalRoot);
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      fs.symlinkSync(externalRoot, configFile, 'junction');
      fs.rmdirSync(externalRoot);

      expectPathWriteRejected(() => addMCPServer(
        { name: 'outside', command: 'node', transport: 'stdio' },
        repoRoot
      ), configFile);

      expect(fs.existsSync(externalRoot)).toBe(false);
      expect(fs.lstatSync(configFile).isSymbolicLink()).toBe(true);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
    });

    it('preserves remaining servers and top-level fields when removing a server', () => {
      const repoRoot = newTempRoot();
      const configFile = writeMCPConfigDocument(repoRoot, {
        version: '1.0',
        customSettings: { preserve: true },
        servers: [
          { name: 'first', command: 'node', transport: 'stdio' },
          { name: 'remove-me', command: 'node', transport: 'stdio' },
          { name: 'last', command: 'python', transport: 'stdio' },
        ],
      });

      expect(removeMCPServer('remove-me', repoRoot)).toBe(true);
      const saved = JSON.parse(fs.readFileSync(configFile, 'utf-8'));

      expect(saved.version).toBe('1.0');
      expect(saved.customSettings).toEqual({ preserve: true });
      expect(saved.servers.map((server: { name: string }) => server.name)).toEqual(['first', 'last']);
    });

    it('fails closed with safe path guidance when the configuration lock times out', () => {
      const repoRoot = newTempRoot();
      const configFile = seedTwoServerDocument(repoRoot);
      const lockPath = `${configFile}.lock`;
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      if (process.platform !== 'win32') fs.chmodSync(configFile, 0o640);
      const originalMode = fs.statSync(configFile).mode & 0o777;
      const lockOwner = JSON.stringify({ pid: process.pid, token: 'fixture-lock-token' });
      fs.writeFileSync(lockPath, lockOwner, { mode: 0o600 });
      let fakeTime = 0;
      const nowSpy = vi.spyOn(Date, 'now').mockImplementation(() => {
        fakeTime += 20_000;
        return fakeTime;
      });

      let thrown: unknown;
      try {
        addMCPServer({ name: 'new', command: 'node', transport: 'stdio' }, repoRoot);
      } catch (error) {
        thrown = error;
      } finally {
        nowSpy.mockRestore();
      }

      expect(thrown).toBeInstanceOf(Error);
      expect((thrown as Error).message).toContain(configFile);
      expect((thrown as Error).message).toContain(lockPath);
      expect((thrown as Error).message).toContain('remove it only if stale, then retry');
      expect((thrown as Error).message).not.toContain(secretValue);
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      expect(fs.statSync(configFile).mode & 0o777).toBe(originalMode);
      expect(fs.readFileSync(lockPath, 'utf-8')).toBe(lockOwner);
    });

    it('serializes concurrent adds and preserves unknown fields and environment references', async () => {
      const repoRoot = newTempRoot();
      const configFile = writeMCPConfigDocument(repoRoot, {
        version: '1.0',
        customSettings: { keep: true },
        servers: [
          { name: 'existing', command: 'node', transport: 'stdio', env: { API_TOKEN: '${API_TOKEN}' } },
        ],
      });

      const exits = await runContendedMCPMutations(
        repoRoot,
        configFile,
        { operation: 'add', name: 'first-add' },
        { operation: 'add', name: 'second-add' }
      );
      expect(exits.firstExit).toEqual({ code: 0, stderr: '' });
      expect(exits.secondExit).toEqual({ code: 0, stderr: '' });

      const saved = JSON.parse(fs.readFileSync(configFile, 'utf-8'));
      expect(saved.customSettings).toEqual({ keep: true });
      expect(saved.servers.map((server: { name: string }) => server.name)).toEqual([
        'existing',
        'first-add',
        'second-add',
      ]);
      expect(saved.servers[0].env).toEqual({ API_TOKEN: '${API_TOKEN}' });
      expect(fs.existsSync(`${configFile}.lock`)).toBe(false);
      if (process.platform !== 'win32') {
        expect(fs.statSync(configFile).mode & 0o777).toBe(0o600);
      }
    }, 20_000);

    it('keeps a concurrent removal effective while adding an unrelated server', async () => {
      const repoRoot = newTempRoot();
      const configFile = writeMCPConfigDocument(repoRoot, {
        metadata: { preserve: 'yes' },
        servers: [
          { name: 'remove-me', command: 'node', transport: 'stdio' },
          { name: 'keep-me', command: 'python', transport: 'stdio' },
        ],
      });

      const exits = await runContendedMCPMutations(
        repoRoot,
        configFile,
        { operation: 'remove', name: 'remove-me' },
        { operation: 'add', name: 'new-server' }
      );
      expect(exits.firstExit).toEqual({ code: 0, stderr: '' });
      expect(exits.secondExit).toEqual({ code: 0, stderr: '' });

      const saved = JSON.parse(fs.readFileSync(configFile, 'utf-8'));
      expect(saved.metadata).toEqual({ preserve: 'yes' });
      expect(saved.servers.map((server: { name: string }) => server.name)).toEqual([
        'keep-me',
        'new-server',
      ]);
      expect(fs.existsSync(`${configFile}.lock`)).toBe(false);
    }, 20_000);

    it.each([
      ['non-object document', 'null'],
      ['missing servers array', '{"version":"1.0"}'],
      ['non-array servers value', '{"servers":{}}'],
      ['invalid server entry', '{"servers":[{"name":"bad","command":"node","transport":"stdio","args":"bad"}]}'],
    ])('rejects a %s before writing', (_label, content) => {
      const repoRoot = newTempRoot();
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      fs.writeFileSync(configFile, content, 'utf-8');
      const writeMock = vi.mocked(fs.writeFileSync);
      writeMock.mockClear();

      expect(() => addMCPServer({ name: 'new', command: 'node', transport: 'stdio' }, repoRoot)).toThrow(
        MCP_CONFIG_READ_FAILURE_MESSAGE
      );
      expect(writeMock).not.toHaveBeenCalled();
      restoreFsMocks();
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(content);
    });

    it('preserves original bytes and removes a partial temporary file after a write failure', () => {
      const repoRoot = newTempRoot();
      const configFile = seedTwoServerDocument(repoRoot);
      const configDir = path.dirname(configFile);
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      if (process.platform !== 'win32') fs.chmodSync(configFile, 0o640);
      const originalMode = fs.statSync(configFile).mode & 0o777;
      const writeFileSync = originalFs.writeFileSync!;
      const writeError = Object.assign(new Error(secretValue), { code: 'EIO' });
      const writeMock = vi.mocked(fs.writeFileSync);
      writeMock.mockClear();
      writeMock.mockImplementation(((filePath: unknown, data: unknown, ...args: unknown[]) => {
        if (String(filePath).startsWith(path.join(configDir, '.servers.json.'))) {
          (writeFileSync as any)(filePath, String(data).slice(0, 12), ...args);
          throw writeError;
        }
        return (writeFileSync as any)(filePath, data, ...args);
      }) as any);

      let thrown: unknown;
      try {
        addMCPServer({ name: 'third', command: 'node', transport: 'stdio' }, repoRoot);
      } catch (error) {
        thrown = error;
      }

      expect((thrown as Error).message).toContain('temporary file write');
      expect((thrown as Error).message).toContain(configFile);
      expect((thrown as Error).message).not.toContain(secretValue);
      restoreFsMocks();
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      expect(fs.statSync(configFile).mode & 0o777).toBe(originalMode);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
    });

    it('preserves original bytes and removes the temporary file after a rename failure', () => {
      const repoRoot = newTempRoot();
      const configFile = seedTwoServerDocument(repoRoot);
      const configDir = path.dirname(configFile);
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      if (process.platform !== 'win32') fs.chmodSync(configFile, 0o640);
      const originalMode = fs.statSync(configFile).mode & 0o777;
      const renameError = Object.assign(new Error(secretValue), { code: 'EACCES' });
      const renameMock = vi.mocked(fs.renameSync);
      renameMock.mockImplementation(() => {
        throw renameError;
      });

      let thrown: unknown;
      try {
        addMCPServer({ name: 'third', command: 'node', transport: 'stdio' }, repoRoot);
      } catch (error) {
        thrown = error;
      }

      expect((thrown as Error).message).toContain('atomic rename');
      expect((thrown as Error).message).toContain(configFile);
      expect((thrown as Error).message).not.toContain(secretValue);
      restoreFsMocks();
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      expect(fs.statSync(configFile).mode & 0o777).toBe(originalMode);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
    });
  });

  it('executes stdio servers without changing the transport path', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'beads',
        command: 'node',
        args: ['server.js'],
        transport: 'stdio',
        env: {
          BEADS_DIR: '.beads',
        },
      },
    ]);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const resultPromise = executeMCPCommand('beads', 'tasks/list', { input: true }, repoRoot);

    child.stdout.emit(
      'data',
      Buffer.from('startup noise\n')
    );
    child.stdout.emit(
      'data',
      Buffer.from(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          result: { ok: true },
        }) + '\n'
      )
    );
    child.emit('close', 0, null);

    await expect(resultPromise).resolves.toEqual({ ok: true });
    expect(mockSpawn).toHaveBeenCalledWith(
      'node',
      ['server.js'],
      expect.objectContaining({
        stdio: ['pipe', 'pipe', 'pipe'],
        detached: process.platform !== 'win32',
        env: expect.objectContaining({
          BEADS_DIR: '.beads',
        }),
      })
    );
    expect(child.stdin.write).toHaveBeenCalledWith(
      expect.stringContaining('"method":"tools/tasks/list"')
    );
  });

  it('resolves full-value environment references only for spawn and rejects missing variables before spawn', async () => {
    const repoRoot = newTempRoot();
    const secret = 'resolved-mcp-token-must-not-be-written';
    const reference = '${AUGX_MCP_TEST_RESOLVED_TOKEN}';
    const ambientName = 'AUGX_MCP_TEST_UNCONFIGURED_SECRET';
    const ambientSecret = 'unconfigured-parent-secret';
    const allowedName = 'AUGX_MCP_TEST_ALLOWED_CONTEXT';
    const allowedValue = 'explicitly-allowlisted-context';
    const overrideName = 'AUGX_MCP_TEST_CONFIGURED_OVERRIDE';
    const inheritedOverride = 'allowlisted-override-value';
    const configuredOverride = 'configured-override-value';
    const overrideReference = '${AUGX_MCP_TEST_OVERRIDE_REFERENCE}';
    vi.stubEnv('AUGX_MCP_TEST_RESOLVED_TOKEN', secret);
    vi.stubEnv(ambientName, ambientSecret);
    vi.stubEnv(allowedName, allowedValue);
    vi.stubEnv(overrideName, inheritedOverride);
    vi.stubEnv('AUGX_MCP_TEST_OVERRIDE_REFERENCE', configuredOverride);
    const configFile = writeMCPConfigDocument(repoRoot, {
      servers: [{
        name: 'private-server',
        command: 'node',
        transport: 'stdio',
        env: { API_TOKEN: reference, [overrideName]: overrideReference },
        inheritEnv: [allowedName, overrideName],
      }],
    });
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const resultPromise = executeMCPCommand('private-server', 'tasks/list', {}, repoRoot);
    child.stdout.emit('data', Buffer.from(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { ok: true } }) + '\n'));
    child.emit('close', 0, null);
    await expect(resultPromise).resolves.toEqual({ ok: true });

    expect(mockSpawn).toHaveBeenCalledWith('node', [], expect.objectContaining({
      env: expect.objectContaining({ API_TOKEN: secret }),
    }));
    const spawnedEnvironment = (mockSpawn.mock.calls[0][2] as { env: NodeJS.ProcessEnv }).env;
    expect(spawnedEnvironment[allowedName]).toBe(allowedValue);
    expect(spawnedEnvironment[overrideName]).toBe(configuredOverride);
    expect(spawnedEnvironment[ambientName]).toBeUndefined();
    expect(spawnedEnvironment.PATH ?? spawnedEnvironment.Path).toBeDefined();
    expect(Object.keys(spawnedEnvironment).filter(name => name.toUpperCase() === 'PATH')).toHaveLength(1);
    const savedBytes = fs.readFileSync(configFile, 'utf-8');
    expect(savedBytes).toContain(reference);
    expect(savedBytes).toContain(overrideReference);
    expect(savedBytes).not.toContain(secret);
    expect(savedBytes).not.toContain(configuredOverride);
    expect(savedBytes).toContain(allowedName);
    expect(warningSpy).not.toHaveBeenCalled();

    const missingRepoRoot = newTempRoot();
    const missingVariable = 'AUGX_MCP_TEST_MISSING_TOKEN_7C4B';
    delete process.env[missingVariable];
    writeServersConfig(missingRepoRoot, [{
      name: 'missing-variable-server',
      command: 'node',
      transport: 'stdio',
      env: { API_TOKEN: `\${${missingVariable}}` },
    }]);
    mockSpawn.mockClear();

    let missingError: unknown;
    try {
      await executeMCPCommand('missing-variable-server', 'tasks/list', {}, missingRepoRoot);
    } catch (error) {
      missingError = error;
    }

    expect(missingError).toBeInstanceOf(Error);
    expect((missingError as Error).message).toContain(`"${missingVariable}" is not set`);
    expect((missingError as Error).message).toContain(`PowerShell: $env:${missingVariable}`);
    expect((missingError as Error).message).toContain(`POSIX shell: export ${missingVariable}`);
    expect(mockSpawn).not.toHaveBeenCalled();
  });

  it('keeps legacy literal environment values working and warns without displaying them', async () => {
    const repoRoot = newTempRoot();
    const legacyValue = 'legacy-mcp-private-value';
    writeServersConfig(repoRoot, [{
      name: 'legacy-server',
      command: 'node',
      transport: 'stdio',
      env: { API_TOKEN: legacyValue },
    }]);
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const resultPromise = executeMCPCommand('legacy-server', 'tasks/list', {}, repoRoot);
    child.stdout.emit('data', Buffer.from(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { ok: true } }) + '\n'));
    child.emit('close', 0, null);
    await expect(resultPromise).resolves.toEqual({ ok: true });

    expect(mockSpawn).toHaveBeenCalledWith('node', [], expect.objectContaining({
      env: expect.objectContaining({ API_TOKEN: legacyValue }),
    }));
    const warning = String(warningSpy.mock.calls[0]?.[0] ?? '');
    expect(warning).toContain('legacy literal environment values');
    expect(warning).toContain('shared .augment/mcp/servers.json may be committed');
    expect(warning).toContain('full "${NAME}" references');
    expect(warning).toContain('parent process environment');
    expect(warning).not.toContain(legacyValue);
  });

  it('redacts resolved environment values from stdio failure diagnostics', async () => {
    const repoRoot = newTempRoot();
    const secret = 'resolved-secret-echoed-by-child';
    const inheritedSecretName = 'AUGX_MCP_TEST_ALLOWED_SECRET';
    const inheritedSecret = 'allowlisted-secret-echoed-by-child';
    const parentPath = process.env.PATH ?? process.env.Path ?? '';
    vi.stubEnv('AUGX_MCP_TEST_FAILURE_TOKEN', secret);
    vi.stubEnv(inheritedSecretName, inheritedSecret);
    writeServersConfig(repoRoot, [{
      name: 'failing-server',
      command: 'node',
      transport: 'stdio',
      env: { API_TOKEN: '${AUGX_MCP_TEST_FAILURE_TOKEN}' },
      inheritEnv: [inheritedSecretName],
    }]);
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const resultPromise = executeMCPCommand('failing-server', 'tasks/list', {}, repoRoot);
    child.stderr.emit('data', Buffer.from(`child failed with ${secret}, ${inheritedSecret}, PATH=${parentPath}\n`));
    child.emit('close', 1, null);

    let failureOutput = '';
    try {
      await resultPromise;
    } catch (error) {
      failureOutput = (error as Error).message;
    }
    expect(failureOutput).toContain('[REDACTED]');
    expect(failureOutput).not.toContain(secret);
    expect(failureOutput).not.toContain(inheritedSecret);
    if (parentPath.length > 0) expect(failureOutput).not.toContain(parentPath);
  });

  it('cancels a stdio request through the configured AbortSignal', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [{
      name: 'beads',
      command: 'node',
      transport: 'stdio',
    }]);
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);
    const controller = new AbortController();

    const request = executeMCPCommand('beads', 'tasks/list', {}, repoRoot, {
      signal: controller.signal,
    });
    controller.abort();

    await expect(request).rejects.toThrow('was cancelled');
    expect(child.kill).toHaveBeenCalledWith('SIGTERM');
    child.emit('close', null, 'SIGTERM');
  });

  it('sanitizes MCP spawn errors without exposing exception stacks', async () => {
    const repoRoot = newTempRoot();
    const secret = 'spawn-error-private-value';
    writeServersConfig(repoRoot, [{
      name: 'failed-server',
      command: 'missing-mcp-server',
      transport: 'stdio',
      env: { API_TOKEN: secret },
    }]);
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const request = executeMCPCommand('failed-server', 'tasks/list', {}, repoRoot);
    const spawnError = new Error(`spawn failed with ${secret}`);
    spawnError.stack = `Error: spawn failed with ${secret}\n    at private-spawn-stack-frame`;
    child.emit('error', spawnError);

    let diagnostic = '';
    try {
      await request;
    } catch (error) {
      diagnostic = (error as Error).message;
    }

    expect(diagnostic).toContain('Failed to spawn MCP server');
    expect(diagnostic).not.toContain(secret);
    expect(diagnostic).not.toContain('private-spawn-stack-frame');
    expect(() => child.emit('error', new Error('late private spawn error'))).not.toThrow();
  });

  it.each(['abort', 'timeout'] as const)(
    'stops the owned parent and heartbeat child on %s without stopping an unrelated process',
    async cancellationMode => {
      const repoRoot = newTempRoot();
      const fixtureRoot = path.join(repoRoot, 'process-tree-fixture');
      fs.mkdirSync(fixtureRoot);
      const heartbeatFile = path.join(fixtureRoot, 'heartbeat');
      const parentPidFile = path.join(fixtureRoot, 'parent.pid');
      const childPidFile = path.join(fixtureRoot, 'worker.pid');
      const killGraceMs = 150;
      const processCleanupBoundMs = killGraceMs + (process.platform === 'win32' ? 5000 : 1000);
      const unrelated = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], {
        stdio: 'ignore',
      });
      let serverProcess: ChildProcess | undefined;
      let workerPid: number | undefined;
      const processUtils = await vi.importActual<typeof import('../process')>('../process');

      const workerSource = `
        const fs = require('node:fs');
        const [heartbeatPath, pidPath] = process.argv.slice(1);
        fs.writeFileSync(pidPath, String(process.pid));
        process.on('SIGTERM', () => {});
        setInterval(() => fs.appendFileSync(heartbeatPath, 'c'), 20);
      `;
      const serverSource = `
        const fs = require('node:fs');
        const { spawn } = require('node:child_process');
        const [heartbeatPath, parentPidPath, childPidPath] = process.argv.slice(1);
        spawn(process.execPath, ['-e', ${JSON.stringify(workerSource)}, heartbeatPath, childPidPath], { stdio: 'ignore' });
        fs.writeFileSync(parentPidPath, String(process.pid));
        process.on('SIGTERM', () => {});
        setInterval(() => fs.appendFileSync(heartbeatPath, 'p'), 20);
      `;

      writeServersConfig(repoRoot, [{
        name: `process-tree-${cancellationMode}`,
        command: process.execPath,
        args: ['-e', serverSource, heartbeatFile, parentPidFile, childPidFile],
        transport: 'stdio',
      }]);

      mockSpawn.mockImplementation((command, args, options) => {
        serverProcess = processUtils.spawnCommand(command, args, options);
        return serverProcess;
      });

      const controller = new AbortController();
      const requestOutcome = executeMCPCommand(
        `process-tree-${cancellationMode}`,
        'tasks/list',
        {},
        repoRoot,
        {
          timeoutMs: cancellationMode === 'timeout' ? 8000 : 5000,
          killGraceMs,
          signal: controller.signal,
        }
      ).then(
        value => ({ value }),
        error => ({ error })
      );

      try {
        await waitForFixtureFile(parentPidFile, 2000, serverProcess);
        await waitForFixtureFile(childPidFile, 2000, serverProcess);
        await waitForFixtureFile(heartbeatFile, 2000, serverProcess);
        workerPid = Number(fs.readFileSync(childPidFile, 'utf-8'));
        const heartbeatDeadline = Date.now() + 1000;
        while (Date.now() < heartbeatDeadline) {
          const heartbeat = fs.readFileSync(heartbeatFile, 'utf-8');
          if (heartbeat.includes('p') && heartbeat.includes('c')) break;
          await new Promise(resolve => setTimeout(resolve, 20));
        }
        expect(fs.readFileSync(heartbeatFile, 'utf-8')).toContain('p');
        expect(fs.readFileSync(heartbeatFile, 'utf-8')).toContain('c');

        if (cancellationMode === 'abort') {
          controller.abort();
        }

        const outcome = await requestOutcome;
        expect('error' in outcome).toBe(true);
        if ('error' in outcome) {
          expect((outcome.error as Error).message).toContain(
            cancellationMode === 'abort' ? 'was cancelled' : 'timed out'
          );
        }
        const cancellationSettledAt = Date.now();
        await waitForHeartbeatToStop(heartbeatFile, 200, processCleanupBoundMs);
        expect(Date.now() - cancellationSettledAt).toBeLessThanOrEqual(processCleanupBoundMs);

        expect(serverProcess && (serverProcess.exitCode !== null || serverProcess.signalCode !== null)).toBe(true);
        expect(workerPid).toBeDefined();
        expect(isProcessRunning(workerPid!)).toBe(false);
        expect(unrelated.exitCode).toBeNull();
        expect(unrelated.signalCode).toBeNull();
        expect(unrelated.pid).toBeDefined();
        expect(isProcessRunning(unrelated.pid!)).toBe(true);
      } finally {
        if (serverProcess && serverProcess.exitCode === null && serverProcess.signalCode === null) {
          terminateProcessTree(serverProcess, 'SIGKILL');
          serverProcess.kill('SIGKILL');
        }
        if (workerPid !== undefined && isProcessRunning(workerPid)) {
          try {
            process.kill(workerPid, 'SIGKILL');
          } catch {
            // The fixture worker may already have exited.
          }
        }
        if (unrelated.exitCode === null && unrelated.signalCode === null) {
          unrelated.kill('SIGKILL');
        }
      }
    },
    15_000
  );

  it('persists literal argv and passes it unchanged to spawnCommand', async () => {
    const repoRoot = newTempRoot();
    const command = 'C:\\Program Files\\node.exe';
    const args = [
      'C:\\Program Files\\server.js',
      '--flag',
      '',
      'C:\\Program Files\\',
      'say "hello"',
      'a & b',
      '|',
      '$HOME',
      '$(touch-marker)'
    ];
    const env = { SERVER_MODE: 'safe', SERVER_PATH: 'C:\\Program Files\\server.js' };
    addMCPServer({
      name: 'argv-server',
      command,
      args,
      env,
      transport: 'stdio'
    }, repoRoot);

    const saved = loadMCPConfigs(repoRoot).find(server => server.name === 'argv-server');
    expect(saved).toEqual({ name: 'argv-server', command, args, env, transport: 'stdio' });
    expect(fs.existsSync(path.join(repoRoot, '.augment', 'mcp', 'servers.json'))).toBe(true);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);
    const resultPromise = executeMCPCommand('argv-server', 'tasks/list', {}, repoRoot);
    child.stdout.emit(
      'data',
      Buffer.from(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { ok: true } }) + '\n')
    );
    child.emit('close', 0, null);

    await expect(resultPromise).resolves.toEqual({ ok: true });
    expect(mockSpawn).toHaveBeenCalledWith(
      command,
      args,
      expect.objectContaining({
        stdio: ['pipe', 'pipe', 'pipe'],
        env: expect.objectContaining(env)
      })
    );
    expect(mockSpawn.mock.calls[0][2]).not.toHaveProperty('shell', true);
  });

  it('times out slow MCP execution and truncates noisy output', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'beads',
        command: 'node',
        transport: 'stdio',
      },
    ]);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    vi.useFakeTimers();

    const resultPromise = executeMCPCommand(
      'beads',
      'tasks/list',
      {},
      repoRoot,
      {
        timeoutMs: 50,
        outputLimitChars: 32,
        killGraceMs: 25,
      }
    );

    child.stderr.emit(
      'data',
      Buffer.from('0123456789abcdef0123456789abcdef0123456789abcdef\n')
    );

    const timeoutRejection = expect(resultPromise).rejects.toThrow(
      /MCP beads\/tasks\/list timed out after 50ms[\s\S]*truncated to last/
    );
    await vi.advanceTimersByTimeAsync(50);
    await timeoutRejection;
    expect(child.kill).toHaveBeenCalledWith('SIGTERM');

    await vi.advanceTimersByTimeAsync(25);
    expect(child.kill).toHaveBeenCalledWith('SIGKILL');
  });

  it('discovers tools from stdio servers without changing the transport path', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'beads',
        command: 'node',
        args: ['server.js'],
        transport: 'stdio',
      },
    ]);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const toolsPromise = discoverMCPTools('beads', repoRoot);

    child.stdout.emit(
      'data',
      Buffer.from(
        JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          result: {
            tools: [
              {
                name: 'tasks/list',
                description: 'List tasks',
                inputSchema: { type: 'object' },
              },
            ],
          },
        }) + '\n'
      )
    );
    child.emit('close', 0, null);

    await expect(toolsPromise).resolves.toEqual([
      {
        name: 'tasks/list',
        description: 'List tasks',
        inputSchema: { type: 'object' },
      },
    ]);
    expect(mockSpawn).toHaveBeenCalledWith(
      'node',
      ['server.js'],
      expect.objectContaining({
        stdio: ['pipe', 'pipe', 'pipe'],
      })
    );
  });

  it('returns an empty tool list when discovery closes cleanly without a response', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'beads',
        command: 'node',
        transport: 'stdio',
      },
    ]);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const toolsPromise = discoverMCPTools('beads', repoRoot);

    child.emit('close', 0, null);

    await expect(toolsPromise).resolves.toEqual([]);
  });

  it('reports discovery process failures clearly', async () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'beads',
        command: 'node',
        transport: 'stdio',
      },
    ]);

    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const toolsPromise = discoverMCPTools('beads', repoRoot);

    child.stderr.emit('data', Buffer.from('boom'));
    child.emit('close', 1, null);

    await expect(toolsPromise).rejects.toThrow(
      /MCP beads\/tools\/list exited with code 1[\s\S]*boom/
    );
  });

  it('renders the same wrapper markdown for valid inputs', () => {
    const repoRoot = newTempRoot();
    writeServersConfig(repoRoot, [
      {
        name: 'github-mcp',
        command: 'node',
        transport: 'stdio',
      },
    ]);

    const content = generateMCPSkillWrapper(
      'github-mcp',
      'search-repos',
      'github-search',
      'integration',
      repoRoot
    );

    const skill = parseSkillContent(content);
    const parsedCommand = parseSkillCliCommand(skill.metadata.cliCommand as string);

    expect(skill.metadata.id).toBe('github-search');
    expect(skill.metadata.name).toBe('search-repos (MCP)');
    expect(skill.metadata.category).toBe('integration');
    expect(parsedCommand).toEqual({
      command: 'augx',
      args: ['mcp', 'exec', 'github-mcp', 'search-repos'],
    });
    expect(content).toContain('augx skill inject github-search');
  });

  it('keeps valid wrapper paths inside the selected skills category', () => {
    const repoRoot = newTempRoot();
    const wrapperTarget = resolveMCPWrapperTarget('integration', 'github-search', repoRoot);

    expect(wrapperTarget).toEqual({
      category: 'integration',
      skillId: 'github-search',
      skillsDir: path.join(repoRoot, 'skills', 'integration'),
      outputPath: path.join(repoRoot, 'skills', 'integration', 'github-search.md'),
    });
  });

  it('normalizes surrounding whitespace without leaving the skills tree', () => {
    const repoRoot = newTempRoot();
    const wrapperTarget = resolveMCPWrapperTarget(' integration ', ' github-search ', repoRoot);

    expect(wrapperTarget.category).toBe('integration');
    expect(wrapperTarget.skillId).toBe('github-search');
    expect(wrapperTarget.outputPath).toBe(
      path.join(repoRoot, 'skills', 'integration', 'github-search.md')
    );
  });

  it.each([
    ['skill traversal', 'integration', '../../escape'],
    ['category traversal', '../integration', 'github-search'],
    ['empty skill id', 'integration', ''],
    ['whitespace skill id', 'integration', '   '],
    ['empty category', '   ', 'github-search'],
  ])('rejects %s', (_label, category, skillId) => {
    const repoRoot = newTempRoot();

    expect(() => resolveMCPWrapperTarget(category, skillId, repoRoot)).toThrow(
      /Invalid MCP wrapper/
    );
  });

  describe('generated MCP wrapper safety', () => {
    it.each([
      ['colon-space', 'bad: server', 'lookup: value'],
      ['comma', 'server,name', 'lookup,name'],
      ['brackets', 'server[name]', 'lookup[name]'],
      ['quotes', `server"quoted'`, `lookup"quoted'`],
      ['backticks', 'server`name', 'lookup`name'],
      ['Unicode', 'сервер-☃', '検索/雪'],
      ['slash-separated tool', 'server', 'namespace/search-repos'],
    ])('round-trips %s identifiers without field injection', (_label, serverName, toolName) => {
      const repoRoot = newTempRoot();
      writeServersConfig(repoRoot, [
        { name: serverName, command: 'node', transport: 'stdio' },
      ]);

      const content = generateMCPSkillWrapper(
        serverName,
        toolName,
        'generated-wrapper',
        'integration',
        repoRoot
      );
      const skill = parseSkillContent(content);
      const validation = validateSkillMetadata(skill.metadata);
      const parsedCommand = parseSkillCliCommand(skill.metadata.cliCommand as string);

      expect(validation).toEqual({ valid: true, errors: [] });
      expect(skill.metadata.mcpServer).toBe(serverName);
      expect(skill.metadata.tags).toEqual(['mcp', serverName, toolName]);
      expect(skill.metadata.name).toBe(`${toolName} (MCP)`);
      expect(skill.metadata.priority).toBe('medium');
      expect(skill.metadata.dependencies).toEqual([]);
      expect(Object.prototype.hasOwnProperty.call(skill.metadata, 'command')).toBe(false);
      expect(parsedCommand).toEqual({
        command: 'augx',
        args: ['mcp', 'exec', serverName, toolName],
      });
      expect(skill.content).toContain(serverName);
      expect(skill.content).toContain(toolName);
    });

    it.each([
      ['newline in server', 'bad\npriority: critical', 'lookup'],
      ['newline in tool', 'server', 'lookup\ncommand: injected'],
      ['control character', 'server', 'lookup\u0001tool'],
    ])('rejects %s before generating content', (_label, serverName, toolName) => {
      const repoRoot = newTempRoot();

      expect(() =>
        generateMCPSkillWrapper(
          serverName,
          toolName,
          'generated-wrapper',
          'integration',
          repoRoot
        )
      ).toThrow(MCP_WRAPPER_UNREPRESENTABLE_NAME_MESSAGE);
      expect(fs.existsSync(path.join(repoRoot, 'skills'))).toBe(false);
    });

    it('discovers and runs a generated wrapper with exact argv through the mocked MCP boundary', async () => {
      const repoRoot = newTempRoot();
      const serverName = 'agent, [prod] `north`';
      const toolName = 'search "items" && | namespace/query';
      writeServersConfig(repoRoot, [
        { name: serverName, command: 'node', transport: 'stdio' },
      ]);

      const target = resolveMCPWrapperTarget('integration', 'safe-wrapper', repoRoot);
      const content = generateMCPSkillWrapper(
        serverName,
        toolName,
        target.skillId,
        target.category,
        repoRoot
      );
      fs.mkdirSync(target.skillsDir, { recursive: true });
      fs.writeFileSync(target.outputPath, content, 'utf-8');

      const discovered = discoverSkills(repoRoot).find(
        skill => skill.metadata.id === target.skillId
      );
      expect(discovered).toBeDefined();
      expect(validateSkillMetadata(discovered!.metadata).valid).toBe(true);

      const parsedCommand = parseSkillCliCommand(discovered!.metadata.cliCommand as string);
      expect(parsedCommand).toEqual({
        command: 'augx',
        args: ['mcp', 'exec', serverName, toolName],
      });

      const child = createMockChildProcess();
      mockSpawn.mockReturnValue(child as any);
      const dispatchPromise = executeMCPCommand(
        parsedCommand.args[2],
        parsedCommand.args[3],
        { query: 'literal && |' },
        repoRoot
      );
      const request = JSON.parse(child.stdin.write.mock.calls[0][0]);

      expect(mockSpawn).toHaveBeenCalledTimes(1);
      expect(request.method).toBe(`tools/${toolName}`);
      expect(request.params).toEqual({ query: 'literal && |' });

      child.stdout.emit(
        'data',
        Buffer.from(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { ok: true } }) + '\n')
      );
      child.emit('close', 0, null);

      await expect(dispatchPromise).resolves.toEqual({ ok: true });
      expect(mockSpawn).toHaveBeenCalledTimes(1);
    });
  });
});
