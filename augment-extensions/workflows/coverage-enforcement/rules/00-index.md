# Coverage Enforcement Workflow Index

Use these rules to turn coverage measurements into a project-owned and reviewable policy. Coverage percentages are evidence about a defined scope, not a complete judgment of software quality.

1. [Understand the measures and verify the scope](01-measurement-and-scope.md).
2. [Set separate thresholds from project evidence](02-select-thresholds.md).
3. [Connect the measurements to the existing gate and report](03-enforce-and-report.md).
4. [Interpret mutation measurements using the tool's definitions](04-mutation-measurements.md).
5. [Protect scope and test integrity](05-exclusions-and-metric-integrity.md).
6. [Review policy changes, records, and exceptions](06-policy-changes-and-exceptions.md).

Use the [policy record template](../examples/coverage-policy-record-template.md) to plan a policy or record its evidence. The [synthetic policy record](../examples/synthetic-coverage-policy-record.md) shows illustrative values, not recommendations.

For detailed mutation-run planning and survivor investigation, consult the consuming project's rules and `workflows/mutation-testing`. For general verification requirements, consult `workflows/quality-gates`.

This module provides static guidance only. It does not run checks, install tools, configure CI, change a consumer's policy, enforce a gate, or approve a release.
