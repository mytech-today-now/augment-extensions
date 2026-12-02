# Tasks

## 1. Regression Coverage

- [x] 1.1 Add state-transition tests for pinned and unpinned bulk updates, targeted alias updates, and unavailable pinned or source versions; verify them with the focused update test suite.
- [x] 1.2 Add malformed-manifest, persistence-failure, and byte-stable no-op tests, and verify explicit `use --version --pin` selection remains covered by the module-management tests.

## 2. Update Command Behavior

- [x] 2.1 Validate the complete manifest before processing, skip pinned records with the required explanation and separate count, and verify the focused update and module-management tests pass.
- [x] 2.2 Stage changed manifests safely and defer success output until persistence succeeds; verify failure preserves the previous manifest bytes and emits no update-success line.

## 3. Consumer Integration and Verification

- [x] 3.1 Add temporary-project CLI integration coverage at 80 and 120 columns for bulk and targeted updates, `list --linked` and `show linked`, no-op byte stability, and explicit pin selection; verify the integration suite passes.
- [x] 3.2 Run the requested unit suites, CLI TypeScript check, lint, and strict validation of this OpenSpec change; record exact results and remaining TTY limitations.

## Workflow follow-up

- Archive the validated change after implementation and verification are complete.
- Close the linked Beads issue only after the accepted behavior and checks are verified.
