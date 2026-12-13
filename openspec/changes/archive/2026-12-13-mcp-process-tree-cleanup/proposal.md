# Proposal

## Why

Timeout and abort currently terminate only the direct child of an MCP stdio command. Configured wrappers can start workers that remain alive after Augx reports cancellation, retaining resources and ports.

## What Changes

- Give each stdio MCP command an owned process group on POSIX and use Windows process-tree termination rooted at its spawned child.
- Keep cancellation one-settlement and make cleanup idempotent while applying bounded graceful and forceful termination to the owned tree.
- Add real-process regressions for abort and timeout, including a heartbeat child and an unrelated process, while preserving normal responses and safe diagnostics.

## Capabilities

### New Capabilities

- `mcp-process-lifecycle`: ownership and bounded cleanup for stdio MCP process trees.

### Modified Capabilities

None.

## Impact

The change affects `cli/src/utils/mcp-integration.ts`, `cli/src/utils/process.ts`, and focused MCP lifecycle tests. It uses Node process-group support on POSIX and the Windows `taskkill /T` process-tree command without adding a dependency. Related Beads issue: `bd-d1s2`.
