# Design

## Context

See [proposal.md](proposal.md) for motivation and [specs/cross-platform/export-configuration/spec.md](specs/cross-platform/export-configuration/spec.md) for observable behavior. `export.ts` currently checks file existence, then catches read and parse failures as though the optional configuration were absent. Existing validators already reject invalid `export.ignore` and `export.targets` values before module resolution.

## Goals / Non-Goals

**Goals:**

- Distinguish a genuinely absent optional file from a present file that cannot be read, parsed, or structurally interpreted.
- Reuse the export command's existing usage-error path and return before module resolution or output planning.
- Keep the existing fallback for an absent `export` block and the existing `DEFAULT_EXPORT_IGNORE` semantics.

**Non-Goals:**

- Change glob matching, default exclusions, mirror configuration handling, or the export output format.
- Add a dependency or expose parser and filesystem exception details.

## Decisions

- Probe the path with `lstat` and treat only `ENOENT` as an absent optional file. Report other inspection and read failures through a safe configuration error. This avoids using `existsSync` as a proxy for readability and also catches broken or inaccessible present paths.
- Parse the file separately and require a non-array JSON object. If `export` is present, require it to be a non-array object; an omitted property remains valid. Keep detailed field validation in the existing `validateExportIgnore` and `validateExportTargets` functions.
- Catch loader and validator errors together in `exportCommand`, print a concise usage diagnostic, and return `EXIT.USAGE` before target planning or module resolution. Diagnostics identify `.augment/coordination.json` and the repair action without including raw data or low-level errors.

## Risks / Trade-offs

- Projects that previously relied on explicit-target export silently ignoring a malformed file will now need to repair or remove that file. This is the intended fail-closed behavior; absent optional configuration still uses the existing defaults.

## Migration Plan

Fix the JSON syntax, restore read access, or remove the optional file if it is not used. Then rerun the same export command. No output migration is required.
