# Tasks

## 1. Validate and safely persist Beads snapshots

- [x] 1.1 Parse and validate complete JSONL task snapshots, including required fields, unique IDs, supported statuses, and direct or legacy dependency endpoints; verify malformed middle/final lines, read failures, missing IDs, and unresolved references leave the manifest unchanged and never print record content.
- [x] 1.2 Build the candidate manifest only after full snapshot validation, preserve existing relationships and extension keys, and atomically replace the manifest; verify deterministic counts and mocked write/rename failures retain the original manifest.
- [x] 1.3 Require explicit empty-snapshot approval in the utility and CLI, sanitize errors across sync/watch/migration callers, and document the policy in `.beads/README.md`; verify default refusal, both explicit command flags, help text, and the documented zero-task recovery path.

## 2. Verify isolated recovery behavior

- [x] 2.1 Add temporary-directory integration coverage for complete open/closed snapshots and an explicitly approved prune, copying a fixture backup before pruning; verify stable IDs, counts, relationships, custom manifest blocks, and unchanged input fixtures.
- [x] 2.2 Link the Beads task and this OpenSpec change in `.augment/coordination.json` without disturbing other entries; verify the previous unrelated manifest content is unchanged.

## 3. Validate the change

- [x] 3.1 Run the focused Beads sync tests, the requested `tests/tool-parse.test.ts` check, lint twice, CLI TypeScript check, and OpenSpec validation; record actual results and confirm no native Beads database or compatibility input changed during reader tests.
- [x] 3.2 Review changed CLI help and sanitized failures at 80 and 120 columns; confirm whether any manual TTY or accessibility flow applies and report the boundary.

## Workflow follow-up

- Archive the OpenSpec change after all tracked tasks are verified and the change validates.
- Close the single Beads issue only after implementation, checks, and OpenSpec validation are complete.
