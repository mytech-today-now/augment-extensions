# Tasks

## 1. Root-scoped OpenSpec reconciliation

- [x] 1.1 Pass the supplied OpenSpec root from migration into record application and use root-contained resolution for source checks and archive lookup; add an absolute temp-root regression covering existing, archived, and newly discovered entries with exact reconciliation counts.
- [x] 1.2 Distinguish a missing OpenSpec root from unreadable input, sanitize directory and source-file read failures, and add isolated fault injection proving migration fails before the manifest updater runs while preserving exact prior manifest bytes.

## 2. Verification and coordination

- [x] 2.1 Run the focused coordination persistence and Beads migration suites; verify backup bytes, rollback behavior, and one shared transaction on success, and record exact commands and outcomes.
- [x] 2.2 Update the coordination manifest for `bd-l9j5` and all affected files; validate JSON and confirm the Beads record and OpenSpec change status.
- [x] 2.3 Archive the completed OpenSpec change after validation, refresh coordination paths for the archived artifacts, and verify the archive and canonical spec.
