# Review and Report

## Review the Matrix and the Tests

After drafting tests, compare them with the coverage matrix in [the planning rule](01-scope-and-coverage-goals.md). Confirm that each acceptance criterion and material risk has a case or an explicit gap. Check that the assertion or oracle distinguishes the expected behavior from a relevant regression.

Review the tests for clarity, isolation, determinism, setup and cleanup, safe data, representative boundaries, and meaningful failure paths. Remove duplicate cases that add no distinct evidence. Follow the consuming project's process for an independent assessment of test quality.

1. Confirm each matrix row points to a test or a stated gap.
2. Inspect the assertion, fixtures, boundary, and expected result.
3. Compare the final report with commands and results that actually occurred.

## Run Project Checks and Inspect Coverage

Read the consuming project's configured commands and run the applicable checks when authorized and available. Do not assume this module installs or selects a runner. Follow existing line, branch, mutation, or other coverage thresholds. Use reports to locate missed branches and cases, then decide whether an uncovered path matters to the requirements or risks.

Coverage measures are evidence about what was exercised. They do not establish that assertions are strong, that behavior is correct, or that every material risk is covered. Never change project thresholds only to make a check pass.

## Report Outcomes Precisely

Use the consuming project's outcome vocabulary. Distinguish a check that passed or failed from one that was skipped, unavailable, or unverified. Record the actual command or test identity, scope, relevant environment, substitutions, result, and remaining gaps. Do not report a check that did not run as passed. Keep claims within the boundary the test actually exercised.

The [fictional example](../examples/fictional-text-normalization-plan.md) is a plan, not execution evidence. For configured pre-action check policy, see [Quality Gates](../../quality-gates/README.md).

```text
check: repository-configured unit command
scope: selected module and changed behavior
outcome: skipped because the required tool was unavailable
gap: behavior remains unverified; this is not a pass
```
