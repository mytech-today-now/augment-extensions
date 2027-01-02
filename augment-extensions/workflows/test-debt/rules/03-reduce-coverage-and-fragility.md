# Reduce Missing Coverage and Fragility

## Protect the observable contract

For missing coverage, identify the behavior users or connected components can observe and the project requirements that define it. Add the smallest useful test that would fail for a relevant regression. Include meaningful failure, validation, and boundary behavior where those risks matter. Prefer a focused case over duplicating tests that already establish the same contract.

Map the requirement and risk to a concrete scenario, assertion or oracle, and expected result. Use [Test Generation](../../test-generation/README.md) when detailed case planning is useful. Follow project conventions for test level, fixtures, and commands.

## Improve brittle or weak tests

First identify the fragile dependency and confirm whether it is required by the behavior under test. Then consider a proportionate change such as:

- Assert against a stable contract or behavior instead of an incidental internal detail.
- Use deterministic setup for relevant clocks, randomness, order, and concurrency.
- Isolate mutable state and external dependencies; make setup and cleanup explicit.
- Replace unstable fixtures or broad snapshots with checks that explain the intended outcome.
- Strengthen a weak assertion only when it would detect a meaningful failure and the expected behavior is supported by requirements.

Do not rewrite a test merely because its implementation is unfamiliar. Preserve coverage that protects important behavior and follow the consuming project's human review process. Use [Test Review](../../test-review/README.md) for a detailed assessment of a specific test.

## Keep evidence honest

A passing new test demonstrates only the exercised scenario under its recorded conditions. It does not show that adjacent behavior is covered or that all related debt is resolved. Record what the test protects, what remains outside its scope, and which checks were actually run.
