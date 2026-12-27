import assert from 'node:assert/strict';
import test from 'node:test';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createMcpServer } from '../examples/server.mjs';
import {
  MAX_EXAMPLE_TEXT_BYTES,
  MAX_NAME_CHARS,
  MAX_TOPIC_CHARS,
  RESOURCE_URI
} from '../examples/contracts.mjs';

async function withInMemoryClient(callback) {
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  const server = createMcpServer();
  const client = new Client({ name: 'augx-in-memory-test', version: '1.0.0' });
  await server.connect(serverTransport);
  await client.connect(clientTransport);

  try {
    await callback(client);
  } finally {
    await client.close();
    await server.close();
  }
}

test('server advertises and serves one safe tool, one fixed resource, and one prompt', async () => {
  await withInMemoryClient(async client => {
    const tools = await client.listTools();
    const resources = await client.listResources();
    const prompts = await client.listPrompts();

    assert.deepEqual(tools.tools.map(tool => tool.name), ['greet']);
    assert.deepEqual(resources.resources.map(resource => resource.uri), [RESOURCE_URI]);
    assert.deepEqual(prompts.prompts.map(prompt => prompt.name), ['summarize-topic']);

    const greeting = await client.callTool({ name: 'greet', arguments: { name: 'Ada' } });
    assert.equal(greeting.isError, undefined);
    assert.equal(greeting.content[0].text, 'Hello, Ada.');

    const catalog = await client.readResource({ uri: RESOURCE_URI });
    assert.deepEqual(JSON.parse(catalog.contents[0].text), {
      items: [
        { id: 'item-1', label: 'Synthetic alpha' },
        { id: 'item-2', label: 'Synthetic beta' }
      ]
    });

    const prompt = await client.getPrompt({
      name: 'summarize-topic',
      arguments: { topic: 'A small synthetic example' }
    });
    assert.match(prompt.messages[0].content.text, /A small synthetic example/);
  });
});

test('tool and prompt reject invalid input and successful output stays bounded', async () => {
  await withInMemoryClient(async client => {
    const invalidTool = await client.callTool({
      name: 'greet',
      arguments: { name: 'x'.repeat(MAX_NAME_CHARS + 1) }
    });
    assert.equal(invalidTool.isError, true);

    const validTool = await client.callTool({
      name: 'greet',
      arguments: { name: 'A'.repeat(MAX_NAME_CHARS) }
    });
    assert.ok(Buffer.byteLength(validTool.content[0].text, 'utf8') <= MAX_EXAMPLE_TEXT_BYTES);

    await assert.rejects(client.getPrompt({
      name: 'summarize-topic',
      arguments: { topic: 'x'.repeat(MAX_TOPIC_CHARS + 1) }
    }));

    await assert.rejects(client.readResource({ uri: 'file:///private/data' }), /Resource not found/);
  });
});
