# Proposal

## Why

Migration scans OpenSpec records from the caller-supplied root, but cleanup can check existing source files against the process-relative default root. This can remove valid coordination metadata when migration is run for a non-default project tree, so cleanup must be scoped to the complete tree that was scanned.

## What Changes

- Pass the supplied OpenSpec root through record application, source existence checks, and archive lookup.
- Remove metadata only when a complete scan confirms that its source and archive counterpart are absent inside that root.
- Add regressions for an absolute non-default root and an incomplete scan, preserving existing manifest bytes on failure.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `coordination-manifest-persistence`: OpenSpec migration cleanup must resolve source and archive paths against the scanned root and fail closed before manifest replacement when scanning is incomplete.

## Impact

The change affects `cli/src/utils/migrate.ts`, `cli/src/utils/openspec-sync.ts`, and focused migration tests. It preserves the existing backup, Beads snapshot, shared manifest transaction, and atomic replacement behavior. Tracked under Beads issue `bd-l9j5`.
