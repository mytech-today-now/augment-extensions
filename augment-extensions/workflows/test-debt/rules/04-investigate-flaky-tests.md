# Investigate Flaky Tests

## Confirm what happened

Separate observed intermittent failures from plausible sources of nondeterminism. Preserve the initial result and relevant conditions, including revision, environment, order, parallelism, inputs, seed, dependencies, and available logs or artifacts when they matter. Protect sensitive material according to local policy.

Reproduce and compare conditions before concluding that a test is flaky. Consider shared state, races, timing, clocks, randomness, order dependence, resource contention, external services, unstable fixtures, and cleanup. These are investigation leads. Confirm a cause with evidence before choosing a permanent fix.

Use this sequence when investigating a candidate:

1. Record the first failure and the conditions that are known.
2. Identify a plausible difference or cause, such as shared state, timing, or an external dependency.
3. Compare controlled runs that can support or weaken that explanation.
4. Record whether the cause is confirmed, suspected, or still inconclusive.

## Avoid hiding the signal

Do not conceal a failure by weakening assertions, silently retrying until green, increasing a timeout without evidence, skipping the test, or presenting a quarantined test as resolved. If local policy already permits quarantine, keep it narrow and visible, record the reason and owner, preserve failure visibility, and set the required review or expiry point and removal criteria.

Use the [Flaky Test workflow](../../flaky-test/README.md) for its detailed investigation, quarantine, and closure process. This rule only helps classify the item in the debt backlog and select a safe next step.

## Record the result

State whether the cause was confirmed, remains suspected, or is inconclusive. Record the permanent change, verification conditions, remaining limits, and any still-active exception. A later passing run alone does not prove the first failure harmless or the test stable.
