# Tasks

## 1. Owned process-tree cancellation

- [x] 1.1 Add platform-specific termination for the exact spawned MCP process tree: POSIX process groups and Windows tree termination by owned PID.
- [x] 1.2 Wire stdio MCP spawning and cancellation to that ownership boundary; keep graceful/forceful cleanup bounded, idempotent, and one-settlement.
- [x] 1.3 Add real parent/heartbeat-child abort and timeout regressions, prove an unrelated process survives, and preserve normal-response behavior plus close and spawn-error baselines.

## 2. Verification and tracking

- [x] 2.1 Run focused MCP lifecycle tests, CLI build and lint, and strict OpenSpec validation; update coordination and verify the Beads/OpenSpec link.
