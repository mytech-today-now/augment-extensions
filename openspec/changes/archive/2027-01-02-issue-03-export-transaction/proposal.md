# Proposal

## Why

`augx export --target all` preflights every destination but promotes changed files sequentially. If a later replacement fails, earlier outputs remain updated, so host tools can read different guidance and recovery becomes manual.

## What Changes

- Stage all changed outputs before promoting any destination.
- Roll back earlier promotions after a later failure, verifying each destination's final state.
- Retain recovery material and report exact committed, failed, and pending paths if rollback or cleanup cannot complete.
- Preserve existing preflight refusal, force behavior, per-file atomic replacement, exit codes, and no-op handling.
- Add fault-injection and baseline coverage for staging, promotion, recovery, and cleanup failures.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cross-platform/export-write-safety`: Extend export write safety from individual files to the selected target set, with verified rollback and actionable recovery.

## Impact

The change affects the export command, its atomic file utility, and export tests. It adds no dependencies and does not change generated formats or mirror behavior. Related Beads issue: `bd-65je`.
