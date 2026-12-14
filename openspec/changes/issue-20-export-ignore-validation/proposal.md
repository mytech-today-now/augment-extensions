# Proposal

## Why

`augx export` currently trusts `export.ignore` from `.augment/coordination.json` as a typed value. A scalar string can therefore be expanded into character-based glob patterns, allowing export to succeed with unexpected rules omitted. Runtime validation will make malformed configuration visible before module resolution or output changes.

## What Changes

- Validate `export.ignore` as an optional array of nonempty strings when export or mirror configuration consumes it.
- Return a safe configuration error that identifies `.augment/coordination.json` and gives a correction step without including malformed values or exception details.
- Preserve absent and empty-array defaults, valid glob matching, generated content, source hashes, dry-run, and drift behavior.
- Add regression coverage for valid and malformed values, including proof that malformed configuration leaves existing output unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cross-platform/export-configuration`: Require `export.ignore` to be an optional array of nonempty strings and reject malformed values before resolution or output changes.

## Impact

Affected files include `cli/src/types/coordination-export.ts`, `cli/src/commands/export.ts`, `cli/src/commands/link.ts`, focused export tests, and the `cross-platform/export-configuration` spec. The work is tracked by Beads issue [bd-2xyf](../../../../.beads/issues.jsonl) (Issue 20, P3, in progress).
