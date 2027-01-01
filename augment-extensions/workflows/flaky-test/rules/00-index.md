# Flaky Test Workflow Rules Index

Use this workflow when a test has produced different outcomes in apparently similar conditions. A failure that passes on a later run is evidence to investigate, not proof that the product is correct or the test is harmless.

The consuming project owns test policy, roles, evidence requirements, permitted quarantine controls, release decisions, and acceptance criteria. No rule here sets a universal attempt count, sample size, quarantine duration, retry policy, or pass threshold.

## Workflow

1. [Confirm and classify](01-confirm-and-classify.md) the observed failure. Preserve what happened and distinguish test instability from product, environment, infrastructure, resource, and unknown causes.
2. [Capture evidence and investigate](02-capture-and-investigate.md) with controlled comparisons, safe artifacts, and explicit uncertainty. Test plausible root causes and support conclusions with observations.
3. [Use bounded quarantine](03-bound-quarantine.md) only where local policy permits it. Keep the exact failure visible, owned, tracked, and due for review or expiry.
4. [Fix and close](04-fix-and-close.md) by correcting the demonstrated cause, verifying against local criteria, removing quarantine, and monitoring for recurrence.

The [fictional incident](../examples/fictional-flaky-test-incident.md) illustrates all four stages. It is not repository evidence or a universal policy.

## Boundaries

This is static guidance. Reading, searching, browsing, or linking it does not detect failures, run tests, alter CI or project policy, enforce quarantine, or approve a release. Do not silently skip tests, blanket-quarantine a suite, retry until green, or report quarantine as a fix or pass.
