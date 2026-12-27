import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  createBoundedFetch,
  DEFAULT_MCP_URL,
  displayText,
  MAX_RESPONSE_BYTES,
  readRemoteConfig
} from '../examples/remote-client-safety.mjs';

const moduleRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('remote configuration defaults to HTTPS and accepts an explicit bearer token', () => {
  const defaults = readRemoteConfig({});
  assert.equal(defaults.endpoint.href, DEFAULT_MCP_URL);
  assert.equal(defaults.endpoint.protocol, 'https:');
  assert.equal(defaults.token, undefined);

  const config = readRemoteConfig({
    MCP_URL: 'https://mcp.example.test/mcp',
    MCP_BEARER_TOKEN: 'synthetic-token'
  });
  assert.equal(config.endpoint.href, 'https://mcp.example.test/mcp');
  assert.equal(config.token, 'synthetic-token');
});

test('remote configuration permits only explicit loopback HTTP development endpoints', () => {
  assert.equal(readRemoteConfig({ MCP_URL: 'http://127.0.0.1:3000/mcp' }).endpoint.hostname, '127.0.0.1');
  assert.equal(readRemoteConfig({ MCP_URL: 'http://localhost:3000/mcp' }).endpoint.hostname, 'localhost');
  assert.throws(() => readRemoteConfig({ MCP_URL: 'http://mcp.example.test/mcp' }), /HTTPS, or loopback HTTP/);
});

test('remote configuration rejects malformed and credential-bearing endpoints without echoing values', () => {
  const secretUrl = 'https://user:secret@mcp.example.test/mcp?token=private';
  for (const MCP_URL of [
    'not a URL',
    'file:///tmp/mcp',
    secretUrl,
    'https://mcp.example.test/mcp#secret',
    'https://mcp.example.test/mcp?',
    'https://mcp.example.test/mcp#'
  ]) {
    assert.throws(() => readRemoteConfig({ MCP_URL }), error => {
      assert.doesNotMatch(error.message, /secret|private|user/);
      return true;
    });
  }
  for (const MCP_BEARER_TOKEN of ['line1\r\nline2', 'has space', 'has\u0000control', 'x'.repeat(4097)]) {
    assert.throws(() => readRemoteConfig({ MCP_BEARER_TOKEN }), /printable ASCII/);
  }
});

test('remote client loads the SDK transport and rejects an unsafe URL before network access', () => {
  const env = {};
  for (const name of ['PATH', 'SYSTEMROOT', 'WINDIR', 'TEMP', 'TMP', 'HOME', 'USERPROFILE']) {
    if (typeof process.env[name] === 'string') env[name] = process.env[name];
  }
  env.MCP_URL = 'file:///private/data';
  env.MCP_BEARER_TOKEN = 'synthetic-test-secret';

  const result = spawnSync(process.execPath, [path.join(moduleRoot, 'examples', 'client-streamable-http.mjs')], {
    cwd: moduleRoot,
    env,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 10_000,
    maxBuffer: 64 * 1024
  });

  assert.equal(result.status, 1, result.error?.message || result.stderr);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /Remote MCP example failed/);
  assert.doesNotMatch(result.stderr, /synthetic-test-secret|private\/data/);
});

test('display text strips terminal control characters and enforces a character cap', () => {
  assert.equal(displayText('safe\u001b[31m red\u001b[0m\u0000'), 'safe [31m red [0m ');
  assert.equal(displayText('abcdef', 3), 'abc');
  assert.equal(displayText({ text: 'private' }), '');
  assert.throws(() => displayText('text', 0), /display text limit/);
});

test('bounded fetch accepts a response within its byte cap', async () => {
  const boundedFetch = createBoundedFetch({
    baseFetch: async () => new Response('small'),
    maxResponseBytes: 8
  });
  const response = await boundedFetch('https://example.invalid/mcp');
  assert.equal(await response.text(), 'small');
});

test('bounded fetch rejects declared and streamed response bodies over the limit', async () => {
  const declaredFetch = createBoundedFetch({
    baseFetch: async () => new Response('large', { headers: { 'content-length': '100' } }),
    maxResponseBytes: 4
  });
  await assert.rejects(declaredFetch('https://example.invalid/mcp'), /size limit/);

  const streamedFetch = createBoundedFetch({
    baseFetch: async () => new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('123'));
        controller.enqueue(new TextEncoder().encode('456'));
        controller.close();
      }
    })),
    maxResponseBytes: 5
  });
  const response = await streamedFetch('https://example.invalid/mcp');
  await assert.rejects(response.text(), /size limit/);
});

test('bounded fetch applies a deadline and propagates caller cancellation', async () => {
  const pendingFetch = (_input, init) => new Promise((_resolve, reject) => {
    init.signal.addEventListener('abort', () => reject(new Error('private transport detail')), { once: true });
  });
  const deadlineFetch = createBoundedFetch({ baseFetch: pendingFetch, timeoutMs: 10 });
  await assert.rejects(deadlineFetch('https://example.invalid/mcp'), /failed, timed out, or was cancelled/);

  const caller = new AbortController();
  const callerFetch = createBoundedFetch({ baseFetch: pendingFetch, timeoutMs: 1000 });
  const pending = callerFetch('https://example.invalid/mcp', { signal: caller.signal });
  caller.abort();
  await assert.rejects(pending, /failed, timed out, or was cancelled/);
  assert.equal(MAX_RESPONSE_BYTES, 64 * 1024);
});

test('bounded fetch rejects invalid local limits before issuing a request', () => {
  assert.throws(() => createBoundedFetch({ baseFetch: async () => new Response(), timeoutMs: 0 }), /timeout/);
  assert.throws(() => createBoundedFetch({ baseFetch: async () => new Response(), maxResponseBytes: 0 }), /response limit/);
});
