# Proposal

## Why

The MCP configuration loader currently turns read and JSON parse failures into an empty server list. An add operation can then replace a damaged or temporarily unreadable `servers.json` with only the newly added server, losing existing registrations and their settings.

## What Changes

- Treat only a genuinely missing configuration file as eligible for first-time initialization; reject malformed, unreadable, or invalid documents before mutation.
- Preserve the document's top-level fields and unrelated servers when adding, replacing, or removing a server.
- Commit valid mutations through a same-directory temporary file and rename, and return sanitized nonzero CLI errors when configuration cannot be read or saved.
- Document recovery steps and add regression coverage for invalid input, valid updates, and failed writes.

## Capabilities

### New Capabilities

- `mcp-config-integrity`: Safe loading and mutation of MCP server configuration documents.

### Modified Capabilities

None.

## Impact

The change affects MCP configuration utilities, `augx mcp add` and `remove` error handling, the existing MCP test suites, the root README's MCP management guidance, and coordination metadata. It does not change MCP transport behavior or add dependencies. Tracked under Beads issue `bd-388n`.
