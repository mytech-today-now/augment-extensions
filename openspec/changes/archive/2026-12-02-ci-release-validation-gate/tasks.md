# Tasks

## 1. Workflow and documentation

- [x] 1.1 Inspect repository and GitHub workflow, status, branch-rule, Node.js, platform, and package-consumer evidence; record the verified constraints in the proposal and design.
- [x] 1.2 Add the pinned, read-only push and pull-request workflow with Windows/Linux and maintained Node.js LTS coverage; verify its YAML, permissions, command inventory, failure behavior, and stable aggregate check.
- [x] 1.3 Document the validation workflow, npm-registry access required by the disposable packed consumer, and the separate publication and branch-enforcement steps; verify every documented command matches the workflow.

## 2. Rehearsal and remote evidence

- [x] 2.1 Keep the Jest and Vitest inventories separate; refresh stale Beads, GUI, npm-files, export-version, cross-platform/clean-checkout, and portable npm CLI assertions; run lint, build, typecheck, Jest, Vitest, and packed-consumer checks; inject one isolated unit-test failure, verify the gate fails, restore it, and verify the same gate passes with both test inventories visible.
- [x] 2.2 Push the workflow branch and record successful and failing remote check URLs; inspect current check contexts and branch enforcement without changing settings, and record any authentication limit.
- [x] 2.3 Update the coordination manifest and run strict OpenSpec validation; verify affected files and Beads/OpenSpec links identify only Issue 15.

## Workflow follow-up

- Archived the change after strict validation and implementation review; the archived change and main spec both validate.
- Added the final check URLs and enforcement limits to `bd-zhgt`, closed the task, and completed `bd sync`.
- Committed and pushed only Issue 15 changes, then verified the pushed branch and recovery workflow result.
