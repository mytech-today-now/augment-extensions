# Tasks

## 1. Shared Claude file ownership

- [x] 1.1 Expose managed-block inspection without changing existing adapter behavior, and verify malformed markers and digest states with focused unit coverage.
- [x] 1.2 Add a shared Claude file parser and merger for aggregate and include regions, legacy stubs, safe legacy aggregate handling, and exact surrounding bytes; verify digest, invalid UTF-8, ambiguity, and idempotency cases.

## 2. Export and mirror integration

- [x] 2.1 Route default Claude export through the shared model, preserve aggregate timestamps on no-op exports, and update the Claude golden; verify `tests/export-e2e.test.ts` passes.
- [x] 2.2 Route mirror add and unlink through the shared model and one atomic `CLAUDE.md` replacement; verify both operation orders, two stubs with one unlink, edited-region refusal without byte changes, rollback, and Windows copy fallback in `tests/mirror-transaction.test.ts`.

## 3. Coordination and acceptance

- [x] 3.1 Link `bd-fx4f` and the new OpenSpec capability to affected files in `.augment/coordination.json`; verify the manifest parses and contains the expected task/spec/file mappings.
- [x] 3.2 Run `npm run test:vitest -- tests/export-e2e.test.ts tests/mirror-transaction.test.ts` and `openspec validate coordinate-claude-aggregate-and-mirror-ownership --strict`; record outcomes and fix any failures before closing the Beads issue.

## Workflow follow-up

- Archive the change after verification, then verify the archived capability spec and task counts.
