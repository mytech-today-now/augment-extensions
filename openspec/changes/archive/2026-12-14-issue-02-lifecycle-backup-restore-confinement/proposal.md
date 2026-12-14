# Proposal

## Why

Lifecycle rollback currently trusts backup manifest paths and verifies files one at a time while restoring them. A crafted manifest or destination symlink can escape the project boundary, and a later invalid entry can be discovered after earlier targets have already changed.

## What Changes

- Validate the complete lifecycle backup manifest and its filesystem paths before restoration begins.
- Confine backup sources to the selected project's lifecycle backup root and restored targets to the project root; reject traversal and symlink paths.
- Verify each source file's size and checksum before the first write, preserving the current extensions-config transaction.
- Add disposable-project regression coverage for malformed manifests, symlink escapes, and no-partial-restore behavior.

## Capabilities

### New Capabilities

- `lifecycle-backup-restoration`: Safe selection and restoration of project-local lifecycle backups.

### Modified Capabilities

None.

## Impact

- `cli/src/utils/lifecycle.ts` and `cli/src/commands/lifecycle.ts` lifecycle backup selection and restore error handling.
- `tests/unit/utils/lifecycle.test.ts` filesystem regression coverage.
- Lifecycle backup restoration specification and coordination metadata.
- No new dependencies or changes to backed-up project files are intended; new manifests use a normalized relative backup ID while existing exact in-root paths remain restorable.
