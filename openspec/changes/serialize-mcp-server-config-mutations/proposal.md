# Proposal

## Why

MCP add and remove currently update a snapshot and atomically replace the shared configuration without coordinating with other CLI processes. Concurrent operations can erase an independent add or restore a server that another operation removed, including configuration that may contain legacy literal environment values.

## What Changes

- Serialize MCP configuration mutations across processes from the initial read and validation through the atomic save.
- Keep each successful mutation based on the latest valid document while preserving unknown fields, server order, URL validation, environment references, owner-only permissions, and same-directory replacement.
- Report lock and persistence failures with the affected configuration path and safe recovery steps, without logging configuration contents, secret values, or raw exception details.
- Add isolated concurrent add and remove/add regressions plus temporary-write and rename failure checks.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `mcp-config-integrity`: Require MCP add and remove to serialize read, validate, mutate, and save operations per configuration file.

## Impact

The change affects `cli/src/utils/mcp-integration.ts`, its MCP integration tests, and the MCP configuration integrity spec. It adds no dependency and does not change CLI command syntax or MCP transport behavior. Tracked under Beads issue `bd-6q4i`.
