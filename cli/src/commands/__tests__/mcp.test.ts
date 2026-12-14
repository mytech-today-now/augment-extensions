/**
 * Unit tests for MCP commands
 * Tests MCP command execution layer
 */

import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as mcpCommands from '../mcp';
import * as mcpIntegration from '../../utils/mcp-integration';

function writeMCPServerConfig(repoRoot: string, serverName: string): void {
  const configDir = path.join(repoRoot, '.augment', 'mcp');
  fs.mkdirSync(configDir, { recursive: true });
  fs.writeFileSync(
    path.join(configDir, 'servers.json'),
    JSON.stringify({
      servers: [{ name: serverName, command: 'node', transport: 'stdio' }],
    }),
    'utf-8'
  );
}

function useRealMCPCommandHelpers(): typeof mcpIntegration {
  const realMCPIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
  (mcpIntegration.resolveMCPWrapperTarget as jest.Mock).mockImplementation(
    realMCPIntegration.resolveMCPWrapperTarget
  );
  (mcpIntegration.generateMCPSkillWrapper as jest.Mock).mockImplementation(
    (serverName: string, toolName: string, skillId: string, category: string) =>
      realMCPIntegration.generateMCPSkillWrapper(serverName, toolName, skillId, category)
  );
  (mcpIntegration.isMCPEnvironmentReference as jest.Mock).mockImplementation(
    realMCPIntegration.isMCPEnvironmentReference
  );
  (mcpIntegration.hasLegacyMCPEnvironmentValues as jest.Mock).mockImplementation(
    realMCPIntegration.hasLegacyMCPEnvironmentValues
  );
  return realMCPIntegration;
}

async function withNonInteractiveStdin(action: () => Promise<void>): Promise<void> {
  const descriptor = Object.getOwnPropertyDescriptor(process.stdin, 'isTTY');
  Object.defineProperty(process.stdin, 'isTTY', { configurable: true, value: false });
  try {
    await action();
  } finally {
    if (descriptor) {
      Object.defineProperty(process.stdin, 'isTTY', descriptor);
    } else {
      Reflect.deleteProperty(process.stdin, 'isTTY');
    }
  }
}

// Mock dependencies
jest.mock('../../utils/mcp-integration');
jest.mock('chalk', () => ({
  default: {
    blue: (str: string) => str,
    green: (str: string) => str,
    red: (str: string) => str,
    gray: (str: string) => str,
    yellow: (str: string) => str,
    cyan: (str: string) => str,
    bold: (str: string) => str
  },
  blue: (str: string) => str,
  green: (str: string) => str,
  red: (str: string) => str,
  gray: (str: string) => str,
  yellow: (str: string) => str,
  cyan: (str: string) => str,
  bold: (str: string) => str
}));

