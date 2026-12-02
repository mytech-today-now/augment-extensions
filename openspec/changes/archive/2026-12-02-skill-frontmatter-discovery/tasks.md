# Tasks

## 1. Frontmatter parsing and discovery

- [x] 1.1 Add categorized parser/read errors and implement mixed LF/CRLF delimiter handling, one leading UTF-8 BOM, and exact body preservation; cover LF, CRLF, mixed endings, BOM, no final newline, missing fences, and malformed YAML in `tests/unit/utils/skill-system.test.ts`, then run the focused Vitest command.
- [x] 1.2 Add structured discovery diagnostics with safe relative paths and distinct read failures; test valid LF and CRLF skills alongside a broken file, retained categories, skipped counts, and no content leakage, then rerun the focused Vitest command.

## 2. Skill command diagnostics

- [x] 2.1 Report skipped counts and safe file/category details in skill listing, avoid claiming no skills exist when all files are rejected, and make `augx skill validate` show parse and metadata details with or without an ID; add command tests and run `pnpm exec jest cli/src/commands/__tests__/skill.test.ts --runInBand`.

## 3. Interactive recovery

- [x] 3.1 Show a concise skipped-file notice in the GUI, keep category and selected-skill defaults after a validation or injection failure, and test selectable LF/CRLF skills plus rejected-file summaries and return flows at 80 and 120 columns; run `pnpm exec jest cli/src/commands/__tests__/gui.test.ts --runInBand`.

## 4. Integration verification

- [x] 4.1 Run the requested lint and CLI typecheck commands, validate this OpenSpec change strictly, and inspect the final diff for unintended skill or line-ending changes.

## Workflow follow-up

- Update `.augment/coordination.json` with the Beads task, OpenSpec change, and affected files.
- After all tracked tasks pass, archive the validated OpenSpec change, verify the archived status, close `bd-0wh3`, and run the repository-required Beads and Git synchronization workflow.
