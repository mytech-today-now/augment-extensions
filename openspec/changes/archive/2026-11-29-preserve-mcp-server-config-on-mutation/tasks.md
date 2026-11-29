# Tasks

## 1. Safe configuration loading and mutation

- [x] 1.1 Distinguish a missing file from malformed, unreadable, and structurally invalid configuration; verify load failures are typed and never return an empty server list.
- [x] 1.2 Preserve valid document fields and server order during add, replacement, and removal; verify missing/empty files, repeated add, unknown fields, temporary-write failure, and rename failure in the focused Vitest suite.

## 2. CLI behavior and operator recovery

- [x] 2.1 Verify add/remove command failures exit nonzero and print sanitized diagnostics; verify the focused Jest suite passes and update the root README with the damaged-file recovery path.
- [x] 2.2 Run lint and the CLI TypeScript check, validate the OpenSpec change, and inspect the relevant terminal output at 80 and 120 columns. Record that add/remove have no interactive return or cancel flow if confirmed by the command behavior.

## Workflow follow-up

- After all acceptance checks pass, update coordination metadata, close the linked Beads issue, and archive the validated change.
