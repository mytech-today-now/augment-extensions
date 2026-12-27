import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import {
  buildCatalogResource,
  buildGreeting,
  buildTopicPrompt,
  MAX_NAME_CHARS,
  MAX_TOPIC_CHARS,
  RESOURCE_URI
} from './contracts.mjs';

export function createMcpServer() {
  const server = new McpServer({ name: 'augx-mcp-server-example', version: '1.0.0' });

  server.registerTool(
    'greet',
    {
      title: 'Create a greeting',
      description: 'Return a short greeting for a plain-text name.',
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false
      },
      inputSchema: z.object({
        name: z.string().trim().min(1).max(MAX_NAME_CHARS).regex(/^[A-Za-z][A-Za-z .'-]*$/)
      }).strict()
    },
    async ({ name }) => ({
      content: [{ type: 'text', text: buildGreeting(name) }]
    })
  );

  server.registerResource(
    'demo-catalog',
    RESOURCE_URI,
    {
      title: 'Synthetic demo catalog',
      description: 'Two fixed synthetic labels for local MCP examples.',
      mimeType: 'application/json'
    },
    async uri => buildCatalogResource(uri.href)
  );

  server.registerPrompt(
    'summarize-topic',
    {
      title: 'Summarize a topic',
      description: 'Create one bounded user message for a short topic.',
      argsSchema: z.object({
        topic: z.string().trim().min(1).max(MAX_TOPIC_CHARS)
      }).strict()
    },
    ({ topic }) => buildTopicPrompt(topic)
  );

  return server;
}

export function startStdioServer() {
  const handle = serveStdio(createMcpServer);
  let closing = false;
  const close = () => {
    if (closing) return;
    closing = true;
    void handle.close()
      .catch(() => {
        process.exitCode = 1;
      })
      .finally(() => {
        process.stdin.destroy();
      });
  };

  process.once('SIGINT', close);
  process.once('SIGTERM', close);
  console.error('MCP example ready on stdio');
  return handle;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : undefined;
if (invokedPath === fileURLToPath(import.meta.url)) {
  startStdioServer();
}
