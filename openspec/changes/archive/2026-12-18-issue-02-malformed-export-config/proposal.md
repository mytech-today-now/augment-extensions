# Proposal

## Why

When `.augment/coordination.json` exists but is unreadable or malformed, `augx export` currently discards the configuration and may silently use default exclusions. A project that relies on a custom ignore list can then include content its configuration was meant to exclude.

## What Changes

- Keep the existing defaults when the optional coordination file is absent or a valid file omits the `export` block.
- Reject an existing coordination file that cannot be read or parsed before resolving modules or planning or writing destinations.
- Return a safe, actionable usage diagnostic without echoing file contents or low-level exception details.
- Preserve current handling of valid custom ignore patterns and structurally invalid `export.ignore` values.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cross-platform/export-configuration`: Require export to reject unreadable or malformed coordination configuration before module resolution or output changes, while preserving defaults for absent optional settings.

## Impact

The change affects `cli/src/commands/export.ts`, focused export tests, and the `cross-platform/export-configuration` contract. It adds no dependencies or output format changes.
