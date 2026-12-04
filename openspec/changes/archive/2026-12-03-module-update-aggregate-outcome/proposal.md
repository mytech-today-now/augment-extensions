# Proposal

## Why

`augx update` can save healthy module updates while another module fails, then print a full-success message and exit successfully. Automation that relies on the process status can continue with stale linked modules.

## What Changes

- Return a structured aggregate with succeeded, unchanged, skipped, and failed module records.
- Keep successful partial updates when persistence succeeds, but report the exact partial-completion message and a nonzero process status while failures remain.
- Report safe per-module reason codes and a targeted retry instruction without exposing parser excerpts.
- Treat a failed atomic save as zero committed module updates and preserve the prior manifest.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `automatic-module-context`: define aggregate outcomes for routine linked-module updates, including partial failures and failed persistence.

## Impact

The update command and its unit coverage in `cli/src/commands/update.ts`, `cli/src/cli.ts`, and `tests/unit/commands/update.test.ts`, plus a delta to `openspec/specs/automatic-module-context/spec.md`. No dependencies or global CLI update behavior change. Tracked by Beads `bd-km1j` for report Issue 13.
