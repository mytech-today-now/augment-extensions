# Tasks

## 1. Bound process output

- [x] 1.1 Add a configurable combined byte ceiling with a 262144-byte default, safe capture failures, and bounded direct-child termination; verify with fault-injection tests covering stdout, stderr, alternating chunks, multibyte boundaries, exactly-once settlement, termination, and timer cleanup.
- [x] 1.2 Make overflow and timeout fail help generation, show the requested bounded warnings from initialization, and retain the old generated file; verify with a synthetic noisy child and an existing `COMMAND_HELP.md` fixture.

## 2. Verify process behavior and compatibility

- [x] 2.1 Add synthetic-child integration coverage for normal output, empty output, timeout, spawn failure, exact-limit output, complete exit metadata, and literal argv; run the focused process and help integration tests.
- [x] 2.2 Run the requested focused Vitest command, lint, and CLI TypeScript check; validate this OpenSpec change in strict mode and record the outcomes in the Beads issue.

## Workflow follow-up

- Archive the change after all tracked tasks pass and verify the archived result.
