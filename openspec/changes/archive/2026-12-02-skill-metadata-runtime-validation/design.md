# Design

## Context

See `proposal.md` for the motivation and `specs/skill-dependency-resolution/spec.md` for the behavior contract. The parser currently has safe YAML syntax handling and discovery diagnostics, while the loader resolves through discovery and the GUI already returns to the selected skill flow after recoverable injection errors.

## Goals / Non-Goals

**Goals:**

- Establish one runtime metadata guard that protects parsing, discovery, loading, validation, and injection.
- Preserve extension keys and the source body while rejecting invalid known fields.
- Carry only safe, actionable field diagnostics to CLI and GUI callers.

**Non-Goals:**

- Redesign dependency resolution, skill identifiers, or the metadata format.
- Coerce old or invalid metadata, add a schema package, or rewrite source skill files.

## Decisions

1. **Validate as `unknown` with explicit guards, then narrow.** Check that the YAML root is a plain mapping before reading properties. Validate required strings, supported categories, semantic version text, the finite integer budget range, and every known optional field. This keeps runtime checks independent of TypeScript declarations and avoids adding a schema dependency.
2. **Retain the original mapping after validation.** Do not construct a projected object. This preserves extension keys, optional-field absence, and current command tokenization while ensuring every known consumed field has the required shape.
3. **Represent shape failures as safe parse diagnostics.** Add an invalid-metadata file error with static field/type descriptions. Discovery records these details and an internal identifier only when it is a string, allowing the loader to match a selected or referenced invalid skill without printing that value. CLI validation displays the details; injection throws the typed error before traversal or token arithmetic.
4. **Keep recovery in existing command flows.** The skill command prints the typed message and exits with failure. The GUI handles the same error in its injection catch path and returns to the current skill action, where the user can retry or browse back. Read failures remain categorized as I/O errors.

## Risks / Trade-offs

- **[Risk] Existing metadata may contain incorrectly typed optional values →** Discovery diagnostics name the file and expected field type; unknown extension keys remain untouched.
- **[Risk] A malformed dependency may otherwise be treated as missing →** Match rejected metadata by its validated identifier or safe filename and abort resolution before consuming its fields.
- **[Risk] Error details could reveal metadata values →** Construct messages from static field names and expected types only; never include YAML values, body text, or command environment data.

## Migration Plan

No file migration is needed. Invalid skill files are skipped with actionable validation output until their owners correct the source; valid metadata and content retain their current behavior.
