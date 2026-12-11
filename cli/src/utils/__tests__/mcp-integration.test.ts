import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync, spawnSync } from 'child_process';
import { EventEmitter } from 'events';
import { spawnCommand } from '../process';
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

vi.mock('../process', () => ({
  spawnCommand: vi.fn(),
  spawnCommandSync: vi.fn(),
}));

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

  afterEach(() => {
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

  it('saves stdio server configs unchanged', () => {
    const repoRoot = newTempRoot();

    addMCPServer(
      {
        name: 'beads',
        command: 'python',
        args: ['-m', 'beads_mcp'],
        transport: 'stdio',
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
    ['missing URL', { name: 'remote-beads', transport: 'http' }],
    ['credentials in URL', { name: 'remote-beads', transport: 'http', url: 'https://user:pass@example.invalid/mcp' }],
    ['non-loopback cleartext HTTP endpoint', { name: 'remote-beads', transport: 'http', url: 'http://mcp.example.invalid/mcp' }],
    ['credential query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?access_token=private-value' }],
    ['API key query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?X-Api-Key=private-value' }],
    ['signed URL query value', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp?X-Goog-Signature=private-value' }],
    ['URL fragment', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp#fragment' }],
    ['process options on HTTP', { name: 'remote-beads', transport: 'http', url: 'https://example.invalid/mcp', command: 'node' }],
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
        expect((thrown as Error).message).toBe(MCP_CONFIG_READ_FAILURE_MESSAGE);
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
        expect((thrown as Error).message).toBe(MCP_CONFIG_READ_FAILURE_MESSAGE);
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

      addMCPServer({ name: 'first', command: 'node', transport: 'stdio' }, repoRoot);
      const saved = JSON.parse(fs.readFileSync(configFile, 'utf-8'));

      expect(saved.version).toBe('1.0');
      expect(saved.settings).toEqual({ enableCache: true });
      expect(saved.servers).toEqual([{ name: 'first', command: 'node', transport: 'stdio' }]);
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
      expect((thrown as Error).message).not.toContain(secretValue);
      restoreFsMocks();
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
      expect(fs.readdirSync(configDir)).toEqual(['servers.json']);
    });

    it('preserves original bytes and removes the temporary file after a rename failure', () => {
      const repoRoot = newTempRoot();
      const configFile = seedTwoServerDocument(repoRoot);
      const configDir = path.dirname(configFile);
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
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
      expect((thrown as Error).message).not.toContain(secretValue);
      restoreFsMocks();
      expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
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
    vi.stubEnv('AUGX_MCP_TEST_RESOLVED_TOKEN', secret);
    const configFile = writeMCPConfigDocument(repoRoot, {
      servers: [{
        name: 'private-server',
        command: 'node',
        transport: 'stdio',
        env: { API_TOKEN: reference },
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
    const savedBytes = fs.readFileSync(configFile, 'utf-8');
    expect(savedBytes).toContain(reference);
    expect(savedBytes).not.toContain(secret);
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
    expect(warning).not.toContain(legacyValue);
  });

  it('redacts resolved environment values from stdio failure diagnostics', async () => {
    const repoRoot = newTempRoot();
    const secret = 'resolved-secret-echoed-by-child';
    vi.stubEnv('AUGX_MCP_TEST_FAILURE_TOKEN', secret);
    writeServersConfig(repoRoot, [{
      name: 'failing-server',
      command: 'node',
      transport: 'stdio',
      env: { API_TOKEN: '${AUGX_MCP_TEST_FAILURE_TOKEN}' },
    }]);
    const child = createMockChildProcess();
    mockSpawn.mockReturnValue(child as any);

    const resultPromise = executeMCPCommand('failing-server', 'tasks/list', {}, repoRoot);
    child.stderr.emit('data', Buffer.from(`child failed with ${secret}\n`));
    child.emit('close', 1, null);

    let failureOutput = '';
    try {
      await resultPromise;
    } catch (error) {
      failureOutput = (error as Error).message;
    }
    expect(failureOutput).toContain('[REDACTED]');
    expect(failureOutput).not.toContain(secret);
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
