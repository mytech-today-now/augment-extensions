# Tasks

## 1. Baseline and Failure Evidence

- [x] 1.1 Run `npm run test:vitest -- tests/unit/utils/lifecycle.test.ts tests/unit/commands/lifecycle.test.ts` before implementation and record the baseline result (2 files, 36 tests passed).
- [x] 1.2 Add a disposable multi-file fixture with byte and mode snapshots plus deterministic replacement failure; run it against the current implementation and confirm that the exact-state assertion exposes the mixed project before changing production code (the second replacement failure left `.augment/extensions.json` with non-matching bytes).

## 2. Recovery Transaction

- [x] 2.1 Persist pre-restore file contents, modes, and absent-target records beneath a confined recovery directory, flush recovery files before mutation, and verify preparation failures leave targets unchanged with an injected flush failure.
- [x] 2.2 Compensate committed targets in reverse order while preserving the extensions config lock and atomic write behavior; verify first, second, middle, and last replacement failures restore exact bytes and modes.
- [x] 2.3 Retain recovery materials and return an explicit partial-recovery error when compensation fails; verify the error names affected relative paths and the recovery directory.
- [x] 2.4 Complete success, missing-target, checksum-before-write, and symlink/no-follow regressions; verify successful multi-file restore removes temporary recovery material and preserves backup validation.

## 3. Integration Verification

- [x] 3.1 Run the focused lifecycle and extensions-config transaction suites, then run the CLI TypeScript check, targeted lint, and `git diff --check`; all passed (70 tests, type check, targeted lint, and diff check).
- [x] 3.2 Verify fixture cleanup is confined to `TestEnvironment` temporary project roots and update coordination metadata for the OpenSpec change and affected files.

## Workflow follow-up

- Sync the verified lifecycle-backup-restoration delta into the canonical spec, then archive this completed change.
