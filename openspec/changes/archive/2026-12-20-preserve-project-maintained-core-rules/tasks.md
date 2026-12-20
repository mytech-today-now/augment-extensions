# Tasks

## 1. Rule inspection and recovery coverage

- [x] 1.1 Add exact-byte inspection for the two core installers and cover missing, unchanged, edited, `skipIfExists`, explicit force, and safe failure results in installer tests.
- [x] 1.2 Add only the two core rule paths to lifecycle backup candidates and verify manifest checksums plus byte-exact restore in lifecycle utility tests.

## 2. Safe lifecycle repair

- [x] 2.1 Require interactive approval or `--force-core-rules` for edited rules; cover JSON and noninteractive conflict reporting, missing and unchanged rules, and ensure generic `--force` does not authorize replacement.
- [x] 2.2 Install sequentially, compensate the pair after a second-install failure, and verify confirmed replacement can be rolled back from its lifecycle backup using exact-byte assertions.
- [x] 2.3 Document the scoped flag and recovery output in CLI help and `docs/LIFECYCLE.md`; verify the CLI parses the option and the documented behavior matches tests.

## Workflow follow-up

- Archive the completed change after its implementation checks pass, then validate the archived specs.