describe('MCP Commands', () => {
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;
  let processExitSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    processExitSpy = jest.spyOn(process, 'exit').mockImplementation() as any;
    jest.clearAllMocks();
    useRealMCPCommandHelpers();
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    processExitSpy.mockRestore();
  });

  describe('mcpListCommand', () => {
    it('should list all MCP servers', async () => {
      const mockConfigs = [
        {
          name: 'test-server-1',
          command: 'node',
          transport: 'stdio' as const,
          args: ['server1.js']
        },
        {
          name: 'test-server-2',
          command: 'python',
          transport: 'stdio' as const,
          args: ['server2.py']
        }
      ];

      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue(mockConfigs);

      await mcpCommands.mcpListCommand();

      expect(mcpIntegration.loadMCPConfigs).toHaveBeenCalled();
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('test-server-1'));
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('test-server-2'));
    });

    it('should handle no MCP servers configured', async () => {
      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue([]);

      await mcpCommands.mcpListCommand();

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('No MCP servers'));
    });

    it('shows HTTP transport and a query-free endpoint in text output', async () => {
      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue([
        { name: 'remote', transport: 'http', url: 'https://mcp.example.test/mcp?region=private-value' },
      ]);

      await mcpCommands.mcpListCommand();

      const output = consoleLogSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(output).toContain('Transport: http');
      expect(output).toContain('https://mcp.example.test/mcp');
      expect(output).not.toContain('private-value');
    });

    it('should output JSON when --json flag is used', async () => {
      const mockConfigs = [
        {
          name: 'test-server',
          command: 'node',
          transport: 'stdio' as const,
          args: ['server.js']
        }
      ];

      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue(mockConfigs);

      await mcpCommands.mcpListCommand({ json: true });

      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('"name": "test-server"'));
    });

    it('omits env values and HTTP query strings from JSON output', async () => {
      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue([
        {
          name: 'remote',
          transport: 'http',
          url: 'https://mcp.example.test/tools?region=private-value',
        },
        {
          name: 'local',
          command: 'node',
          transport: 'stdio',
          env: { TOKEN: 'private-env-value' },
        },
      ]);

      await mcpCommands.mcpListCommand({ json: true });

      const output = consoleLogSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(output).toContain('https://mcp.example.test/tools');
      expect(output).not.toContain('private-value');
      expect(output).not.toContain('private-env-value');
      expect(output).not.toContain('"env"');
      expect(output).not.toContain('"command"');
    });

    it('warns about legacy literal environment values without displaying them', async () => {
      (mcpIntegration.loadMCPConfigs as jest.Mock).mockReturnValue([
        {
          name: 'local',
          command: 'node',
          transport: 'stdio',
          env: { TOKEN: 'legacy-private-value' },
        },
      ]);

      await mcpCommands.mcpListCommand({ json: true });

      const diagnostic = consoleErrorSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(diagnostic).toContain('legacy literal environment values');
      expect(diagnostic).toContain('shared .augment/mcp/servers.json may be committed');
      expect(diagnostic).toContain('full "${NAME}" references');
      expect(diagnostic).toContain('parent process environment');
      expect(diagnostic).not.toContain('legacy-private-value');
      const output = consoleLogSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(output).not.toContain('legacy-private-value');
    });
  });

  describe('mcpAddCommand', () => {
    it('should add MCP server configuration', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('new-server', 'node server.js');

      expect(mcpIntegration.addMCPServer).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'new-server',
          command: 'node server.js',
          transport: 'stdio'
        })
      );
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Added MCP server'));
    });

    it('parses and saves explicitly inherited environment variable names', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('profile-server', 'node', {
        inheritEnv: ' HOME, AWS_PROFILE '
      });

      expect(mcpIntegration.addMCPServer).toHaveBeenCalledWith(expect.objectContaining({
        name: 'profile-server',
        transport: 'stdio',
        inheritEnv: ['HOME', 'AWS_PROFILE'],
      }));
    });

    it.each(['', 'HOME,,PATH', 'BAD-NAME'])('rejects invalid inherited environment names before saving: %s', async inheritEnv => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('profile-server', 'node', { inheritEnv });

      expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'MCP server not added: --inherit-env must be a comma-separated list of valid environment variable names.'
      );
      expect(consoleErrorSpy.mock.calls.flat().join(' ')).not.toContain('BAD-NAME');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('preserves quoted paths and literal metacharacters in argv', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('new-server', 'node', {
        args: '"C:\\Program Files\\server.js" --flag "" "a & b" "|" "$HOME"',
        env: JSON.stringify({ SERVER_MODE: '${SERVER_MODE}' })
      });

      expect(mcpIntegration.addMCPServer).toHaveBeenCalledWith(expect.objectContaining({
        name: 'new-server',
        command: 'node',
        transport: 'stdio',
        args: ['C:\\Program Files\\server.js', '--flag', '', 'a & b', '|', '$HOME'],
        env: { SERVER_MODE: '${SERVER_MODE}' }
      }));
    });

    it('persists a quoted environment reference instead of the parent process value', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-env-reference-'));
      const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
      const variableName = 'AUGX_TEST_MCP_ADD_SECRET';
      const secret = 'mcp-add-secret-must-not-be-persisted';
      const previousValue = process.env[variableName];
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const realMCPIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      process.env[variableName] = secret;
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation((config: mcpIntegration.MCPServerConfig) =>
        realMCPIntegration.addMCPServer(config, repoRoot)
      );

      try {
        await mcpCommands.mcpAddCommand('private-server', 'node', {
          env: JSON.stringify({ API_TOKEN: `\${${variableName}}` }),
        });

        const savedBytes = fs.readFileSync(configFile, 'utf-8');
        expect(JSON.parse(savedBytes).servers[0].env).toEqual({ API_TOKEN: `\${${variableName}}` });
        expect(savedBytes).not.toContain(secret);
        if (process.platform !== 'win32') {
          expect(fs.statSync(configFile).mode & 0o777).toBe(0o600);
        }
      } finally {
        cwdSpy.mockRestore();
        if (previousValue === undefined) {
          delete process.env[variableName];
        } else {
          process.env[variableName] = previousValue;
        }
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('isolates a real stdio child environment while resolving and redacting explicit references', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-env-startup-'));
      const serverScript = path.join(repoRoot, 'fake-mcp.js');
      const markerPath = path.join(repoRoot, 'server-started.marker');
      const tokenName = 'AUGX_TEST_MCP_STARTUP_TOKEN';
      const sentinelName = 'AUGX_TEST_MCP_STARTUP_AMBIENT_SENTINEL';
      const token = 'fake-token-echoed-by-isolated-mcp-server';
      const sentinel = 'ambient-parent-secret-must-not-reach-the-child';
      const previousToken = process.env[tokenName];
      const previousSentinel = process.env[sentinelName];
      const realMCPIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      const script = [
        "const fs = require('fs');",
        "fs.writeFileSync(process.argv[2], 'started');",
        "let input = '';",
        "process.stdin.setEncoding('utf8');",
        "process.stdin.on('data', chunk => { input += chunk; });",
        "process.stdin.on('end', () => {",
        "  const request = JSON.parse(input.trim());",
        "  if (request.method === 'tools/fail') {",
        "    const message = 'fake failure echoed ' + process.env.API_TOKEN + '; sentinel=' + (process.env.AUGX_TEST_MCP_STARTUP_AMBIENT_SENTINEL ?? 'absent');",
        "    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: request.id, error: { message } }) + '\\n');",
        "    return;",
        "  }",
        "  const result = {",
        "    hasAmbientSentinel: Object.prototype.hasOwnProperty.call(process.env, 'AUGX_TEST_MCP_STARTUP_AMBIENT_SENTINEL'),",
        "    ambientSentinelValue: process.env.AUGX_TEST_MCP_STARTUP_AMBIENT_SENTINEL ?? null,",
        "    hasPath: Boolean(process.env.PATH || process.env.Path),",
        `    tokenMatches: process.env.API_TOKEN === ${JSON.stringify(token)}`,
        "  };",
        "  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: request.id, result }) + '\\n');",
        "});",
      ].join('\n');
      fs.writeFileSync(serverScript, script, 'utf-8');
      process.env[tokenName] = token;
      process.env[sentinelName] = sentinel;

      try {
        realMCPIntegration.addMCPServer({
          name: 'startup-server',
          command: process.execPath,
          args: [serverScript, markerPath],
          transport: 'stdio',
          env: { API_TOKEN: `\${${tokenName}}` },
        }, repoRoot);

        const response = await realMCPIntegration.executeMCPCommand('startup-server', 'probe', {}, repoRoot);

        expect(fs.existsSync(markerPath)).toBe(true);
        expect(response).toEqual({
          hasAmbientSentinel: false,
          ambientSentinelValue: null,
          hasPath: true,
          tokenMatches: true,
        });
        expect(JSON.stringify(response)).not.toContain(sentinel);

        let failureOutput = '';
        try {
          await realMCPIntegration.executeMCPCommand('startup-server', 'fail', {}, repoRoot);
        } catch (error) {
          failureOutput = (error as Error).message;
        }
        expect(failureOutput).toContain('[REDACTED]');
        expect(failureOutput).not.toContain(token);
        expect(failureOutput).not.toContain(sentinel);
        expect(fs.readFileSync(path.join(repoRoot, '.augment', 'mcp', 'servers.json'), 'utf-8')).not.toContain(token);

        fs.rmSync(markerPath, { force: true });
        realMCPIntegration.addMCPServer({
          name: 'missing-variable-server',
          command: process.execPath,
          args: [serverScript, markerPath],
          transport: 'stdio',
          env: { API_TOKEN: '${AUGX_TEST_MCP_STARTUP_MISSING}' },
        }, repoRoot);

        let missingError = '';
        try {
          await realMCPIntegration.executeMCPCommand('missing-variable-server', 'probe', {}, repoRoot);
        } catch (error) {
          missingError = (error as Error).message;
        }
        expect(missingError).toContain('is not set');
        expect(missingError).toContain('PowerShell');
        expect(missingError).toContain('export');
        expect(fs.existsSync(markerPath)).toBe(false);
      } finally {
        if (previousToken === undefined) {
          delete process.env[tokenName];
        } else {
          process.env[tokenName] = previousToken;
        }
        if (previousSentinel === undefined) {
          delete process.env[sentinelName];
        } else {
          process.env[sentinelName] = previousSentinel;
        }
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('rejects literal environment values unless plaintext storage is explicitly enabled', async () => {
      const value = 'private-test-token-should-not-print';

      await withNonInteractiveStdin(async () => {
        expect(process.stdin.isTTY).toBe(false);
        await mcpCommands.mcpAddCommand('new-server', 'node', {
          env: JSON.stringify({ TOKEN: value }),
        });
      });

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain('Set the named variable in the parent process');
      expect(diagnostics).toContain('use --allow-plaintext-env only when plaintext storage');
      expect(diagnostics).not.toContain(value);
      expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('warns before explicitly saving literal environment values without printing them', async () => {
      const value = 'private-test-token-should-not-print';

      await withNonInteractiveStdin(async () => {
        expect(process.stdin.isTTY).toBe(false);
        await mcpCommands.mcpAddCommand('new-server', 'node', {
          env: JSON.stringify({ TOKEN: value }),
          allowPlaintextEnv: true,
        });
      });

      expect(mcpIntegration.addMCPServer).toHaveBeenCalledWith(expect.objectContaining({
        name: 'new-server',
        env: { TOKEN: value },
      }));
      const warning = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(warning).toContain('--allow-plaintext-env explicitly consents to storing literal MCP environment values as plaintext');
      expect(warning).toContain('shared .augment/mcp/servers.json, which may be committed');
      expect(warning).toContain('full ${NAME} references');
      expect(warning).toContain('set those variables in the parent process');
      expect(warning).not.toContain(value);
      const output = consoleLogSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(output).not.toContain(value);
      expect(consoleErrorSpy.mock.invocationCallOrder[0]).toBeLessThan(
        (mcpIntegration.addMCPServer as jest.Mock).mock.invocationCallOrder[0]
      );
    });

    it('keeps explicitly saved plaintext config owner-only on POSIX', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-plaintext-permissions-'));
      const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
      const value = 'explicit-plaintext-permission-test-value';
      const realMCPIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(
        (config: mcpIntegration.MCPServerConfig) => realMCPIntegration.addMCPServer(config, repoRoot)
      );

      try {
        await withNonInteractiveStdin(async () => {
          expect(process.stdin.isTTY).toBe(false);
          await mcpCommands.mcpAddCommand('plaintext-server', 'node', {
            env: JSON.stringify({ TOKEN: value }),
            allowPlaintextEnv: true,
          });
        });

        const saved = fs.readFileSync(configFile, 'utf-8');
        expect(JSON.parse(saved).servers[0].env).toEqual({ TOKEN: value });
        const warning = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        const output = consoleLogSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(warning).not.toContain(value);
        expect(output).not.toContain(value);
        if (process.platform !== 'win32') {
          expect(fs.statSync(configFile).mode & 0o777).toBe(0o600);
        }
      } finally {
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('adds an HTTP server without a process command and reports a sanitized endpoint', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('remote', undefined, {
        transport: 'http',
        url: 'https://mcp.example.test/tools?region=private-value',
      });

      expect(mcpIntegration.addMCPServer).toHaveBeenCalledWith({
        name: 'remote',
        transport: 'http',
        url: 'https://mcp.example.test/tools?region=private-value',
      });
      const output = consoleLogSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(output).toContain('https://mcp.example.test/tools');
      expect(output).not.toContain('private-value');
    });

    it('rejects missing or unsafe HTTP endpoints without saving', async () => {
      for (const url of [
        undefined,
        'file:///tmp/mcp',
        'http://mcp.example.test/mcp',
        'https://user:password@mcp.example.test/mcp',
        'https://mcp.example.test/mcp?access_token=private-value',
        'https://mcp.example.test/mcp?X-Api-Key=private-value',
        'https://mcp.example.test/mcp?X-Goog-Signature=private-value',
      ]) {
        jest.clearAllMocks();
        await mcpCommands.mcpAddCommand('remote', undefined, { transport: 'http', url });
        expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
        expect(processExitSpy).toHaveBeenCalledWith(1);
      }
      const diagnostic = consoleErrorSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(diagnostic).toContain('must be an absolute HTTPS URL');
      expect(diagnostic).not.toContain('private-value');
      expect(diagnostic).not.toContain('access_token');
    });

    it('rejects HTTP process options without saving', async () => {
      await mcpCommands.mcpAddCommand('remote', 'node', {
        transport: 'http',
        url: 'https://mcp.example.test/mcp',
        inheritEnv: 'HOME',
      });

      expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'HTTP transport does not accept a process command, --args, --env, or --inherit-env.'
      );
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it.each(['websocket', ''])('rejects unsupported transport value %s before saving', async (transport) => {
      await mcpCommands.mcpAddCommand('remote', undefined, { transport });

      expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalledWith('MCP transport must be stdio or http.');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('rejects unterminated arguments before saving and preserves an existing registration', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-add-quote-'));
      writeMCPServerConfig(repoRoot, 'existing');
      const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);

      try {
        await mcpCommands.mcpAddCommand('existing', 'node', { args: '"C:\\Program Files\\server.js' });

        expect(consoleErrorSpy).toHaveBeenCalledWith(
          'MCP server not added: arguments contain an unterminated quote.'
        );
        expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it.each([
      ['malformed JSON', '{"TOKEN":"private-env-value", invalid}'],
      ['array', '[]'],
      ['null', 'null'],
      ['non-string value', '{"TOKEN":123}']
    ])('rejects %s env values without mutation or input excerpts', async (_caseName, env) => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpAddCommand('new-server', 'node', { env });

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain('MCP server not added: --env must be a JSON object with string values.');
      expect(diagnostics).not.toContain(env);
      expect(diagnostics).not.toContain('private-env-value');
      expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('rejects invalid env edits without changing the existing registration', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-add-env-'));
      writeMCPServerConfig(repoRoot, 'existing');
      const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);

      try {
        await mcpCommands.mcpAddCommand('existing', 'python', {
          args: '"C:\\Program Files\\server.py"',
          env: '{"TOKEN":false}'
        });

        expect(mcpIntegration.addMCPServer).not.toHaveBeenCalled();
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
        expect(consoleErrorSpy).toHaveBeenCalledWith(
          'MCP server not added: --env must be a JSON object with string values.'
        );
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('sanitizes unexpected save errors and says the server was not saved', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(() => {
        throw new Error('RAW_PERSISTENCE_ERROR private-env-value');
      });

      await mcpCommands.mcpAddCommand('new-server', 'node', {
        env: JSON.stringify({ TOKEN: '${PRIVATE_TOKEN}' })
      });

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain('MCP server was not saved; the existing configuration was retained.');
      expect(diagnostics).not.toContain('RAW_PERSISTENCE_ERROR');
      expect(diagnostics).not.toContain('private-env-value');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('reports an atomic save failure safely and retains the previous configuration', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-add-save-'));
      writeMCPServerConfig(repoRoot, 'existing');
      const configFile = path.join(repoRoot, '.augment', 'mcp', 'servers.json');
      const originalBytes = fs.readFileSync(configFile, 'utf-8');
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const actualIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(() => {
        throw new actualIntegration.MCPConfigWriteError('atomic rename');
      });

      try {
        await mcpCommands.mcpAddCommand('new-server', 'node', {
          args: '"C:\\Program Files\\server.js"',
          env: JSON.stringify({ TOKEN: '${PRIVATE_TOKEN}' })
        });

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain('atomic rename');
        expect(diagnostics).toContain('MCP server was not saved; the existing configuration was retained.');
        expect(diagnostics).not.toContain('private-env-value');
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(originalBytes);
        expect(fs.readdirSync(path.dirname(configFile))).toEqual(['servers.json']);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it.each(['add', 'remove'] as const)('shows safe lock recovery details for MCP %s failures', async operation => {
      const actualIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      const configFile = path.join(os.tmpdir(), 'augx-mcp-lock-fixture', '.augment', 'mcp', 'servers.json');
      const lockPath = `${configFile}.lock`;
      const failure = new actualIntegration.MCPConfigLockError(
        `Timed out waiting for the MCP configuration lock for ${configFile} at ${lockPath}. Confirm the owner process has stopped, inspect this exact lock file, remove it, then retry.`
      );

      if (operation === 'add') {
        (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(() => {
          throw failure;
        });
        await mcpCommands.mcpAddCommand('new-server', 'node server.js', {
          env: JSON.stringify({ TOKEN: '${PRIVATE_TOKEN}' }),
        });
      } else {
        (mcpIntegration.removeMCPServer as jest.Mock).mockImplementation(() => {
          throw failure;
        });
        await mcpCommands.mcpRemoveCommand('existing-server');
      }

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain(configFile);
      expect(diagnostics).toContain(lockPath);
      expect(diagnostics).toContain('remove it, then retry');
      expect(diagnostics).not.toContain('MCPConfigLockError');
      expect(diagnostics).not.toContain('PRIVATE_TOKEN');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('should handle add errors', async () => {
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(() => {
        throw new Error('Failed to add server');
      });

      await mcpCommands.mcpAddCommand('new-server', 'node server.js');

      expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('Error adding MCP server'));
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('exits nonzero with the safe recovery message when configuration cannot be read', async () => {
      const secretValue = 'must-not-appear-in-diagnostics';
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation(() => {
        throw new Error('MCP configuration could not be read; no changes were saved.');
      });

      await mcpCommands.mcpAddCommand('new-server', 'node server.js', {
        env: JSON.stringify({ API_TOKEN: '${PRIVATE_TOKEN}' }),
      });

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain('MCP configuration could not be read; no changes were saved.');
      expect(diagnostics).not.toContain(secretValue);
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('preserves malformed configuration through the real add path and exits nonzero', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-add-invalid-'));
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      const secretValue = 'configured-server-secret';
      const malformedBytes = JSON.stringify(
        {
          servers: [
            { name: 'first', command: 'node', transport: 'stdio', env: { TOKEN: secretValue } },
            { name: 'second', command: 'python', transport: 'stdio', env: { TOKEN: secretValue } },
          ],
        },
        null,
        2
      ).slice(0, -1);
      fs.writeFileSync(configFile, malformedBytes, 'utf-8');
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const actualIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      (mcpIntegration.addMCPServer as jest.Mock).mockImplementation((...args: any[]) =>
        actualIntegration.addMCPServer(args[0], args[1])
      );

      try {
        await mcpCommands.mcpAddCommand('third', 'node server.js');

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain('MCP configuration could not be read; no changes were saved.');
        expect(diagnostics).not.toContain(secretValue);
        expect(processExitSpy).toHaveBeenCalledWith(1);
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(malformedBytes);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });
  });

  describe('mcpRemoveCommand', () => {
    it('should remove MCP server configuration', async () => {
      (mcpIntegration.removeMCPServer as jest.Mock).mockImplementation();

      await mcpCommands.mcpRemoveCommand('test-server');

      expect(mcpIntegration.removeMCPServer).toHaveBeenCalledWith('test-server');
      expect(consoleLogSpy).toHaveBeenCalledWith(expect.stringContaining('Removed MCP server'));
    });

    it('should handle remove errors', async () => {
      (mcpIntegration.removeMCPServer as jest.Mock).mockImplementation(() => {
        throw new Error('Server not found');
      });

      await mcpCommands.mcpRemoveCommand('non-existent');

      expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('Error removing MCP server'));
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('exits nonzero with the safe recovery message when configuration cannot be read', async () => {
      (mcpIntegration.removeMCPServer as jest.Mock).mockImplementation(() => {
        throw new Error('MCP configuration could not be read; no changes were saved.');
      });

      await mcpCommands.mcpRemoveCommand('server-with-secret-settings');

      const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
      expect(diagnostics).toContain('MCP configuration could not be read; no changes were saved.');
      expect(diagnostics).not.toContain('server-with-secret-settings');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });

    it('preserves malformed configuration through the real remove path and exits nonzero', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-remove-invalid-'));
      const configDir = path.join(repoRoot, '.augment', 'mcp');
      fs.mkdirSync(configDir, { recursive: true });
      const configFile = path.join(configDir, 'servers.json');
      const secretValue = 'configured-server-secret';
      const malformedBytes = JSON.stringify(
        {
          servers: [
            { name: 'first', command: 'node', transport: 'stdio', env: { TOKEN: secretValue } },
            { name: 'second', command: 'python', transport: 'stdio', env: { TOKEN: secretValue } },
          ],
        },
        null,
        2
      ).slice(0, -1);
      fs.writeFileSync(configFile, malformedBytes, 'utf-8');
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const actualIntegration = jest.requireActual('../../utils/mcp-integration') as typeof mcpIntegration;
      (mcpIntegration.removeMCPServer as jest.Mock).mockImplementation((...args: any[]) =>
        actualIntegration.removeMCPServer(args[0], args[1])
      );

      try {
        await mcpCommands.mcpRemoveCommand('first');

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain('MCP configuration could not be read; no changes were saved.');
        expect(diagnostics).not.toContain(secretValue);
        expect(processExitSpy).toHaveBeenCalledWith(1);
        expect(fs.readFileSync(configFile, 'utf-8')).toBe(malformedBytes);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });
  });

  describe('mcpExecCommand', () => {
    it('should execute MCP tool', async () => {
      const mockResult = { success: true, data: 'result' };
      (mcpIntegration.executeMCPCommand as jest.Mock).mockResolvedValue(mockResult);

      await mcpCommands.mcpExecCommand('test-server', 'test-tool', { args: '{"token": "private-value"}' });

      expect(mcpIntegration.executeMCPCommand).toHaveBeenCalledWith(
        'test-server',
        'test-tool',
        { token: 'private-value' }
      );
      expect(consoleLogSpy).toHaveBeenCalled();
      expect(consoleLogSpy.mock.calls.map(([value]) => String(value)).join('\n')).not.toContain('private-value');
    });

    it('reports malformed JSON arguments without echoing request content', async () => {
      const sensitiveInput = '{"token":"private-value", broken';

      await mcpCommands.mcpExecCommand('test-server', 'test-tool', { args: sensitiveInput });

      expect(mcpIntegration.executeMCPCommand).not.toHaveBeenCalled();
      const output = consoleErrorSpy.mock.calls.map(([value]) => String(value)).join('\n');
      expect(output).toContain('MCP tool arguments must be valid JSON.');
      expect(output).not.toContain('private-value');
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });
  });

  describe('mcpDiscoverCommand', () => {
    it('should surface discovery errors clearly', async () => {
      (mcpIntegration.discoverMCPTools as jest.Mock).mockRejectedValue(
        new Error('MCP HTTP request failed (ECONNREFUSED).')
      );

      await mcpCommands.mcpDiscoverCommand('legacy-server');

      expect(mcpIntegration.discoverMCPTools).toHaveBeenCalledWith('legacy-server');
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining('Error discovering tools: MCP HTTP request failed (ECONNREFUSED).')
      );
      expect(processExitSpy).toHaveBeenCalledWith(1);
    });
  });

  describe('mcpWrapCommand', () => {
    it('writes the wrapper under skills/<category>/<skillId>.md', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const skillsDir = path.join(repoRoot, 'skills', 'retrieval');
      const outputPath = path.join(skillsDir, 'github-search.md');

      (mcpIntegration.resolveMCPWrapperTarget as jest.Mock).mockReturnValue({
        category: 'retrieval',
        skillId: 'github-search',
        skillsDir,
        outputPath
      });
      (mcpIntegration.generateMCPSkillWrapper as jest.Mock).mockReturnValue('generated wrapper');

      try {
        await mcpCommands.mcpWrapCommand('github-mcp', 'search-repos', 'github-search', {
          category: 'retrieval'
        });

        expect(mcpIntegration.resolveMCPWrapperTarget).toHaveBeenCalledWith(
          'retrieval',
          'github-search',
          repoRoot
        );
        expect(mcpIntegration.generateMCPSkillWrapper).toHaveBeenCalledWith(
          'github-mcp',
          'search-repos',
          'github-search',
          'retrieval'
        );
        expect(fs.existsSync(outputPath)).toBe(true);
        expect(fs.readFileSync(outputPath, 'utf-8')).toBe('generated wrapper');
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('rejects unsafe wrapper names before writing anything', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const skillsDir = path.join(repoRoot, 'skills', 'integration');
      const escapedFile = path.join(repoRoot, 'skills', 'escape.md');

      (mcpIntegration.resolveMCPWrapperTarget as jest.Mock).mockImplementation(() => {
        throw new Error(
          'Invalid MCP wrapper skill id: "../../escape" must be a simple slug without path separators or whitespace'
        );
      });

      try {
        await mcpCommands.mcpWrapCommand('github-mcp', 'search-repos', '../../escape', {
          category: 'integration'
        });

        expect(mcpIntegration.generateMCPSkillWrapper).not.toHaveBeenCalled();
        expect(fs.existsSync(skillsDir)).toBe(false);
        expect(fs.existsSync(escapedFile)).toBe(false);
        expect(consoleErrorSpy).toHaveBeenCalledWith(
          expect.stringContaining('Error generating skill wrapper:')
        );
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('materializes a wrapper, discovers it, and dispatches its parsed command to MCP', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-integration-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const serverName = 'agent, [prod] `north`';
      const toolName = 'search "items" && | namespace/query';
      writeMCPServerConfig(repoRoot, serverName);
      const realMCPIntegration = useRealMCPCommandHelpers();
      const realSkillSystem = jest.requireActual('../../utils/skill-system') as typeof import('../../utils/skill-system');
      (mcpIntegration.executeMCPCommand as jest.Mock).mockResolvedValue({ ok: true });

      try {
        await mcpCommands.mcpWrapCommand(serverName, toolName, 'safe-wrapper');

        const target = realMCPIntegration.resolveMCPWrapperTarget(
          'integration',
          'safe-wrapper',
          repoRoot
        );
        const discovered = realSkillSystem.discoverSkills(repoRoot).find(
          skill => skill.metadata.id === 'safe-wrapper'
        );
        expect(discovered).toBeDefined();
        expect(realSkillSystem.validateSkillMetadata(discovered!.metadata).valid).toBe(true);

        const parsed = realSkillSystem.parseSkillCliCommand(discovered!.metadata.cliCommand as string);
        expect(parsed).toEqual({
          command: 'augx',
          args: ['mcp', 'exec', serverName, toolName],
        });
        expect(discovered!.filePath).toBe(target.outputPath);

        await mcpCommands.mcpExecCommand(parsed.args[2], parsed.args[3], {
          args: JSON.stringify({ query: 'literal && |' }),
          json: true,
        });

        expect(mcpIntegration.executeMCPCommand).toHaveBeenCalledTimes(1);
        expect(mcpIntegration.executeMCPCommand).toHaveBeenCalledWith(
          serverName,
          toolName,
          { query: 'literal && |' }
        );
        expect(processExitSpy).not.toHaveBeenCalled();
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('rejects multiline identifiers before creating a skill directory', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-invalid-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const serverName = 'safe-server';
      writeMCPServerConfig(repoRoot, serverName);
      useRealMCPCommandHelpers();
      const skillsDir = path.join(repoRoot, 'skills');

      try {
        await mcpCommands.mcpWrapCommand(serverName, 'lookup\npriority: critical', 'safe-wrapper');

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain(
          'Wrapper not created: server or tool name cannot be represented safely.'
        );
        expect(diagnostics).not.toContain('priority: critical');
        expect(fs.existsSync(skillsDir)).toBe(false);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('leaves an existing skill byte-identical when the target conflicts', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-conflict-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const serverName = 'safe-server';
      writeMCPServerConfig(repoRoot, serverName);
      useRealMCPCommandHelpers();
      const skillsDir = path.join(repoRoot, 'skills', 'integration');
      const outputPath = path.join(skillsDir, 'safe-wrapper.md');
      const existingBytes = 'User-authored skill that must remain untouched.\n';
      fs.mkdirSync(skillsDir, { recursive: true });
      fs.writeFileSync(outputPath, existingBytes, 'utf-8');

      try {
        await mcpCommands.mcpWrapCommand(serverName, 'lookup', 'safe-wrapper');

        expect(fs.readFileSync(outputPath, 'utf-8')).toBe(existingBytes);
        expect(consoleErrorSpy).toHaveBeenCalledWith(
          expect.stringContaining('Wrapper not created: skill already exists.')
        );
        expect(fs.readdirSync(skillsDir)).toEqual(['safe-wrapper.md']);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('sanitizes publication failures and removes only its temporary wrapper', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-write-failure-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const serverName = 'safe-server';
      writeMCPServerConfig(repoRoot, serverName);
      useRealMCPCommandHelpers();
      const skillsDir = path.join(repoRoot, 'skills', 'integration');
      const untouchedPath = path.join(skillsDir, 'user-authored.md');
      const untouchedBytes = 'Keep this separate skill unchanged.\n';
      fs.mkdirSync(skillsDir, { recursive: true });
      fs.writeFileSync(untouchedPath, untouchedBytes, 'utf-8');
      const nativeFs = require('fs') as typeof fs;
      const originalLinkSync = nativeFs.linkSync;
      nativeFs.linkSync = (() => {
        throw Object.assign(new Error('private path /sensitive'), { code: 'EACCES' });
      }) as typeof fs.linkSync;

      try {
        await mcpCommands.mcpWrapCommand(serverName, 'lookup', 'safe-wrapper');

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain(
          'Wrapper not created: skill could not be saved safely.'
        );
        expect(diagnostics).not.toContain('/sensitive');
        expect(fs.existsSync(path.join(skillsDir, 'safe-wrapper.md'))).toBe(false);
        expect(fs.readFileSync(untouchedPath, 'utf-8')).toBe(untouchedBytes);
        expect(fs.readdirSync(skillsDir)).toEqual(['user-authored.md']);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        nativeFs.linkSync = originalLinkSync;
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });

    it('removes a partial temporary file after an unexpected write failure', async () => {
      const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-wrap-temp-write-failure-'));
      const cwdSpy = jest.spyOn(process, 'cwd').mockReturnValue(repoRoot);
      const serverName = 'safe-server';
      writeMCPServerConfig(repoRoot, serverName);
      useRealMCPCommandHelpers();
      const skillsDir = path.join(repoRoot, 'skills', 'integration');
      const untouchedPath = path.join(skillsDir, 'user-authored.md');
      const untouchedBytes = 'Preserve this existing skill.\n';
      fs.mkdirSync(skillsDir, { recursive: true });
      fs.writeFileSync(untouchedPath, untouchedBytes, 'utf-8');
      const nativeFs = require('fs') as typeof fs;
      const originalWriteFileSync = nativeFs.writeFileSync;
      nativeFs.writeFileSync = ((filePath: any, data: any, ...args: any[]) => {
        if (
          typeof filePath === 'string' &&
          filePath.includes('.augx-mcp-wrapper-') &&
          filePath.endsWith('wrapper.md')
        ) {
          originalWriteFileSync(filePath, 'partial wrapper', 'utf-8');
          throw Object.assign(new Error('private path /sensitive'), { code: 'EIO' });
        }

        return originalWriteFileSync(filePath, data, ...args);
      }) as typeof fs.writeFileSync;

      try {
        await mcpCommands.mcpWrapCommand(serverName, 'lookup', 'safe-wrapper');

        const diagnostics = consoleErrorSpy.mock.calls.map(([message]) => String(message)).join('\n');
        expect(diagnostics).toContain(
          'Wrapper not created: skill could not be saved safely.'
        );
        expect(diagnostics).not.toContain('/sensitive');
        expect(fs.existsSync(path.join(skillsDir, 'safe-wrapper.md'))).toBe(false);
        expect(fs.readFileSync(untouchedPath, 'utf-8')).toBe(untouchedBytes);
        expect(fs.readdirSync(skillsDir)).toEqual(['user-authored.md']);
        expect(processExitSpy).toHaveBeenCalledWith(1);
      } finally {
        nativeFs.writeFileSync = originalWriteFileSync;
        cwdSpy.mockRestore();
        fs.rmSync(repoRoot, { recursive: true, force: true });
      }
    });
  });
});

