# Proposal

## Why

Routine `augx update` currently advances a linked module even when its manifest record has `pinnedAt`, then leaves that marker in place. The selected rules can therefore change while the project still appears reproducibly pinned.

## What Changes

- Make bulk and targeted routine updates skip explicitly pinned module records and print a clear reason plus a separate skipped count.
- Preserve eligible unpinned updates and the existing explicit version-selection flow.
- Validate module records before any manifest write, avoid writes for no-op runs, and report success only after a safe manifest write succeeds.
- Add focused update tests and a pin-selection regression check.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `automatic-module-context`: routine module updates must preserve explicit version pins so the project continues selecting the version recorded by its manifest.

## Impact

The change affects `cli/src/commands/update.ts`, its unit tests, the existing `automatic-module-context` specification, and coordination metadata. It adds no dependencies and does not change the explicit `augx pin <module> <version>` or `augx use <module> --version <version> --pin` workflows.
