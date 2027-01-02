# Improve Test Feedback Time

## Establish and profile the cost

Use duration history and a comparable baseline to identify where feedback time is spent. Record the relevant revision, environment, scope, and variability. Profile before optimizing to distinguish test execution from expensive setup, repeated work, resource contention, or external dependencies. A single runtime measurement does not establish a trend or root cause.

When a slow test is part of the backlog, consider whether the cost affects local development, review, or another important feedback loop. Do not assume that end-to-end tests, integration tests, or any other layer is unnecessary solely because it takes longer.

For a selected slow-feedback item:

1. Capture comparable duration evidence and the feedback loop it affects.
2. Profile the relevant test, setup, or suite to locate the cost.
3. Choose a change supported by that profile and check its correctness and isolation effects.
4. Measure again under comparable conditions and record noise or environment differences.

## Optimize while preserving protection

Choose changes supported by profiling and compatible with correctness and test isolation. Depending on the suite, these may include reducing redundant setup, reusing safe immutable work, selecting relevant tests for a bounded feedback loop, or parallelizing independent cases. Check shared state, ordering, resource use, and cleanup before increasing parallelism.

Avoid dropping meaningful scenarios, weakening assertions, hiding failures, or splitting suites in a way that makes required checks easy to miss. Measure the result under reasonably comparable conditions and describe noise or environment drift.

Use [Performance Testing](../../performance-testing/README.md) only when the question concerns the workload performance of the system under test. Test-suite runtime and product performance are different measures.
