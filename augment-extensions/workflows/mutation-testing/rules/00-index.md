# Mutation Testing Workflow Index

Use this sequence to assess one defined question about how a selected test suite responds to representative code changes.

1. [Define the question and scope](01-question-and-scope.md).
2. [Establish a trustworthy baseline](02-baseline.md).
3. [Choose and configure a suitable tool](03-tool-selection-and-configuration.md).
4. [Run mutations safely](04-safe-execution.md).
5. [Classify outcomes using the selected tool's definitions](05-classify-outcomes.md).
6. [Interpret the score and evidence limits](06-score-and-evidence.md).
7. [Investigate survivors and improve tests where justified](07-investigate-and-improve.md).
8. [Report and repeat the assessment](08-report-and-repeat.md).

Use the [synthetic run record](../examples/synthetic-run-record.md) to see how raw categories and a tool-specific denominator can be documented. Use the [run record template](../examples/run-record-template.md) to capture a real run under the consuming project's process.

This module provides static guidance only. It does not install tools, run tests, inspect a consumer, enforce a gate, or approve a release. Follow the consuming project's requirements, test policy, security rules, data-handling constraints, and approval authority.
