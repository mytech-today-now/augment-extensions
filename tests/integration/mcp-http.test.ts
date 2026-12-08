import * as fs from 'fs';
import * as http from 'http';
import * as os from 'os';
import * as path from 'path';
import { execFile } from 'child_process';
import { AddressInfo } from 'net';
import { promisify } from 'util';
import * as processUtils from '../../cli/src/utils/process';
import {
  addMCPServer,
  discoverMCPTools,
  executeMCPCommand,
  generateMCPSkillWrapper,
} from '../../cli/src/utils/mcp-integration';
import { parseSkillCliCommand, parseSkillContent } from '../../cli/src/utils/skill-system';

interface FixtureRequest {
  request: http.IncomingMessage;
  body: Record<string, any>;
  response: http.ServerResponse;
}

type FixtureHandler = (fixture: FixtureRequest) => void;

const fixtureServers: http.Server[] = [];
const fixtureRoots: string[] = [];
const execFileAsync = promisify(execFile);
const CLI_PATH = path.resolve(__dirname, '../../cli/dist/cli.js');

function createRepoRoot(): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-mcp-http-'));
  fixtureRoots.push(root);
  return root;
}

async function createHTTPFixture(handler: FixtureHandler): Promise<{ url: string; server: http.Server }> {
  const server = http.createServer((request, response) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer | string) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    request.on('end', () => {
      let body: Record<string, any> = {};
      if (chunks.length > 0) {
        try {
          body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        } catch {
          body = {};
        }
      }
      handler({ request, body, response });
    });
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve());
  });
  fixtureServers.push(server);
  const address = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${address.port}/mcp`, server };
}

function jsonResponse(response: http.ServerResponse, status: number, value: unknown): void {
  response.writeHead(status, { 'content-type': 'application/json' });
  response.end(JSON.stringify(value));
}

function rpcResponse(id: number, result: unknown): Record<string, unknown> {
  return { jsonrpc: '2.0', id, result };
}

function toolListResult(): Record<string, unknown> {
  return {
    tools: [{
      name: 'echo',
      description: 'Return a short result',
      inputSchema: {
        type: 'object',
        properties: {
          label: { type: 'string', 'x-mcp-header': 'Label' },
          count: { type: 'integer', 'x-mcp-header': 'Count' },
        },
      },
    }],
  };
}

function registerHTTPServer(repoRoot: string, url: string): void {
  addMCPServer({ name: 'remote', transport: 'http', url }, repoRoot);
}

async function runCLI(repoRoot: string, ...args: string[]): Promise<string> {
  const result = await execFileAsync(process.execPath, [CLI_PATH, ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
    timeout: 5000,
    windowsHide: true,
  });
  return result.stdout;
}

afterEach(async () => {
  for (const server of fixtureServers.splice(0)) {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
  for (const root of fixtureRoots.splice(0)) {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

describe('MCP Streamable HTTP transport', () => {
  it('uses current per-request metadata, proper tools/call params, and safe mapped headers without spawning', async () => {
    const received: Array<{ headers: http.IncomingHttpHeaders; body: Record<string, any> }> = [];
    const fixture = await createHTTPFixture(({ request, body, response }) => {
      received.push({ headers: request.headers, body });
      if (body.method === 'tools/list') {
        jsonResponse(response, 200, rpcResponse(body.id, toolListResult()));
      } else {
        jsonResponse(response, 200, rpcResponse(body.id, { content: [{ type: 'text', text: 'done' }] }));
      }
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);
    const spawnSpy = vi.spyOn(processUtils, 'spawnCommand');

    try {
      await expect(discoverMCPTools('remote', repoRoot)).resolves.toEqual([
        expect.objectContaining({ name: 'echo', description: 'Return a short result' }),
      ]);
      await expect(executeMCPCommand('remote', 'echo', {
        label: 'Hello, 世界',
        count: 7,
      }, repoRoot)).resolves.toEqual({ content: [{ type: 'text', text: 'done' }] });

      expect(received).toHaveLength(3);
      for (const item of received) {
        expect(item.headers.accept).toBe('application/json, text/event-stream');
        expect(item.headers['mcp-protocol-version']).toBe('2026-07-28');
        expect(item.headers['mcp-method']).toBe(item.body.method);
        expect(item.body.params._meta['io.modelcontextprotocol/protocolVersion']).toBe('2026-07-28');
        expect(item.body.params._meta['io.modelcontextprotocol/clientInfo']).toEqual({
          name: 'Augx',
          version: expect.any(String),
        });
      }

      const call = received.find((item) => item.body.method === 'tools/call');
      expect(call?.body.params).toMatchObject({
        name: 'echo',
        arguments: { label: 'Hello, 世界', count: 7 },
      });
      expect(call?.headers['mcp-name']).toBe('echo');
      expect(call?.headers['mcp-param-label']).toBe('=?base64?SGVsbG8sIOS4lueVjA==?=');
      expect(call?.headers['mcp-param-count']).toBe('7');
      expect(spawnSpy).not.toHaveBeenCalled();
    } finally {
      spawnSpy.mockRestore();
    }
  });

  it('runs HTTP add, list, discover, execute, and remove through the built public CLI', async () => {
    const receivedMethods: string[] = [];
    const fixture = await createHTTPFixture(({ body, response }) => {
      receivedMethods.push(body.method);
      if (body.method === 'tools/list') {
        jsonResponse(response, 200, rpcResponse(body.id, toolListResult()));
      } else {
        jsonResponse(response, 200, rpcResponse(body.id, {
          content: [{ type: 'text', text: body.params.arguments.label }],
        }));
      }
    });
    const repoRoot = createRepoRoot();
    const configDir = path.join(repoRoot, '.augment', 'mcp');
    fs.mkdirSync(configDir, { recursive: true });
    fs.writeFileSync(path.join(configDir, 'servers.json'), JSON.stringify({
      settings: { preserve: true },
      servers: [
        { name: 'existing', command: 'node', transport: 'stdio' },
        { name: 'existing-python', command: 'python', transport: 'stdio' },
      ],
    }, null, 2), 'utf8');
    const urlWithQuery = `${fixture.url}?region=private-value`;

    const addOutput = await runCLI(
      repoRoot,
      'mcp', 'add', 'remote', '--transport', 'http', '--url', urlWithQuery
    );
    expect(addOutput).toContain('Added MCP server: remote');

    const listed = JSON.parse(await runCLI(repoRoot, 'mcp', 'list', '--json'));
    expect(listed).toEqual([
      { name: 'existing', transport: 'stdio' },
      { name: 'existing-python', transport: 'stdio' },
      { name: 'remote', transport: 'http', url: fixture.url },
    ]);

    const discovered = JSON.parse(await runCLI(repoRoot, 'mcp', 'discover', 'remote', '--json'));
    expect(discovered[0]).toMatchObject({ name: 'echo', description: 'Return a short result' });

    const execution = JSON.parse(await runCLI(
      repoRoot,
      'mcp', 'exec', 'remote', 'echo', '--args', '{"label":"from-cli"}', '--json'
    ));
    expect(execution).toEqual({ content: [{ type: 'text', text: 'from-cli' }] });
    expect(receivedMethods).toEqual(['tools/list', 'tools/list', 'tools/call']);

    await runCLI(repoRoot, 'mcp', 'remove', 'remote');
    const saved = JSON.parse(fs.readFileSync(path.join(configDir, 'servers.json'), 'utf8'));
    expect(saved).toEqual({
      settings: { preserve: true },
      servers: [
        { name: 'existing', command: 'node', transport: 'stdio' },
        { name: 'existing-python', command: 'python', transport: 'stdio' },
      ],
    });
  }, 15000);

  it('parses a chunked SSE response and ignores comments and notification events', async () => {
    const fixture = await createHTTPFixture(({ body, response }) => {
      response.writeHead(200, { 'content-type': 'text/event-stream' });
      response.write(': heartbeat\r\n\r\n');
      response.write('data: {"jsonrpc":"2.0","method":"notifications/progress"}\r\n\r\n');
      response.write('data: {"jsonrpc":"2.0",\n');
      response.end(`data: "id":${body.id},"result":{"tools":[]}}\n\n`);
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).resolves.toEqual([]);
  });

  it('follows tools/list pagination until the server omits nextCursor', async () => {
    const cursors: unknown[] = [];
    const fixture = await createHTTPFixture(({ body, response }) => {
      cursors.push(body.params.cursor);
      const tools = body.params.cursor === undefined
        ? [{ name: 'first', inputSchema: { type: 'object' } }]
        : [{ name: 'second', inputSchema: { type: 'object' } }];
      const result = body.params.cursor === undefined
        ? { tools, nextCursor: 'page-2' }
        : { tools };
      jsonResponse(response, 200, rpcResponse(body.id, result));
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    const tools = await discoverMCPTools('remote', repoRoot);
    expect(tools.map((tool) => tool.name)).toEqual(['first', 'second']);
    expect(cursors).toEqual([undefined, 'page-2']);
  });

  it.each([
    ['unsupported content type', 'text/plain', 'not json', 'unsupported content type'],
    ['invalid JSON', 'application/json', 'not json', 'invalid JSON'],
    ['invalid SSE data', 'text/event-stream', 'data: not-json\n\n', 'invalid JSON in an SSE event'],
  ])('rejects %s responses with a safe protocol error', async (_label, contentType, body, expectedMessage) => {
    const fixture = await createHTTPFixture(({ response }) => {
      response.writeHead(200, { 'content-type': contentType });
      response.end(body);
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow(expectedMessage);
  });

  it('excludes malformed x-mcp-header tool schemas from discovery', async () => {
    let toolCalls = 0;
    const fixture = await createHTTPFixture(({ body, response }) => {
      if (body.method === 'tools/call') {
        toolCalls += 1;
      }
      jsonResponse(response, 200, rpcResponse(body.id, {
        tools: [
          {
            name: 'valid',
            inputSchema: { type: 'object', properties: { id: { type: 'integer', 'x-mcp-header': 'Id' } } },
          },
          {
            name: 'array-annotation',
            inputSchema: {
              type: 'object',
              properties: { values: { type: 'array', items: { type: 'string', 'x-mcp-header': 'Value' } } },
            },
          },
          {
            name: 'duplicate-annotation',
            inputSchema: {
              type: 'object',
              properties: { first: { type: 'string', 'x-mcp-header': 'ID' }, second: { type: 'boolean', 'x-mcp-header': 'id' } },
            },
          },
        ],
      }));
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).resolves.toEqual([
      expect.objectContaining({ name: 'valid' }),
    ]);
    await expect(executeMCPCommand('remote', 'array-annotation', { values: ['unsafe'] }, repoRoot))
      .rejects.toThrow('not available or has an invalid schema');
    expect(toolCalls).toBe(0);
  });

  it('falls back from an unrecognized modern 400 to the legacy session flow, recovers one expired session, then deletes it', async () => {
    const requests: Array<{ method: string; headers: http.IncomingHttpHeaders; body: Record<string, any> }> = [];
    let sessionNumber = 0;
    let listNumber = 0;
    const fixture = await createHTTPFixture(({ request, body, response }) => {
      requests.push({ method: request.method || '', headers: request.headers, body });

      if (request.method === 'DELETE') {
        response.writeHead(200);
        response.end();
        return;
      }
      if (body.method === 'tools/list' && request.headers['mcp-protocol-version'] === '2026-07-28') {
        response.writeHead(400, { 'content-type': 'text/plain' });
        response.end('legacy endpoint');
        return;
      }
      if (body.method === 'initialize') {
        sessionNumber += 1;
        response.setHeader('Mcp-Session-Id', `session-${sessionNumber}`);
        jsonResponse(response, 200, rpcResponse(body.id, {
          protocolVersion: '2025-11-25',
          capabilities: { tools: {} },
          serverInfo: { name: 'fixture', version: '1' },
        }));
        return;
      }
      if (body.method === 'notifications/initialized') {
        response.writeHead(202);
        response.end();
        return;
      }
      if (body.method === 'tools/list') {
        listNumber += 1;
        if (listNumber === 1) {
          jsonResponse(response, 404, {
            jsonrpc: '2.0', id: body.id, error: { code: -32000, message: 'session expired' },
          });
        } else {
          jsonResponse(response, 200, rpcResponse(body.id, { tools: [] }));
        }
        return;
      }
      response.writeHead(500);
      response.end();
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).resolves.toEqual([]);

    expect(sessionNumber).toBe(2);
    expect(listNumber).toBe(2);
    const modernRequest = requests[0];
    expect(modernRequest.headers['mcp-protocol-version']).toBe('2026-07-28');
    expect(requests.filter((item) => item.body.method === 'initialize')).toHaveLength(2);
    const legacyListRequests = requests.filter((item) => item.body.method === 'tools/list' && item.headers['mcp-session-id']);
    expect(legacyListRequests.map((item) => item.headers['mcp-session-id'])).toEqual(['session-1', 'session-2']);
    expect(requests.filter((item) => item.body.method === 'notifications/initialized')).toHaveLength(2);
    expect(requests.at(-1)?.method).toBe('DELETE');
    expect(requests.at(-1)?.headers['mcp-session-id']).toBe('session-2');
  });

  it('does not downgrade a recognized modern header mismatch to legacy initialization', async () => {
    let initializeRequests = 0;
    const fixture = await createHTTPFixture(({ body, response }) => {
      if (body.method === 'initialize') {
        initializeRequests += 1;
      }
      jsonResponse(response, 400, {
        jsonrpc: '2.0',
        id: body.id,
        error: { code: -32020, message: 'header mismatch' },
      });
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow('protocol error -32020');
    expect(initializeRequests).toBe(0);
  });

  it('uses an advertised legacy protocol version when the server rejects the current version', async () => {
    let initializeRequests = 0;
    const fixture = await createHTTPFixture(({ request, body, response }) => {
      if (body.method === 'tools/list' && request.headers['mcp-protocol-version'] === '2026-07-28') {
        jsonResponse(response, 400, {
          jsonrpc: '2.0',
          id: body.id,
          error: {
            code: -32022,
            message: 'unsupported protocol version',
            data: { supported: ['2025-11-25'], requested: '2026-07-28' },
          },
        });
      } else if (body.method === 'initialize') {
        initializeRequests += 1;
        jsonResponse(response, 200, rpcResponse(body.id, {
          protocolVersion: '2025-11-25',
          capabilities: { tools: {} },
          serverInfo: { name: 'fixture', version: '1' },
        }));
      } else if (body.method === 'notifications/initialized') {
        response.writeHead(202);
        response.end();
      } else {
        jsonResponse(response, 200, rpcResponse(body.id, { tools: [] }));
      }
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).resolves.toEqual([]);
    expect(initializeRequests).toBe(1);
  });

  it('rejects a response with a mismatched JSON-RPC ID', async () => {
    const fixture = await createHTTPFixture(({ body, response }) => {
      jsonResponse(response, 200, rpcResponse(body.id + 1, { tools: [] }));
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow('mismatched JSON-RPC response ID');
  });

  it.each(['non-numeric error code', 'both result and error'])('rejects malformed JSON-RPC errors with %s', async (shape) => {
    const fixture = await createHTTPFixture(({ body, response }) => {
      const rpcResponse = shape === 'non-numeric error code'
        ? { jsonrpc: '2.0', id: body.id, error: { code: '-32000', message: 'invalid error' } }
        : { jsonrpc: '2.0', id: body.id, result: {}, error: { code: -32000, message: 'invalid error' } };
      jsonResponse(response, 200, rpcResponse);
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow('malformed JSON-RPC error');
  });

  it('rejects non-object HTTP tool arguments before making a request', async () => {
    let requestCount = 0;
    const fixture = await createHTTPFixture(() => {
      requestCount += 1;
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);

    await expect(executeMCPCommand('remote', 'echo', 'invalid', repoRoot)).rejects.toThrow('arguments must be a JSON object');
    expect(requestCount).toBe(0);
  });

  it('refuses redirects and does not send the request to the redirect target', async () => {
    let targetRequests = 0;
    const target = await createHTTPFixture((_fixture) => {
      targetRequests += 1;
    });
    const redirect = await createHTTPFixture(({ response }) => {
      response.writeHead(302, { location: target.url });
      response.end();
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, redirect.url);

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow('redirected');
    expect(targetRequests).toBe(0);
  });

  it('reports a closed endpoint without exposing request or endpoint data', async () => {
    const fixture = await createHTTPFixture(() => undefined);
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);
    const fixtureIndex = fixtureServers.indexOf(fixture.server);
    if (fixtureIndex >= 0) {
      fixtureServers.splice(fixtureIndex, 1);
    }
    await new Promise<void>((resolve) => fixture.server.close(() => resolve()));

    await expect(discoverMCPTools('remote', repoRoot)).rejects.toThrow(/MCP HTTP request failed/);
  });

  it('cancels a pending HTTP request when its AbortSignal is aborted', async () => {
    const fixture = await createHTTPFixture(() => {
      // Keep the response open until the client closes the request.
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);
    const controller = new AbortController();
    const pending = discoverMCPTools('remote', repoRoot, { signal: controller.signal });
    setTimeout(() => controller.abort(), 20);

    await expect(pending).rejects.toThrow('cancelled');
  });

  it('enforces request timeouts and response size limits', async () => {
    const slowFixture = await createHTTPFixture(() => {
      // Keep the response open until the request timeout closes it.
    });
    const slowRoot = createRepoRoot();
    registerHTTPServer(slowRoot, slowFixture.url);
    await expect(discoverMCPTools('remote', slowRoot, { timeoutMs: 25 })).rejects.toThrow('timed out');

    const largeFixture = await createHTTPFixture(({ body, response }) => {
      jsonResponse(response, 200, rpcResponse(body.id, { tools: [], padding: 'x'.repeat(500) }));
    });
    const largeRoot = createRepoRoot();
    registerHTTPServer(largeRoot, largeFixture.url);
    await expect(discoverMCPTools('remote', largeRoot, { outputLimitChars: 128 })).rejects.toThrow('response exceeded');
  });

  it('keeps query parameters out of generated HTTP wrapper content', () => {
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, 'https://mcp.example.test/tools?region=private-value');

    const wrapper = generateMCPSkillWrapper('remote', 'echo', 'remote-echo', 'integration', repoRoot);

    expect(wrapper).toContain('augx mcp exec');
    expect(wrapper).toContain('**Endpoint**: `https://mcp.example.test/tools`');
    expect(wrapper).not.toContain('private-value');
  });

  it('dispatches a generated HTTP wrapper through the public MCP execution API', async () => {
    const fixture = await createHTTPFixture(({ body, response }) => {
      if (body.method === 'tools/list') {
        jsonResponse(response, 200, rpcResponse(body.id, toolListResult()));
      } else {
        jsonResponse(response, 200, rpcResponse(body.id, {
          content: [{ type: 'text', text: body.params.arguments.label }],
        }));
      }
    });
    const repoRoot = createRepoRoot();
    registerHTTPServer(repoRoot, fixture.url);
    const wrapper = generateMCPSkillWrapper('remote', 'echo', 'remote-echo', 'integration', repoRoot);
    const parsedSkill = parseSkillContent(wrapper);
    const command = parseSkillCliCommand(parsedSkill.metadata.cliCommand as string);

    expect(command).toEqual({ command: 'augx', args: ['mcp', 'exec', 'remote', 'echo'] });
    await expect(executeMCPCommand(command.args[2], command.args[3], { label: 'through-wrapper' }, repoRoot))
      .resolves.toEqual({ content: [{ type: 'text', text: 'through-wrapper' }] });
  });
});
