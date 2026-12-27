import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { fileURLToPath } from 'node:url';
import { displayText } from './remote-client-safety.mjs';

const MAX_CLIENT_TEXT_CHARS = 512;
const serverPath = fileURLToPath(new URL('./server.mjs', import.meta.url));
const client = new Client({ name: 'augx-example-client', version: '1.0.0' });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [serverPath],
  env: {},
  maxBufferSize: 64 * 1024,
  stderr: 'inherit'
});

function textContent(blocks) {
  return (blocks || [])
    .filter(block => block && (block.type === undefined || block.type === 'text') && typeof block.text === 'string')
    .map(block => displayText(block.text))
    .join('\n')
    .slice(0, MAX_CLIENT_TEXT_CHARS);
}

try {
  await client.connect(transport);

  const greeting = await client.callTool({
    name: 'greet',
    arguments: { name: 'Ada' }
  });
  if (greeting.isError) throw new Error('The example greeting tool failed.');

  const resource = await client.readResource({ uri: 'demo://catalog' });
  const prompt = await client.getPrompt({
    name: 'summarize-topic',
    arguments: { topic: 'Streamable HTTP' }
  });

  console.log(JSON.stringify({
    greeting: textContent(greeting.content),
    resource: textContent(resource.contents),
    prompt: textContent(prompt.messages.map(message => message.content))
  }, null, 2));
} catch {
  console.error('Local MCP example failed. Check the installed SDK and the example files.');
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
