import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { createBoundedFetch, displayText, readRemoteConfig } from './remote-client-safety.mjs';

const MAX_LIST_ITEMS = 20;
const MAX_RESULT_TEXT_CHARS = 512;
const MAX_RESULT_NAME_CHARS = 128;
const client = new Client({ name: 'augx-remote-example-client', version: '1.0.0' });

function textContent(blocks) {
  return (blocks || [])
    .filter(block => block && (block.type === undefined || block.type === 'text') && typeof block.text === 'string')
    .map(block => displayText(block.text, MAX_RESULT_TEXT_CHARS))
    .join('\n')
    .slice(0, MAX_RESULT_TEXT_CHARS);
}

function shortNames(items, key) {
  return (items || [])
    .slice(0, MAX_LIST_ITEMS)
    .map(item => typeof item[key] === 'string' ? displayText(item[key], MAX_RESULT_NAME_CHARS) : '')
    .filter(Boolean);
}

async function run() {
  const { endpoint, token } = readRemoteConfig();
  const headers = token ? { authorization: 'Bearer ' + token } : {};
  const transport = new StreamableHTTPClientTransport(endpoint, {
    requestInit: {
      headers,
      redirect: 'error'
    },
    fetch: createBoundedFetch()
  });

  try {
    await client.connect(transport);
    const [toolList, resourceList, promptList] = await Promise.all([
      client.listTools(),
      client.listResources(),
      client.listPrompts()
    ]);

    const tool = toolList.tools.find(item => item.name === 'greet');
    const resource = resourceList.resources.find(item => item.uri === 'demo://catalog');
    const prompt = promptList.prompts.find(item => item.name === 'summarize-topic');
    const example = {};

    if (tool) {
      const result = await client.callTool({ name: 'greet', arguments: { name: 'Ada' } });
      example.greeting = result.isError ? 'The demo tool returned an error.' : textContent(result.content);
    }
    if (resource) {
      const result = await client.readResource({ uri: 'demo://catalog' });
      example.resource = textContent(result.contents);
    }
    if (prompt) {
      const result = await client.getPrompt({
        name: 'summarize-topic',
        arguments: { topic: 'Streamable HTTP' }
      });
      example.prompt = textContent(result.messages.map(message => message.content));
    }

    console.log(JSON.stringify({
      available: {
        tools: shortNames(toolList.tools, 'name'),
        resources: shortNames(resourceList.resources, 'uri'),
        prompts: shortNames(promptList.prompts, 'name')
      },
      example
    }, null, 2));
  } finally {
    await client.close().catch(() => {});
  }
}

run().catch(() => {
  console.error('Remote MCP example failed. Check the endpoint policy, authorization, and server availability.');
  process.exitCode = 1;
});
