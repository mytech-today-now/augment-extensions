# Test Gate

## Select behavior-based coverage

Use the project's test configuration and instructions to find its real test commands.

1. Run focused tests for changed behavior.
2. Run relevant regression and integration tests for affected boundaries.
3. Include broader suite coverage when project policy or change risk requires it.
4. Use the established harness, deterministic fixtures, and disposable paths.

Tests should exercise observable outcomes, important failure paths, and meaningful boundary conditions. Do not weaken valid assertions, alter unrelated fixtures, or treat a mock-only assertion as proof of behavior beyond the mock boundary.

## Interpret test evidence

Record the exact command, selected test files or suite, runtime when relevant, and observed pass, failure, skip, or cancellation counts. A focused test result supports only the behavior and scope it exercised. A build is not a test result.

Example evidence entry, with values taken from the consuming repository:

```text
Gate: Tests
Command: [exact configured test command]
Scope: [test files or suites actually run]
Result: [observed pass, failure, skip, or cancellation counts]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

If a required test fails, is skipped unexpectedly, is blocked by an unavailable dependency, or did not cover required behavior, record that result and stop before commit or export. Make authorized fixes and rerun the affected tests.
