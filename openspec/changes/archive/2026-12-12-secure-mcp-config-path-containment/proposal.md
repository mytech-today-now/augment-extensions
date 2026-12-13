# Proposal

## Why

MCP add and remove can write through an escaping `.augment` or `.augment/mcp` symlink or junction, placing configuration and possible legacy literal environment values outside the selected project. Rejecting redirected paths before mutation protects project boundaries and private configuration data.

## What Changes

- Validate the MCP configuration directory against the selected project root before creating any directory, lock, temporary file, or replacement.
- Reject parent symlinks and junctions whose resolved targets escape the project, along with destination symlinks, including dangling links.
- Preserve contained root overrides, same-directory atomic replacement, owner-only file permissions, and sanitized path-specific recovery guidance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-config-integrity`: Require MCP mutations to keep parent and destination paths contained within the selected project before writing.

## Impact

The change affects `cli/src/utils/mcp-integration.ts`, its MCP integration tests, and the `mcp-config-integrity` specification. It adds no dependency and does not change CLI syntax or MCP transport behavior. Tracked under Beads issue `bd-j0mo`.
