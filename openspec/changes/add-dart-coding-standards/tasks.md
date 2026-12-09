# Tasks

## 1. Dart module content

- [x] 1.1 Add the Dart 3.0-compatible module manifest, synchronized metadata, README, changelog, sources, focused rules, and dependency-free examples; verify the declared inventory exactly matches the files on disk.
- [x] 1.2 Add module contract tests for metadata, validation, project-agnostic scanning, search, static browsing, and link lifecycle; verify them with the focused integration test.

## 2. Discovery and package integration

- [x] 2.1 Extend the project-agnostic scanner for Dart source and official Dart documentation hosts; verify source and regression fixtures with module-system tests.
- [x] 2.2 Update the installed-package verifier and maintained catalogs; verify with catalog freshness and `npm run verify:gui-package`.
- [x] 2.3 Update the coding-standards index and coordination manifest; verify OpenSpec deltas and tracked file references.

## 3. Integrated verification

- [x] 3.1 Run the focused Dart module integration test, build, lint, catalog check, OpenSpec validation, and package verifier; record exact results and any toolchain limits.
- [ ] 3.2 Review the final diff, synchronized recursive count, exact inventory, no-em-dash constraint, and clean push result.

## Workflow follow-up

- Archive the completed change and verify the archived specifications.
- Close the Beads task and synchronize Beads after validation and commit.
