# Tasks

## 1. Implement and document read-only Beads readiness

- [x] 1.1 Replace legacy Beads file creation with a bounded, read-only embedded-Dolt readiness check for explicit Beads init and detected Beads in plain init; add focused cases for missing CLI, uninitialized/non-native state, ready state, and no Beads writes, then run the init Jest suite.
- [x] 1.2 Update CLI help, README usage, and root agent guidance to describe Beads init as a readiness check; verify the text no longer promises creation of legacy files.

## 2. Verify integration and tracking

- [x] 2.1 Run the focused Jest command and TypeScript build, then use an isolated disposable Beads store to compare identity and issue count before and after `augx init beads`; validate the OpenSpec change.
- [x] 2.2 Link the implementation files and OpenSpec capability to the verified Beads task in `.augment/coordination.json`; verify the manifest parses and `bd show` reports the final task status.
