# Test Debt Workflow Rules Index

Follow the consuming project's requirements, test policy, ownership, tracker, and release process. The index is a navigation aid. Apply the rules that fit the evidence and the item being addressed.

```text
baseline -> identify -> record -> classify -> prioritize -> remediate -> verify -> revisit
```

1. [Find and record debt](01-find-and-record-debt.md): establish a baseline, locate gaps, and preserve evidence and uncertainty.
2. [Classify and prioritize](02-classify-and-prioritize.md): describe the debt and select work using local risk and ownership.
3. [Reduce missing coverage and fragility](03-reduce-coverage-and-fragility.md): protect observable behavior and improve fragile or weak tests.
4. [Investigate flaky tests](04-investigate-flaky-tests.md): reproduce and diagnose intermittent failures before changing behavior or policy.
5. [Improve feedback time](05-improve-feedback-time.md): profile slow tests and compare safe improvements with a baseline.
6. [Verify and revisit](06-verify-and-revisit.md): record actual outcomes and keep open questions and follow-up visible.

Use the [optional record template](../examples/debt-record-template.md) when it helps. Adapt it to an existing issue tracker rather than creating a required new process. The [synthetic backlog](../examples/synthetic-test-debt-backlog.md) illustrates one possible application and is not project evidence.

## Quick check

Before selecting work, confirm that the item states:

- The behavior or suite area affected and its debt category.
- The evidence collected, its source, and what it does not establish.
- The possible impact and current protection.
- Why this item is prioritized now or deferred.
- A bounded next action and the evidence that would show its result.

Do not infer absence of debt from a green test run, a high coverage percentage, or missing measurements.
