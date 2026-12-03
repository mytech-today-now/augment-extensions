# Tasks

## 1. Implement and exercise the Vitest coverage gate

- [x] 1.1 Put the existing four budgets under Vitest 4 `coverage.thresholds`, explicitly include CLI and executable workflow source, and preserve appropriate exclusions; verify the installed configuration types accept the resulting configuration.
- [x] 1.2 Add a shell-free coverage runner that writes each report to a unique `test-artifacts/` directory and fails with the specified unverified message when the provider or measured source inventory is unavailable; verify a valid threshold failure retains Vitest's nonzero result.
- [x] 1.3 Add the disposable under-covered and fully covered fixture rehearsal; verify all four metrics fail and then pass and that an untested production fixture is present in the report.

## 2. Integrate CI and release documentation

- [x] 2.1 Run the Vitest coverage gate separately from Jest in the release workflow and run the fixture rehearsal once on Ubuntu Node 22; validate the workflow structure and script arguments.
- [x] 2.2 Bump the patch to 3.7.1, synchronize package metadata, and update the README, publishing guide, and changelog; verify all current-version references agree.

## 3. Verify the complete change

- [x] 3.1 Run the bounded real Vitest coverage command into a new report directory; record its actual percentages, confirm the report contains the intended suites and excludes tests/generated sources, and retain the report even if a configured threshold fails.
- [x] 3.2 Run lint twice, CLI typechecking, focused fixture verification, and strict OpenSpec validation; record each actual result and verify the Beads and OpenSpec records before closeout.

## Verification Record

- Vitest 4.1.12 ran 77 test files: 1,304 passed and 1 was skipped. The valid report covered 116 production files and reported 51.74% statements, 48.16% branches, 58.94% functions, and 50.41% lines. The run exited nonzero because each preserved global threshold was missed; the wrapper retained that failure and did not print the unverified-coverage message.
- The report included the CLI entry and executable workflow runtime and contained no test, example, declaration, config, or generated `dist/` paths. Configured exclusions also include `node_modules/`, `**/__tests__/**`, `**/*.test.*`, `test-all.ts`, `benchmarks/`, and `scripts/`. Reports remain under ignored `test-artifacts/vitest-coverage/run-1796322697428-17564-16a44a9368e2/`.
- The disposable rehearsal passed all four below-threshold and recovery assertions, rejected incomplete source inventory, and rejected an unsupported provider with `Coverage gate did not run; release coverage is unverified.`
- Both lint runs, CLI typechecking, and strict OpenSpec validation passed. Workflow YAML and command routing were validated locally.
- No CLI command, interactive prompt, terminal error, or return/cancel path changed; 80/120-column interactive TTY and accessibility checks were not applicable and were not run.

## Workflow follow-up

- Archive the validated change after syncing and verifying its `ci-release-validation` spec delta.
- Close and sync the matching Beads issue after verification.
- Commit only the Issue 17 and patch release changes, then push the requested fast-forward to `origin/main` and verify the remote ref.
