# Design

## Context

See proposal.md for the failure mode. `mcp-integration.ts` currently spawns the configured stdio command without an owned process group and signals only its direct `ChildProcess`. The existing `killGraceMs` already bounds the interval before forceful cleanup.

## Goals / Non-Goals

**Goals:**

- Signal the exact process tree launched for a stdio MCP request.
- Preserve one-settlement cancellation, normal responses, and sanitized diagnostics.
- Keep cleanup bounded and safe when the direct child exits before its descendants.

**Non-Goals:**

- Manage processes that deliberately leave their inherited process group or Windows parent tree.
- Change HTTP MCP cancellation or general command capture behavior.

## Decisions

- On POSIX, spawn the MCP command with `detached: true`. Node makes it leader of a new process group; signal the group using its negative process ID so wrapper descendants that inherit the group receive the same graceful and forceful signals.
- On Windows, use the built-in `taskkill.exe` with `/PID <owned-child-pid> /T` for graceful tree termination, then add `/F` for the bounded forceful pass. Target only the PID returned for the spawned MCP child; never select processes by image name. If launching the tree-kill utility fails, fall back to signaling the owned direct `ChildProcess` handle.
- Keep termination state separate from settlement state. The first cancellation starts tree cleanup once and rejects once; the force timer remains active after the direct child closes because descendants may still be running. Cleanup clears timers and listeners idempotently after the forceful pass.
- Keep OS termination failures out of MCP diagnostics. Existing timeout/cancel messages and output redaction remain the public error contract.

## Risks / Trade-offs

- [A descendant intentionally creates a new session or escapes the Windows parent tree] → It is outside the ownership boundary; this change targets descendants that remain in the launched process tree.
- [The Windows tree-kill utility is unavailable or cannot access a descendant] → Fall back to the exact direct child handle; the platform regression verifies the supported local tree-kill path and unrelated-process isolation.
- [A POSIX wrapper creates a detached worker] → The worker is outside the inherited process group and cannot be signaled as part of this owned group.

## Migration Plan

No data migration is required. Existing MCP configuration and request APIs remain unchanged.
