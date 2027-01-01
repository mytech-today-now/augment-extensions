# Proposal

## Why

Projects need a safe way to carry their Augx linked-module selection between checkouts. The existing `augx export --target` command writes native rule bundles, so it cannot serve as a linked-module list backup or import operation.

## What Changes

- Add separate `augx linked-modules export` and `augx linked-modules import <file>` commands.
- Export the current linked-module identifiers and exact versions as versioned JSON, defaulting to the current user's Downloads directory and refusing to overwrite an existing file.
- Validate an entire import before linking. Imports are additive and idempotent, use the ordinary module link operation, and report and roll back newly created links when a later link fails.
- Document the file format, command syntax, destination behavior, compatibility rules, and failure handling.
- Add focused tests for format validation, platform Downloads resolution, import and export behavior, rollback, and the existing native-rule export command.

## Capabilities

### New Capabilities

- `linked-module-list-transfer`: Export and import a versioned list of canonical linked-module identifiers and exact version pins.

### Modified Capabilities

None. The existing cross-platform `augx export --target` behavior remains unchanged.

## Impact

- CLI command registration and linked-module list handling under `cli/src/`.
- The published CLI documentation in `README.md`.
- The new OpenSpec capability and focused Jest coverage.
- No new runtime dependency. Linked state remains `.augment/extensions.json`, and imports use the existing `linkModule` and `unlinkModule` lifecycle operations.
