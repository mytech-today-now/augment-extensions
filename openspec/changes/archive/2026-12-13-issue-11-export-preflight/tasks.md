# Tasks

## 1. Preflight Selected Outputs

- [x] 1.1 Separate destination planning and preflight from writes, then add a target-all regression proving that later drift leaves all outputs unchanged by comparing their SHA-256 hashes before and after; verify with `npx vitest run tests/export-preflight.test.ts`.

## 2. Report Commit-Time Failures

- [x] 2.1 Stop after the first write error and report completed, possibly partial, and unprocessed paths with safe recovery guidance; inject a second-write failure and verify the exact path report with `npx vitest run tests/export-preflight.test.ts`.
- [x] 2.2 Cover the explicit single-target `--output` path and multi-target conflict behavior in the focused export tests; verify the custom path is written and rejected combinations create no output.

## 3. Integration Verification

- [x] 3.1 Run the export multi-target, dry-run, no-op, force, drift, configured-target, and output-path suites; confirm generated output hashes remain stable and all focused tests pass.
- [x] 3.2 Run `npm run build`, `npm run lint`, and strict OpenSpec validation for this change; report any unavailable checks or platform limits.

## Workflow follow-up

- Sync the new capability to the main spec and archive this change after implementation and verification are complete.
