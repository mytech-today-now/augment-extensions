# MCP Server Examples

Small JavaScript examples for building and consuming Model Context Protocol servers with the official TypeScript SDK.

## Overview

The module includes one local stdio server with a harmless tool, a fixed read-only resource, and a prompt. A local client exercises all three through the SDK. A second client demonstrates the SDK's Streamable HTTP transport with HTTPS defaults, optional bearer authentication from an environment variable, request timeouts, response-size limits, and loopback-only cleartext development endpoints.

The server contains synthetic data only. It reads no files, makes no network requests, starts no HTTP listener, and performs no external actions. The remote client connects only when you run it. Its default endpoint uses the reserved .invalid domain and will not resolve. Set MCP_URL to a server you control before using it.

## Setup

- Node.js 20 or newer.
- npm.
- The SDK dependencies listed in package.json. They are scoped to these examples.

From this module directory:

```bash
npm ci
```

Linking this Augx module does not install Node.js, the SDK, a server, or any external service.

## Run the examples

Run the server and exercise its tool, resource, and prompt through the fixed local child process:

```bash
npm run client:stdio
```

The stdio client uses process.execPath and one fixed server file argument. It does not invoke a shell. The server writes protocol messages only to stdout and sends a static readiness diagnostic to stderr. The client closes its SDK connection in a finally block. The SDK closes the server child's stdin, then requests termination and forcefully closes it if needed.

The server can also be started directly and will wait for an MCP host on stdin:

```bash
npm run start:stdio
```

Stop a directly started server with Ctrl+C. Its signal handler closes the SDK server handle.

Run the offline example checks:

```bash
npm test
```

The tests use the SDK's in-memory transport, a spawned local stdio server, fake fetch responses, and an unsafe-URL remote-client check that stops before fetch. They do not call an external MCP endpoint.

## Remote Streamable HTTP client

The remote client demonstrates the official SDK's StreamableHTTPClientTransport. It lists tools, resources, and prompts, then exercises the sample names when the remote server advertises them.

For a controlled HTTPS server, set the endpoint and, when required, the token in the environment. Use a secret store to supply the real token:

```powershell
$env:MCP_URL = 'https://mcp.example.invalid/mcp'
$env:MCP_BEARER_TOKEN = 'replace-with-a-secret-store-value'
node examples/client-streamable-http.mjs
```

The default URL is an HTTPS placeholder. For local development, HTTP is accepted only for localhost, 127.0.0.1, or ::1:

```powershell
$env:MCP_URL = 'http://127.0.0.1:3000/mcp'
node examples/client-streamable-http.mjs
```

The sample rejects malformed URLs, URL credentials, query strings, fragments, non-HTTPS remote URLs, and invalid token values. It never prints the endpoint, token, request body, or raw transport error. Remote text and names are control-filtered and capped before display. TLS verification remains enabled by the platform fetch implementation. Each HTTP request is limited to 8 seconds and each response body to 64 KiB.

The included server is stdio-only. The remote client expects a server you operate that exposes the same demo tool, resource, and prompt names. If you add an HTTP server, follow the protocol's Origin validation, loopback binding, and authentication requirements, and configure restrictive CORS for your host. Do not expose an unauthenticated public listener.

## Scope and safety

- The tool returns a greeting and has no side effects.
- The resource returns a tiny fixed catalog of synthetic records.
- The prompt accepts a short topic and creates one bounded text message.
- Tool and prompt input schemas are validated by the SDK and checked again by the example contracts.
- Tool, resource, prompt, child-process input, client output, remote response bytes, and request duration have explicit bounds.
- The local child command and argument list are fixed, and shell interpretation is disabled by the SDK.
- Remote credentials belong in MCP_BEARER_TOKEN or an SDK OAuth provider. Do not put credentials in a URL.
- The remote example uses Streamable HTTP only. It does not fall back to deprecated HTTP+SSE.

These examples are teaching material, not a production authorization system, server host, network policy, or deployment recipe. Production servers need application-specific authentication, authorization, data access controls, auditing, and operational limits.

## Contents

- examples/README.md: commands, boundaries, and example map
- examples/server.mjs: factory with a safe tool, fixed resource, prompt, and stdio lifecycle
- examples/client-stdio.mjs: local client with fixed child command and cleanup
- examples/client-streamable-http.mjs: remote Streamable HTTP client
- examples/remote-client-safety.mjs: endpoint validation and bounded fetch helper
- examples/contracts.mjs: pure input and output contracts
- package.json and package-lock.json: pinned SDK and schema-library versions for the examples
- sources.md: first-party protocol and SDK references checked on 2026-12-27

## Usage

```bash
augx link examples/mcp-server
augx show examples/mcp-server README.md
augx show examples/mcp-server examples/server.mjs
```

## Character Count

~44,789 characters

## Version

1.0.0
