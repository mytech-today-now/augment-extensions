# Tasks

## 1. Transactional File Writes

- [x] 1.1 Extend `cli/src/utils/atomic-file.ts` to stage all changed targets and prior bytes, promote each target atomically, verify final states, and restore earlier promotions in reverse order; add isolated tests for target-two promotion failure, staging failure, cleanup failure, recovery paths, and retry convergence. Verify with `npm run test:vitest -- tests/export-atomic-write.test.ts`.
- [x] 1.2 Replace the export command's sequential target loop with one batch transaction while retaining preflight, no-op, dry-run, force, drift refusal, and exit codes; update the command-level second-target failure test to assert rollback and exact diagnostics. Verify with `npm run test:vitest -- tests/export-preflight.test.ts`.

## 2. Acceptance Verification

- [x] 2.1 Run `npm run test:vitest -- tests/export-atomic-write.test.ts tests/export-preflight.test.ts tests/export-e2e.test.ts`; confirm coverage for all four targets, unchanged targets, dry-run, force, drift refusal, injected failures, and recovery on Windows and POSIX.
- [x] 2.2 Run `openspec validate issue-03-export-transaction --strict` and inspect the change's diff whitespace; verify Beads `bd-65je` remains linked and open until acceptance passes.

## Workflow follow-up

- Archive the change after implementation and strict verification are complete, then verify the archived change and canonical spec.
