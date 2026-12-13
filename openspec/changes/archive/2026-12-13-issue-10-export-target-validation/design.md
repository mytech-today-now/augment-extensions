# Design

## Context

`export.ts` currently filters configured targets to the supported subset. `link.ts` has a private validator for the export block that already rejects unsupported values, but it accepts duplicates. Export target selection happens before module resolution and output processing, which provides a natural pre-write validation boundary.

## Goals / Non-Goals

**Goals:**
- Give export and mirror-default handling one runtime validator for configured target arrays.
- Keep command-line `--target` selection ahead of configured targets.
- Return safe usage diagnostics that identify `export.targets` without exposing arbitrary malformed values.

**Non-Goals:**
- Change supported tool names, generated formats, output locations, or drift detection.
- Validate unrelated export settings or rewrite the coordination manifest format.

## Decisions

- Add a validator beside the `MirrorTool` enum in `cli/src/types/coordination-export.ts`. It accepts `unknown`, returns the validated list, and reports type, unsupported-value, and duplicate errors using fixed messages that name `export.targets`.
- `export.ts` invokes the validator only when it must select defaults from configuration. A valid explicit `--target` continues to take precedence over `export.targets`.
- `link.ts` uses the same validator from its existing export-block validation before link or mirror work begins. An empty list remains a no-op for mirror defaults; export with an empty configured list remains a usage error.
- Existing flat cross-platform reference specs will be amended alongside the recognized OpenSpec capability so both current and legacy readers describe the validation contract.

## Risks / Trade-offs

- Configurations that previously relied on silently skipping unknown targets will now fail. The error names the field and the supported names so the user can correct the list before retrying.
- Duplicate entries in mirror defaults will now fail instead of causing repeated mirror selection; no target files or linked configuration are changed before validation.

## Migration Plan

No data migration is needed. Remove unsupported or duplicate entries from `export.targets`, or pass a valid explicit `--target` to preserve the established command-line override path.
