# Confirm and Classify an Intermittent Failure

## Preserve the first observation

Keep the original failure details before rerunning or changing the test. Record the failing assertion or symptom, test identity, revision, execution conditions, and available logs. A later pass does not erase the failure. Do not edit the test, product, environment, or data before capturing the baseline unless immediate containment is needed under project policy.

## Consider competing explanations

Use the consuming project's terms and triage process. At minimum, distinguish:

- **Suspected test flake:** The test may depend on uncontrolled state or timing, but the cause is not established.
- **Intermittent product defect:** Product behavior may vary with valid inputs, timing, ordering, or concurrency. Passing reruns do not make it harmless.
- **Environment or infrastructure failure:** The runner, dependency, network, storage, service, or configuration may be unhealthy or different.
- **Resource contention:** CPU, memory, ports, locks, rate limits, or shared capacity may explain the observation.
- **Inconclusive:** Available evidence cannot yet distinguish the explanations.
- **Confirmed test instability:** Evidence demonstrates that the test result varies under the project's defined equivalent conditions and identifies or bounds the test-side cause. Follow the local definition if it differs.

Do not force a classification when evidence is incomplete. Record the current hypothesis, evidence for and against it, confidence or uncertainty in local vocabulary, and the next safe observation that could change the assessment.

## Gather controlled comparisons

Use an isolated, authorized environment and the project's normal test command. First try to preserve the failing conditions, revision, inputs, dependencies, and execution mode. Then vary one relevant factor at a time, such as serial versus parallel execution, test order, seed, worker count, or dependency availability. Record the actual command and every outcome, including timeouts, crashes, cancellations, and unavailable runs.

Choose repetitions and stopping points based on project policy, risk, test cost, and current evidence. This guidance sets no universal count or confidence threshold. Avoid blind repetition, retry-until-green behavior, and repeated tests that could create external or irreversible effects.

If the test fails again, assess product impact and open or update the appropriate defect or incident record. If it passes, retain the original failure and continue to investigate. If infrastructure or execution conditions changed, mark that comparison and do not treat it as equivalent evidence.

Continue with [evidence capture and investigation](02-capture-and-investigate.md) before concluding that the problem is test-only.
