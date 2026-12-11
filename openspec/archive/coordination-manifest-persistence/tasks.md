# Tasks

## 1. Shared persistence primitive

- [x] 1.1 Add the shared coordination transaction with exclusive cross-process locking, reread-under-lock mutation, atomic same-directory replacement, cleanup, and bounded timeout; verify with a deterministic two-process race test on the current host.
- [x] 1.2 Add failure-injection coverage proving a failed temp write or rename preserves the previous valid manifest bytes; verify with the focused persistence test.

## 2. Synchronization and file tracking

- [x] 2.1 Route Beads synchronization through the shared transaction while preserving Beads snapshot validation and safe persistence diagnostics; verify the focused Beads tests pass.
- [x] 2.2 Route OpenSpec synchronization and single/batch file tracking through the shared transaction; verify isolated writer tests retain disjoint updates and unknown manifest blocks.

## 3. Mirror and skill registration

- [x] 3.1 Persist mirror entries and skill registrations through the shared transaction, updating only their owned records; verify isolated tests preserve unrelated core and extension data.

## 4. Integration verification

- [x] 4.1 Run the focused persistence, Beads, and writer integration suites plus the CLI TypeScript build; verify OpenSpec validation and report any platform limits not exercised on this host.

## Workflow follow-up

- Archive the change after implementation and verification are complete.
- Close the Beads task before push and sync during the required landing-plane push workflow.
