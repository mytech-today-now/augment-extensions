# Design

## Context

See `proposal.md` and the `cross-platform/export-configuration` delta. `export.ts` casts parsed coordination data to `ExportBlock`, while `link.ts` has a separate runtime check for `export.ignore`. Type declarations therefore do not protect export from scalar and mixed values, and the two consumers can disagree about valid patterns.

## Goals / Non-Goals

**Goals:**

- Give export and link one runtime validator for the optional `export.ignore` field.
- Validate export configuration before module resolution, destination planning, or writes.
- Keep absent and empty arrays on the existing default exclusions and preserve provided valid patterns byte-for-byte.

**Non-Goals:**

- Validate glob syntax or change matcher semantics.
- Change target selection, source-hash encoding, generated content, dry-run, or drift handling.
- Change which ignore patterns the mirror materializer uses.

## Decisions

- Add `validateExportIgnore(value: unknown)` beside `validateExportTargets` in `cli/src/types/coordination-export.ts`. It returns `undefined` for an absent field and a copied array for valid input. It rejects non-arrays and entries that are not strings or whose trimmed length is zero. It preserves each accepted string unchanged.
- Reuse the validator in `link.ts` and `export.ts`. Export validates immediately after loading the export block, before selecting adapters or calling `resolveLinkedModules`; only its validated return value can be selected for the matcher. An absent or empty validated array continues to select `DEFAULT_EXPORT_IGNORE`.
- Use a fixed diagnostic naming `.augment/coordination.json` and `export.ignore`, with a safe correction step. Do not interpolate invalid values or caught exception details.
- Add the behavior to the existing `cross-platform/export-configuration` contract and align the coordination-block reference. Use the existing Vitest temporary-project harness to cover input shapes, pre-resolution rejection, and unchanged outputs.

## Risks / Trade-offs

- Rejecting whitespace-only entries is stricter than checking only `length > 0`; such patterns are not useful globs, and rejecting them avoids accepting visually empty configuration. Nonempty patterns are passed unchanged.
- An empty array remains valid and selects the existing defaults, matching current export behavior.

## Migration Plan

No migration is needed. Projects with valid arrays continue to work; projects with scalar, mixed, or empty-string values receive a usage error that points to the field to correct.
