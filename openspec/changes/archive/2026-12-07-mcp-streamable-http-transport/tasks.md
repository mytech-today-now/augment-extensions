# Tasks

## 1. Configuration and CLI registration

- [x] 1.1 Add transport-specific stdio and HTTP configuration types and validation, then verify preservation, malformed URL rejection, and byte-identical failure behavior with focused tests.
- [x] 1.2 Add the HTTP endpoint form to `mcp add` and safe HTTP details to `mcp list`, then verify transport parsing, defaults, and redaction with command tests.

## 2. Streamable HTTP client

- [x] 2.1 Implement bounded Node-core HTTP requests, modern request metadata, paginated discovery, JSON/SSE parsing, request correlation, redirects, timeouts, and cancellation, then verify each path with a local HTTP fixture.
- [x] 2.2 Implement legacy Streamable HTTP initialization, session headers, 404 recovery, and safe cleanup, then verify the lifecycle and retry limit with a local HTTP fixture.
- [x] 2.3 Validate and send `x-mcp-header` tool parameters, then verify header extraction, encoding, and invalid-schema filtering with local fixture tests.

## 3. CLI integration and documentation

- [x] 3.1 Route discovery and execution through the configured transport and keep generated wrappers on `augx mcp exec`, then verify HTTP behavior, no HTTP child process, and stdio regression behavior through public APIs.
- [x] 3.2 Document both registration forms, protocol compatibility, authentication limits, and deprecated transport boundaries, then verify the command help and README examples match the CLI.
- [x] 3.3 Update the coordination manifest for this change and verify its capability and affected-file mappings parse correctly.

## 4. Integration verification

- [x] 4.1 Run focused MCP tests, build, lint, and OpenSpec validation, then record each command and result without marking unrun checks as passed.

## Workflow follow-up

- Archive the verified change and confirm the archived specifications and task state.
