# Tasks

## 1. Durable Recovery

- [x] 1.1 Add a flushed, atomic write-ahead journal for planned mirror target changes; verify journal creation failure leaves every target unchanged.
- [x] 1.2 Add ownership-checked, idempotent journal reconciliation that preserves edited targets and committed ownership; verify prior-state, completed-state, conflict, and retry scenarios in mirror transaction tests.

## 2. Integration and Regression Coverage

- [x] 2.1 Run recovery before link, copy-refresh, and unlink mirror mutations; add a child-process termination failpoint after the first target write and an edited-target-before-recovery case, then verify `npx vitest run tests/mirror-transaction.test.ts`.
- [x] 2.2 Run mirror, link, unlink, and recovery suites; verify `npx vitest run tests/mirror-transaction.test.ts tests/mirror-idempotent.test.ts tests/mirror-generated-drift.test.ts tests/mirror-symlink-fallback.test.ts tests/unit/modules/link-command.test.ts tests/unit/modules/link.test.ts tests/unit/modules/unlink.test.ts` passes and validate the OpenSpec change.
- [x] 2.3 Link the Beads record, OpenSpec change, and affected files in `.augment/coordination.json`; verify the manifest parses and `bd show bd-4tw1` reports the expected OpenSpec link and status.

## Workflow follow-up

- Archive the change after implementation review and verification.
