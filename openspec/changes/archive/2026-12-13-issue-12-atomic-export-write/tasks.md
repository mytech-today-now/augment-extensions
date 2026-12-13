# Tasks

## 1. Shared Atomic Writer

- [x] 1.1 Extract the existing same-directory staged write, flush, close, and rename sequence into a reusable helper; keep coordination manifest error mapping and verify its persistence tests pass.
- [x] 1.2 Use the helper for LF-normalized export output, report failed destinations as unchanged, and add isolated temp-write, replacement-failure, and exact-LF regressions; verify custom output, force, no-op, and hand-edit refusal behavior.

## 2. Integration Verification

- [x] 2.1 Run focused export and atomic-persistence Vitest suites, validate the OpenSpec change, and review the complete diff for unintended content changes.
