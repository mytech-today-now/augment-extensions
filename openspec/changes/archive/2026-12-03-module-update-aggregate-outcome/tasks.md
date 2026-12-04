# Tasks

## 1. Aggregate update behavior

- [x] 1.1 Return typed succeeded, unchanged, skipped, and failed records; stage candidate manifest changes and report success only after atomic persistence; use safe failure codes, accurate text summaries, a nonzero status, and targeted retry guidance. Verify focused cases for all-success, all-failed, mixed results, and save failure.
- [x] 1.2 Add baseline coverage for unchanged and ahead-of-source modules, no linked modules, unknown selections, a targeted retry, pin reporting, preserved unrelated records, and no global npm install for a modules-only request. Verify with the exact focused Vitest command.

## 2. Integration validation

- [x] 2.1 Run the focused Vitest command, both requested lint runs, the CLI TypeScript check, and strict OpenSpec validation. Inspect the actual CLI failure output with 80 and 120 column PowerShell console settings; record that child `stdout.columns` was undefined and manual TTY/accessibility coverage was not performed.

## Workflow follow-up

- [x] Validate the aggregate requirement, sync it to `openspec/specs/automatic-module-context/spec.md`, and archive this change as `2026-12-03-module-update-aggregate-outcome`.
- [x] Close and sync Beads issue `bd-km1j` after strict spec and archived-change validation passed.
