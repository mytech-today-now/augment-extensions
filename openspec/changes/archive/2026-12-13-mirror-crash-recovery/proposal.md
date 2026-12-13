# Proposal

## Why

Mirror linking writes native rule targets one at a time, then records ownership. If the process stops between those steps, the next link or unlink can find targets with no committed ownership record. A durable journal and guarded startup recovery will prevent those partial writes from becoming untracked state while preserving user edits.

## What Changes

- Persist a durable operation journal before the first mirror target mutation.
- Reconcile unfinished mirror operations before link, update, or unlink mutates mirror targets.
- Restore only paths whose current state still matches the journaled operation and whose mirror ownership has not changed; otherwise preserve the path and fail closed with its location and safe next steps.
- Keep the existing caught-exception rollback behavior.
- Link implementation and regression work to Beads issue `bd-4tw1`.

## Capabilities

### New Capabilities
- `cross-platform/mirror-operation-recovery`: Durable, ownership-checked recovery of interrupted mirror operations.

### Modified Capabilities
- None.

## Impact

- `cli/src/lib/mirror-runner.ts` and the link, update, and unlink mirror entry points.
- `tests/mirror-transaction.test.ts` and focused mirror/link/unlink tests.
- The new OpenSpec capability and Beads issue `bd-4tw1`.
