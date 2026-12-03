# Design

## Context

The lockfile and installed package types confirm Vitest and `@vitest/coverage-v8` 4.1.12. Vitest 4 supports `coverage.thresholds` and `coverage.include`; it removed `coverage.all`. The current release workflow runs Jest and Vitest as separate inventories but does not run Vitest coverage.

## Goals / Non-Goals

**Goals:**

- Make the existing four percentages an enforced Vitest gate without changing their values.
- Measure CLI TypeScript and executable workflow JavaScript/TypeScript, including files not imported by the suite.
- Preserve reports, distinguish measured coverage from missing evidence, and keep the gate separate from Jest.

**Non-Goals:**

- Change Jest's inventory or thresholds.
- Lower budgets to obtain a passing baseline.
- Add dependencies, change instrumentation providers, or rewrite existing tests.
- Change package publication, branch protection, or release credentials.

## Decisions

1. Put lines 80, branches 70, functions 75, and statements 80 under `test.coverage.thresholds`. Use explicit include patterns for `cli/src/**/*.{ts,tsx}` and `augment-extensions/workflows/**/*.{js,cjs,mjs,ts,tsx}`. Keep existing exclusions and add workflow examples to the exclusion list. Remove `coverage.all`, which Vitest 4 no longer supports.
2. Keep `test:vitest:coverage` as the public command, backed by a small Node wrapper that invokes the locked local Vitest CLI without a shell. Give each run a unique report directory under the ignored `test-artifacts/` path. Require parseable coverage JSON containing both included source areas and no tests, examples, declarations, or generated output. If the provider or instrumentation cannot produce that inventory, print `Coverage gate did not run; release coverage is unverified.` and exit nonzero. If valid coverage exists but Vitest rejects a threshold, preserve Vitest's failure and report.
3. Add a disposable rehearsal using the same installed Vitest and V8 provider. Its explicit fixture inventory contains one untested production file; the partial run must fail all four 100-percent fixture thresholds, and the fully covered run must pass them. Keep both reports and command output under `test-artifacts/`.
4. Replace the CI Vitest inventory command with the coverage command while retaining a separate Jest step. Run the small rehearsal on one Ubuntu Node 22 matrix entry; every matrix entry runs the actual coverage gate.
5. Release this backward-compatible fix as patch 3.7.1. Synchronize only the root version fields supported by the version script, then update the README badge and current-version summary, publishing guide, and changelog.

## Risks / Trade-offs

- **The explicit production inventory may reveal coverage below an existing budget.** Keep the configured values, retain the failed report, and report measured results instead of weakening the gate.
- **A report directory can otherwise overwrite prior evidence.** Generate a unique path per run and never remove prior `test-artifacts/` entries.
- **A test failure may also prevent a coverage report.** Enable report-on-failure and treat a missing or invalid report as a separate failed, unverified gate.

## Migration Plan

1. Update the Vitest configuration and guarded coverage command.
2. Run the isolated failure and recovery rehearsal, then the full coverage command with a new report path.
3. Update the release workflow and release documentation, synchronize version 3.7.1, and validate the OpenSpec change.
4. If the focused configuration breaks instrumentation, revert that configuration change and keep the CI gate failing with the unverified message until repaired.
