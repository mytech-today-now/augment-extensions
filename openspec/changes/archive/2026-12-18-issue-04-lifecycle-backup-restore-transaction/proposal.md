# Proposal

## Why

Lifecycle backup restore validates every staged backup entry before mutation, but then commits the target files sequentially. If a later replacement fails, already-replaced files can remain at the backup version while later files retain their current version, leaving the project in a mixed state.

## What Changes

- Preserve recoverable pre-restore contents and modes for the complete target set before committing any staged file.
- Compensate already-replaced targets when a later replacement fails.
- If compensation cannot restore every target, retain the recovery material and return an explicit partial-recovery error that identifies where it is stored.
- Keep checksum, path-confinement, regular-file, symlink/junction, and `.augment/extensions.json` transaction checks intact.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `lifecycle-backup-restoration`: A multi-file restore either returns every target to its pre-restore state after a failed commit, or retains recovery material and reports partial recovery.

## Impact

- `cli/src/utils/lifecycle.ts` adds a recoverable commit/compensation phase around the existing staged restore.
- `tests/unit/utils/lifecycle.test.ts` covers deterministic commit and compensation failures, target bytes and modes, validation-before-write, and successful restores.
- The lifecycle backup restoration OpenSpec requirement gains failure and recovery scenarios. No dependency or manifest format change is required.
