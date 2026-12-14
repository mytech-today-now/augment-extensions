# Tasks

## 1. Runtime validation and regression coverage

- [x] 1.1 Add command-level coverage for absent, empty, valid, mixed, empty-pattern, string, number, and object values; assert malformed values stop before module resolution and preserve existing output. Verify the new cases reproduce the current bug, then pass with `npx vitest run tests/export-e2e.test.ts` after the fix.
- [x] 1.2 Add one runtime validator for `export.ignore`, use it in export and link config validation, and align the coordination-block guidance. Verify with the CLI build and focused mirror-schema tests.

## 2. Repository integration and baseline checks

- [x] 2.1 Link this OpenSpec change and Beads record in `.augment/coordination.json`, then verify the JSON mappings identify the change, task, and affected files.
- [x] 2.2 Run the export glob, dry-run, source-hash, mirror-schema, focused regression, and strict OpenSpec validation commands; confirm the requested focused checks pass and record any unrelated baseline failure before closing the Beads record.

## Workflow follow-up

- Review the completed change before archiving it through OpenSpec.
