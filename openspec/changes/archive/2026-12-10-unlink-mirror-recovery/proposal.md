# Proposal

## Why

Unlink currently commits the linked-module change before mirror cleanup, so a filesystem or coordination-manifest failure can leave the project in a state that looks successfully unlinked while tracked outputs remain. Collection unlink has the same risk across several modules because cleanup proceeds incrementally.

## What Changes

- Preflight all tracked mirror targets and Claude include stubs before changing any target.
- Make single-module and collection unlink one recoverable operation across mirror files, mirror ownership entries, and `.augment/extensions.json`.
- Preserve hand-edited targets and leave linked config and ownership entries intact when they prevent cleanup.
- Add isolated failure-injection coverage for filesystem cleanup, metadata saves, and each collection position.

## Capabilities

### New Capabilities

- `cross-platform/mirror-unlink`: Recoverable single-module and collection unlink across tracked mirror outputs and project manifests.

### Modified Capabilities

None.

## Impact

The CLI unlink command, mirror runner and coordination helpers, extension-config persistence, and their focused tests are affected. No dependency or command-surface change is required.
