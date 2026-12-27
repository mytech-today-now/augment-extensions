# Example Map

## server.mjs

Creates a fresh MCP server through the official SDK factory. It registers a greeting tool, a fixed read-only JSON resource, and a bounded prompt. The tool and resource operate only on synthetic data. The server uses stdio and has no HTTP listener.

Run it directly with npm run start:stdio, or let client-stdio.mjs launch it as a child.

## client-stdio.mjs

Uses the SDK Client and StdioClientTransport. The executable is process.execPath, the only argument is the server file path, the SDK shell setting is false, and the protocol buffer is capped. The client exercises the tool, resource, and prompt, then closes in a finally block.

## client-streamable-http.mjs

Uses StreamableHTTPClientTransport. It defaults to an HTTPS placeholder, accepts cleartext HTTP only on loopback, reads an optional bearer token from MCP_BEARER_TOKEN, rejects URL credentials and query values, filters control characters from displayed remote text, and applies request and response limits.

This client requires an independently operated Streamable HTTP endpoint that exposes the same demo names. The module does not include a remote server.

## contracts.mjs

Contains pure validators and builders for the greeting result, fixed catalog resource, and prompt message. The server's Zod schemas validate the wire inputs, and these functions retain a small defense-in-depth boundary.

## remote-client-safety.mjs

Validates remote client configuration and creates a fetch wrapper that honors SDK cancellation, applies an 8-second request deadline, and caps response bodies at 64 KiB without logging response contents.

## Tests

The module's npm test command exercises server behavior through the SDK's in-memory pair, starts the real stdio example as a child process, tests URL and bounded-fetch behavior with synthetic responses, and checks that an unsafe remote URL is rejected before fetch. The tests do not contact a remote MCP endpoint.
