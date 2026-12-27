# Sources

Checked on 2026-12-27. Protocol behavior is distinguished from SDK behavior below.

## MCP protocol

- [MCP 2026-07-28 transport overview](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports): standard stdio and Streamable HTTP bindings.
- [MCP stdio transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio): subprocess framing, stdout protocol boundary, stderr diagnostics.
- [MCP Streamable HTTP transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http): request-scoped HTTP transport, replacement for HTTP+SSE, Origin validation, local binding, and authentication requirements for servers.
- [MCP security best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices): security guidance for MCP implementations and operators.

## Official TypeScript SDK

- [MCP TypeScript SDK v2](https://ts.sdk.modelcontextprotocol.io/v2/): stable v2 documentation and supported runtimes.
- [Build a server](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server): Node.js baseline, Zod v4 schema use, tool registration, and stdio setup.
- [Serve over stdio](https://ts.sdk.modelcontextprotocol.io/v2/serving/stdio): serveStdio factory lifecycle, stdout and stderr boundary, and close behavior.
- [Tools](https://ts.sdk.modelcontextprotocol.io/v2/servers/tools.html): tool registration and schema validation.
- [Resources](https://ts.sdk.modelcontextprotocol.io/v2/servers/resources.html): read-only resource registration and reads.
- [Prompts](https://ts.sdk.modelcontextprotocol.io/v2/servers/prompts.html): prompt registration, argument schema, and prompt reads.
- [Connect to a server](https://ts.sdk.modelcontextprotocol.io/v2/clients/connect): local StdioClientTransport, remote StreamableHTTPClientTransport, and client cleanup.
- [Test a server](https://ts.sdk.modelcontextprotocol.io/v2/testing.html): in-memory tests and real stdio child-process tests.
- [Serve over HTTP](https://ts.sdk.modelcontextprotocol.io/v2/serving/http.html): SDK HTTP handler limits and the need for host, Origin, and authentication checks in front of the handler.
- [SDK npm package: server 2.6.0](https://www.npmjs.com/package/@modelcontextprotocol/server/v/2.6.0): pinned server package release.
- [SDK npm package: client 2.6.0](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.6.0): pinned client package release.
- [Zod npm package: 4.6.7](https://www.npmjs.com/package/zod/v/4.6.7): pinned schema library release.

The module pins the server and client packages to 2.6.0 and Zod to 4.6.7. The package metadata was checked against the npm registry on the access date above. The examples use only documented SDK v2 APIs. The module does not implement protocol framing or an HTTP server.
