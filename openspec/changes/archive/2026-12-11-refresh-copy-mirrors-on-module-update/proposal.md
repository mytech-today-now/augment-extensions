# Proposal

## Why

`augx update` can persist a linked module's newer version while leaving its recorded copy-mode mirrors unchanged. Consumers on systems that use copy fallback can then continue receiving stale rules after the update reports success.

## What Changes

- Refresh only Augx-recorded copy-mode targets after module metadata is committed.
- Preserve symlink behavior and use the mirror runner's ownership, drift, backup, and rollback safeguards.
- Report mirror refresh failures and affected targets in the aggregate update result and exit status.
- Allow a targeted update to retry mirror reconciliation when the linked module version is already current.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `automatic-module-context`: routine module updates also reconcile managed copy mirrors and report mirror failures without treating a failed mirror as a successful complete update.

## Impact

The change affects `cli/src/commands/update.ts`, `cli/src/lib/mirror-runner.ts`, update and mirror regression tests, and the routine update behavior in the `automatic-module-context` specification. It adds no dependency and does not change the mirror selection recorded by `augx link`.
