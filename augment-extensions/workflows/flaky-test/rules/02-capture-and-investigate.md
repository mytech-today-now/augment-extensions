# Capture Evidence and Investigate the Cause

## Record enough context to compare runs

Use the consuming project's task, incident, or test record. Capture what is available and identify gaps:

| Evidence | Useful details |
| --- | --- |
| Test identity | Stable suite, file, case, parameter, shard, and invocation identifiers used by the project. |
| Revision | Commit or source revision, working tree changes, and relevant build or artifact identity. |
| Environment | Operating system, runner or container image, runtime, framework, browser or device where applicable, dependency versions, configuration, and service versions. |
| Execution | Command, test selection, serial or parallel mode, worker count, order, shard, retries if configured, and whether the run was local, CI, mocked, simulated, or otherwise substituted. |
| Inputs | Seed, generated data, fixtures, locale, time source, feature flags, and external responses when relevant and safe to record. |
| Outcomes | Attempt count, each observed result, failure signature, duration when useful, and any skipped, timed out, cancelled, or unavailable attempt. |
| Artifacts | Sanitized logs, traces, screenshots, reports, or metrics that support a specific observation, with their source and access limits. |

Do not fill missing details by guessing. Mark incomplete fields and explain when evidence came from a substitute environment. A mock or simulation can test the exercised boundary but does not prove behavior against the replaced dependency.

## Protect logs and artifacts

Use synthetic or appropriately de-identified data where possible. Before sharing evidence, remove secrets, access tokens, credentials, personal data, and sensitive customer or production values. Check embedded request headers, URLs, environment dumps, screenshots, traces, and attachments, not only the visible error message. Follow local access, retention, and incident-handling policies. Restrict artifacts to people who need them and record references rather than copying sensitive content into a broad issue.

## Test root-cause hypotheses

Treat each item as an investigation lead, not an assumption. Select comparisons that isolate the suspected factor and explain what the result can and cannot establish.

| Possible lead | Evidence to examine |
| --- | --- |
| Shared state or order dependence | Run the test with relevant neighbors, in a different order, and in isolation. Inspect shared fixtures, databases, files, caches, environment variables, and cleanup. |
| Concurrency or race condition | Compare supported serial and parallel modes, inspect shared writes and synchronization, and capture ordering or timing evidence. |
| Nondeterministic data, clocks, or randomness | Record seeds and generated inputs. Check time zones, clock sources, expiry boundaries, ordering assumptions, and whether controlled inputs reproduce the result. |
| External dependency | Record dependency health and version. Compare an approved fake or stub with the real isolated dependency when safe, and state the limits of each result. |
| Resource limits or contention | Compare runner capacity and relevant memory, CPU, disk, port, lock, rate-limit, and queue signals. Do not infer a test defect from a busy runner alone. |
| Isolation, fixtures, or cleanup | Inspect setup and teardown ownership, collisions between workers, incomplete cleanup, and reuse of mutable objects or identifiers. |
| Timeouts | Capture actual duration, dependency latency, and runner load. A larger timeout may reduce a symptom while leaving the cause unresolved. |
| Unstable selectors or asynchronous UI behavior | Capture the rendered state, selector uniqueness, wait conditions, event ordering, and relevant browser or device context without assuming the UI is the only cause. |

## Investigation sequence

1. State the leading hypothesis, competing explanations, and the evidence that would distinguish them.
2. Choose one safe condition to vary while preserving the other relevant baseline conditions.
3. Record the actual command, environment, inputs, attempt count, outcomes, and artifact references.
4. Compare the observation with the hypothesis. Record what it supports, what it weakens, and what it cannot establish.
5. Update the classification and uncertainty when evidence changes. Continue to [bounded quarantine](03-bound-quarantine.md) only if local policy and risk justify a temporary exception.
