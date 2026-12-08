# Proposal

## Why

The CLI currently accepts and executes only stdio MCP servers. A user with a valid HTTP MCP endpoint cannot register it, discover its tools, or execute them through Augx. The affected workflows are unavailable, which is high severity for users relying on remote servers; the failure is confirmed by the current transport guard and rejection tests.

No matching Beads task or coordination entry records a priority for this work. Priority remains unassigned.

## What Changes

- Add transport-specific stdio and HTTP server configuration and CLI registration forms.
- Support Streamable HTTP using the current stable MCP revision, with compatibility for earlier Streamable HTTP handshake versions.
- Preserve stdio process behavior and configuration integrity guarantees.
- Report HTTP endpoints safely, redact environment values from JSON listings, and keep generated skill wrappers routed through `augx mcp exec`.
- Document supported protocol behavior and the limits around authentication and deprecated HTTP+SSE.

## Capabilities

### New Capabilities

- `mcp-transport`: Configure and use stdio and Streamable HTTP MCP servers through the Augx CLI.

### Modified Capabilities

- `mcp-config-integrity`: Validate transport-specific server configuration without weakening atomic saves or preservation guarantees.
- `mcp-wrapper-safety`: Keep generated wrappers usable through the public CLI for every configured transport.

## Impact

- Affected code: `cli/src/utils/mcp-integration.ts`, a new HTTP transport utility, `cli/src/commands/mcp.ts`, CLI registration and help, tests, and MCP documentation.
- No dependency change is planned. The HTTP client will use Node's `http` and `https` modules to preserve support for Node.js 16 and newer.
- Authenticated remote endpoints remain unsupported because the repository has no safe HTTP credential contract. Legacy HTTP+SSE is not part of this change.
