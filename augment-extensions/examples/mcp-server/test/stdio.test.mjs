import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const execFileAsync = promisify(execFile);
const moduleRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientPath = path.join(moduleRoot, 'examples', 'client-stdio.mjs');

function safeTestEnvironment() {
  const safeNames = ['PATH', 'SYSTEMROOT', 'WINDIR', 'TEMP', 'TMP', 'HOME', 'USERPROFILE'];
  const env = {};
  for (const name of safeNames) {
    if (typeof process.env[name] === 'string') env[name] = process.env[name];
  }
  return env;
}

test('stdio client uses a local child, exercises capabilities, and closes it', async () => {
  const result = await execFileAsync(process.execPath, [clientPath], {
    cwd: moduleRoot,
    env: safeTestEnvironment(),
    shell: false,
    windowsHide: true,
    timeout: 20_000,
    maxBuffer: 64 * 1024
  });

  const output = JSON.parse(result.stdout);
  assert.equal(output.greeting, 'Hello, Ada.');
  assert.match(output.resource, /Synthetic alpha/);
  assert.match(output.prompt, /Streamable HTTP/);
  assert.match(result.stderr, /MCP example ready on stdio/);
  assert.doesNotMatch(result.stdout + result.stderr, /MCP_BEARER_TOKEN|synthetic-token/);
});

test('stdio client closes its child after a protocol error', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [path.join(moduleRoot, 'examples', 'server.mjs')],
    env: safeTestEnvironment(),
    maxBufferSize: 64 * 1024,
    stderr: 'inherit'
  });
  const client = new Client({ name: 'augx-stdio-cleanup-test', version: '1.0.0' });

  try {
    await client.connect(transport);
    assert.ok(transport.pid);
    await assert.rejects(client.readResource({ uri: 'file:///private/data' }), /Resource not found/);
  } finally {
    await client.close();
  }

  assert.equal(transport.pid, null);
});
