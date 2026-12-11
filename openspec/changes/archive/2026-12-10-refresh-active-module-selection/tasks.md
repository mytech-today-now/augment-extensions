# Tasks

## 1. Prompt selection transitions

- [x] 1.1 Implement deterministic continuation and topic-change cue handling, and verify prior selections are retained only for continuations with focused transition tests.
- [x] 1.2 Merge current and saved selections by canonical module ID, deduplicate rule paths, and verify repeated prompts and additive module matches do not duplicate output.
- [x] 1.3 Preserve fail-closed handling for unlinked modules and unresolved rule paths, and verify those diagnostics do not restore saved selections.

## 2. Active session state

- [x] 2.1 Persist only rule files included by the final renderer after source validation and context-budget filtering, and verify saved state matches injected modules and paths.
- [x] 2.2 Update active state after prompt and compaction-resume events, and verify current-source recovery, source failures, budget omissions, and state-write failures never restore stale rule content.

## 3. Verification

- [x] 3.1 Run the focused automatic-module-context tests, TypeScript build, lint, and strict OpenSpec validation; record exact results and remaining live-host limits.
- [x] 3.2 Review the final diff and verify unrelated working-tree changes remain untouched and generated content contains no em dashes.

## Verification Notes

- `npm run test:vitest -- tests/automatic-module-context.test.ts`: passed, 53 tests passed and 1 platform-dependent symlink test skipped.
- `npm run build`: passed.
- `npm run lint`: passed.
- `openspec validate refresh-active-module-selection --strict --type change --json`: passed with no issues.
- `openspec validate --specs --json`: passed, 34 specs validated.
- `npm run test:vitest`: 76 test files passed and 7 failed; 1,383 tests passed, 15 failed, and 1 skipped. Failures were outside the changed context-refresh test file and included timeouts, Windows `EPERM`, an export snapshot version mismatch, and upgrade version expectations.
- `git diff --check`: passed. A scan of changed implementation, test, and spec files found no em dashes.
- Live Codex and Claude Code provider activation was not verified. Tests exercise synthetic hook payloads and configuration only.

## Workflow follow-up

- Archive the completed change after validation and sync the resulting specification.
- Close and sync the Beads task after implementation and validation.
- Commit the task-scoped changes, pull with rebase, push, and verify the remote branch is up to date.
