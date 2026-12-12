# Proposal

## Why

Atomic replacement keeps `.augment/extensions.json` parseable, but parallel Augx commands can still read one snapshot and overwrite each other's later changes. Serializing configuration mutations prevents lost links and keeps the manifest aligned with related mirror and module state.

## What Changes

- Add a shared bounded cross-process transaction for extension configuration mutations. It re-reads and validates the manifest after acquiring the lock, applies the requested mutation, and persists through the existing atomic replacement path.
- Use the transaction for link, unlink, update, pin, and other read-modify-write paths, including their guarded rollback behavior.
- Keep unknown configuration data, current drift checks, and hand-edit protection intact. Fail closed on lock or persistence errors with the affected path and safe recovery steps.
- Add child-process concurrency coverage and isolated write/rename failure tests.

## Capabilities

### New Capabilities

- `extensions-config-persistence`: cross-process serialization and failure-safe persistence for `.augment/extensions.json` mutations.

### Modified Capabilities

None.

## Impact

Affected code includes the shared extension-config utilities and CLI commands that mutate linked-module state. Tests cover config, link, unlink, update, pin, and existing coordination behavior. No dependency or file-format change is planned.

Related Beads issue: `bd-26au` (Issue 04, `pre-mortem-2026-12-12-00-54-49.html`).
