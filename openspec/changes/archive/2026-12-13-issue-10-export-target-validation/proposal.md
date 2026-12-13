# Proposal

## Why

When `augx export` reads `export.targets`, it can silently discard unsupported entries and still report success for the remaining tools. A team can then leave one configured rules surface stale without noticing.

## What Changes

- Validate the complete configured `export.targets` list before resolving or writing any export destination.
- Reject malformed, empty, duplicate, and unsupported configured targets with a usage error that names `export.targets`.
- Reuse the same target-list validation for `augx link` when mirror defaults come from the export block.
- Preserve explicit `--target` precedence and existing export drift protections.

## Capabilities

### New Capabilities

- `cross-platform/export-configuration`: Validation and consumption of configured export and mirror target lists.

### Modified Capabilities

None. The OpenSpec 2.2 inventory does not recognize the repository's older flat `cross-platform/export-command.md` and `coordination-export-block.md` files as capabilities, so this change records the current behavior contract in the configured schema's supported capability layout.

## Impact

The change affects target validation shared by `cli/src/commands/export.ts` and `cli/src/commands/link.ts`, plus isolated export and mirror configuration tests. It adds no dependencies and does not alter valid target output or drift handling. Tracked under Beads issue `bd-5gim`.
