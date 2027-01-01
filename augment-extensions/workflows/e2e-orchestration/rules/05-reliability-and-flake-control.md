# Diagnose Unreliable Runs

An intermittent failure can come from the product, test, environment, infrastructure, shared state, or resource contention. Preserve the observation and classify it from evidence rather than assuming the test is flaky.

## Make scenarios deterministic

- Wait for a condition the application exposes instead of sleeping for a guessed duration.
- Use isolated browser contexts, unique data, deterministic setup, and guaranteed cleanup.
- Control clock, random seed, locale, timezone, and ordering when they are part of the test contract.
- Avoid shared mutable accounts, dependencies on prior tests, and parallel writes to the same records.
- Assert meaningful state with bounded waits and report the state observed when a wait expires.

## Capture and compare evidence

For each failure, retain as permitted:

- Test identifier, source revision, application and dependency versions, and environment.
- Run, retry, shard, and order information, plus relevant seed or synthetic data key.
- Expected and observed behavior, request and response details with secrets removed, and elapsed timing.
- Browser console, trace, screenshot, server logs, or resource metrics when available and safe.
- Setup and cleanup outcomes, unavailable dependencies, and any differences between attempts.

Keep the first failure. A later pass does not prove that the original failure was harmless. Use controlled comparisons to investigate timing, state isolation, races, selectors, configuration, and dependency availability. State what the evidence cannot distinguish.

## Classify without overclaiming

Use the consuming project's status labels. A useful record distinguishes:

- Product failure supported by an observable behavior mismatch.
- Test or harness failure supported by invalid setup, selector, synchronization, or assertion behavior.
- Environment or infrastructure failure supported by dependency, capacity, or configuration evidence.
- Suspected cause when a hypothesis has some support but is not established.
- Inconclusive when available evidence cannot distinguish likely causes.

Assign an owner to the next investigation and record the question that would confirm or weaken the current hypothesis. The [Flaky Test workflow](../../flaky-test/README.md) provides a complementary process for investigating observed intermittent failures.

## Keep retries bounded and visible

Retries can collect diagnostic evidence or temporarily reduce disruption while a tracked defect is resolved. They do not establish reliability and should not silently convert a failure into a pass.

- Record the initial result and each attempt separately.
- Use the smallest retry limit permitted by local policy and explain its purpose.
- Track recurring retry-pass cases and assign ownership instead of letting them persist as invisible noise.
- If quarantine or skip is permitted, record the reason, owner, tracking reference, review date or exit condition, affected gate, and compensating coverage.
- Remove the temporary state after a demonstrated fix or a documented decision to retire the scenario.

Use a short record that preserves the distinction between observation and hypothesis:

```text
Observed: first attempt timed out; second attempt passed
Classification: unresolved intermittent failure
Hypothesis: asynchronous completion may exceed the current condition wait
Next evidence: compare sanitized request timing and browser trace by attempt
Owner and review date: record a named project owner and a concrete date
```

## Protect diagnostic artifacts

Traces, screenshots, logs, and request captures can contain credentials, personal data, tokens, account details, and internal endpoints. Sanitize before storing, restrict access, use approved retention, and state when evidence is unavailable. A missing artifact is a limitation, not proof that a run was clean.
