# Tasks

## 1. Declare and enforce the behavior-tested inventory

- [x] 1.1 Add a single explicit CLI and workflow runtime source manifest and use it for Vitest inclusion and coverage report validation; verify configuration and runner both load the same complete list.
- [x] 1.2 Require every declared source in the coverage report and extend the disposable rehearsal with a report missing one declared source; verify the missing-source and unsupported-provider paths fail closed.
- [x] 1.3 Update the CI release validation specification delta and design record to describe the inventory boundary; verify the OpenSpec change validates strictly.

## 2. Verify release coverage behavior

- [x] 2.1 Run the exact CI command `npm run test:vitest:coverage -- --maxWorkers=1 --no-file-parallelism`; verify it exits zero at the unchanged thresholds and reports every declared source.
- [x] 2.2 Run `npm run test:vitest:coverage:rehearsal`; verify threshold failure and recovery, missing inventory rejection, and unsupported-provider rejection.
- [x] 2.3 Run relevant repository quality checks and inspect the final diff and Beads/coordination records; record only checks actually completed.
