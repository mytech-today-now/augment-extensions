# Proposal

## Why

Remote MCP endpoints configured with plain HTTP expose JSON-RPC requests and tool arguments to network observers. Requiring HTTPS for remote hosts protects prompt and tool data while retaining cleartext HTTP for loopback development.

## What Changes

- **BREAKING**: Accept HTTP MCP endpoints only when the host is `localhost`, an IPv4 loopback address, or IPv6 loopback; remote endpoints must use HTTPS.
- Reject insecure endpoints during registration and configuration loading, before a network request can be opened.
- Keep HTTPS certificate verification and existing redirect and query sanitization behavior.
- Document the transport policy and add parser and request-level regression coverage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-transport`: Require TLS for remote MCP HTTP endpoints while retaining loopback HTTP.
- `mcp-config-integrity`: Validate the endpoint security policy before saving or using MCP configuration.

## Impact

Affected files include `cli/src/utils/mcp-http.ts`, focused MCP HTTP tests, `README.md`, and OpenSpec deltas for MCP transport and configuration integrity. No dependencies, authentication headers, URL credentials, or runtime opt-in are introduced.
