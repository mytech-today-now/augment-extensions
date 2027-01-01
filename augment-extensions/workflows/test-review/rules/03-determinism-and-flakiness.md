# Determinism and Flakiness

Look for conditions that can make a test outcome vary across runs or environments. A plausible source of instability is a risk to investigate; it is not proof that the test has failed intermittently.

## Inspect relevant sources of nondeterminism

Consider whether the test depends on:

- Shared mutable state, execution order, or another test's setup and cleanup.
- Uncontrolled concurrency, races, background work, or resource contention.
- Fixed timing assumptions, arbitrary sleeps, or deadlines that do not reflect the operation's contract.
- Random or generated input without a recorded seed or stable expected behavior.
- External services, network access, live accounts, or changing remote data.
- Locale, timezone, clock, environment variables, filesystem layout, or host-specific defaults.
- Incomplete cleanup of temporary data, processes, ports, connections, or global settings.

Apply only the concerns that fit the test. Describe how the dependency can affect the assertion and whether the setup controls it. A clock or random source can be useful when explicitly fixed or injected; its presence alone is not a defect.

```text
Fixed delay: wait 250 ms, then assume the status changed.
Condition wait: wait for the documented ready condition with a bounded timeout.
```

The second line describes a review direction, not a framework API or universal timeout.

## Separate risk from observation

Use precise language:

- **Plausible risk:** the test contains a timing, state, service, or environment dependency that could vary. Cite the source and possible effect.
- **Observed intermittent failure:** provided run records show both success and failure for the same relevant revision and conditions, or other direct evidence establishes intermittency. State the evidence and its limits.
- **Not established:** no execution history or reproduction evidence was provided. Do not call the test flaky and do not claim it was run or reproduced.

When recommending a change, consider deterministic input, condition-based waits, isolated state, explicit environment setup, and reliable cleanup. Follow the test framework and repository conventions; this module does not prescribe a universal retry count or timing value.
