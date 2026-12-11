# Tasks

## 1. Persistence Primitives

- [x] 1.1 Add compare-and-save persistence for mirror entries across multiple modules; verify it preserves unrelated coordination data and refuses stale snapshots.
- [x] 1.2 Add atomic extension-config persistence for unlink; verify temporary-write and rename failures preserve the original file.

## 2. Mirror Cleanup Transaction

- [x] 2.1 Preflight all tracked targets and combined Claude stubs, then add rollback for target and stub removal; verify injected filesystem failures restore targets and hand-edited targets abort without mutation.

## 3. Unlink Command Integration

- [x] 3.1 Commit single and collection unlink through one transaction; verify coordination and extension-config save failures roll back and every collection failure position preserves linked state.
- [x] 3.2 Update the active mirror-hook contract for hand-edited target protection and unlink recovery; verify OpenSpec validation and the focused unlink/mirror test suites.

## Workflow follow-up

- Archive the change after implementation and verification are complete.
