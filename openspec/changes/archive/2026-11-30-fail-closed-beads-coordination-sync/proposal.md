# Proposal

## Why

The Beads compatibility snapshot is input to the coordination task map, but the current reader turns malformed or unavailable input into a partial or empty snapshot. A sync can then delete valid task context from the manifest. Snapshot validation and a clear empty-export policy are needed before a complete snapshot can authorize pruning.

## What Changes

- Require a readable, complete JSONL snapshot with valid task records and resolvable dependency references before planning any manifest update.
- Refuse to treat a valid zero-record snapshot as deletion authority unless the caller explicitly opts in for that run.
- Preserve existing relationships and unrelated manifest keys, and persist the validated candidate through an atomic replacement.
- Add sanitized failure output, CLI opt-in documentation, and unit plus isolated integration coverage.

## Capabilities

### New Capabilities

- `coordination-sync`: Safe synchronization of complete Beads snapshots into the coordination manifest.

### Modified Capabilities

- None.

## Impact

The change affects `cli/src/utils/beads-sync.ts`, the `augx sync beads` and `augx sync all` command paths, auto-sync and migration callers, focused CLI tests, the Beads compatibility-export guidance in `.beads/README.md`, and the coordination manifest. It does not write or repair the native Beads database or the compatibility export as part of synchronization.
