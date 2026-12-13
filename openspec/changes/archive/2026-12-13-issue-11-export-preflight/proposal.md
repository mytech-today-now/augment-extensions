# Proposal

## Why

`augx export --target all` currently writes each tool's output while it is still checking later targets. A later hand-edited file can therefore cause a drift refusal after earlier assistant surfaces have already changed, leaving an undocumented partial export.

## What Changes

- Plan and preflight every selected destination before creating or writing any export output. A drift refusal or preflight read failure leaves all target outputs unchanged.
- Keep `--force` as the explicit override for hand-edited targets.
- Stop committing later targets after a write failure and report the completed paths, the failed path that may be partial, unprocessed paths, and safe recovery steps.
- Add isolated regressions for later-target drift, a second-write failure, and explicit output-path behavior.

## Capabilities

### New Capabilities

- `cross-platform/export-write-safety`: Preflight selected export outputs and give path-specific partial-write recovery when an I/O failure occurs during commit.

### Modified Capabilities

None. The registered export-configuration capability covers configured target-list validation; this change adds the separate output-write safety contract.

## Impact

The implementation is limited to `cli/src/commands/export.ts` and focused Vitest coverage. It adds no dependencies and does not change mirror behavior or export formats. Related Beads task: `bd-xjmp`.
