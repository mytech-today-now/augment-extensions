# Test Review Rules Index

Use the consuming project's requirements, test conventions, privacy rules, and review process as the authority. Scale the review to the specific tests and relevant risks. A review need not cover every possible concern.

```text
scope -> behavior -> assertions -> determinism -> maintainability -> evidence -> findings -> follow-up
```

This sequence is a navigation aid. Skip topics that do not apply and explain material gaps in the review evidence.

1. [Prepare the review](01-prepare-the-review.md): identify test scope, intended behavior, requirements, and local conventions.
2. [Coverage and assertions](02-coverage-and-assertions.md): assess meaningful behavior coverage and whether assertions detect regressions.
3. [Determinism and flakiness](03-determinism-and-flakiness.md): identify plausible instability and distinguish it from observed intermittent failure.
4. [Maintainability](04-maintainability.md): review intent, boundaries, setup, cleanup, isolation, fixtures, data, and coupling.
5. [Evidence and privacy](05-evidence-and-privacy.md): keep claims within inspected or executed evidence and protect sensitive material.
6. [Findings and disposition](06-findings-and-disposition.md): report concrete evidence, likely impact, useful recommendations, and uncertainty.
7. [Follow-up and workflow boundaries](07-follow-up-and-boundaries.md): refresh affected findings and coordinate with related workflows without taking over their purpose.

The [synthetic test review](../examples/synthetic-test-review.md) is illustrative only. It is not a test result, required format, severity scale, or approval record.
