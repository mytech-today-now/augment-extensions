# Proposal

## Why

Skill frontmatter is parsed from YAML, but a TypeScript cast does not validate its runtime shape. Malformed budgets and dependency declarations can therefore pass validation and fail later during token accounting or dependency traversal, with errors detached from the source metadata.

## What Changes

- Validate the YAML root and every known metadata field before returning a `Skill` from parsing or discovery.
- Require a finite integer `tokenBudget` from 500 through 10000, and correctly typed optional fields and identifier arrays.
- Report invalid metadata with safe field names and expected types, before injection or dependency traversal.
- Preserve supported categories, prerelease versions, command tokenization, absent optional fields, and unknown extension fields.
- Keep the interactive skill flow available after validation failures so users can correct metadata and retry.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill-dependency-resolution`: require runtime metadata validation before a skill is exposed, traversed, or injected.

## Impact

The change affects `cli/src/utils/skill-system.ts`, skill and GUI command error reporting, their unit tests, and the existing skill dependency resolution specification. It adds no dependencies or metadata coercion.
