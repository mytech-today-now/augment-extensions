# Fix and Close the Investigation

## Correct the demonstrated cause

Choose a change that addresses the evidence-backed cause. Depending on the investigation, this can mean isolating fixtures, removing shared mutable state, synchronizing concurrent work correctly, controlling time or randomness, using deterministic test data, improving cleanup, correcting dependency setup, or making selectors and waits reflect observable application behavior.

Keep the assertion meaningful. Do not weaken expected behavior, delete the test, broaden skips, or hide failure details merely to obtain green output. Increasing a timeout or adding retries alone is not a permanent fix. A timeout adjustment or retry can be considered only when evidence supports its purpose, local policy allows it, and the underlying behavior and remaining risk are addressed explicitly.

If a root cause is not demonstrated, say so. Add targeted instrumentation or continue a scoped investigation rather than labeling a masking change as a confirmed repair.

## Verify with project-selected criteria

Agree on verification scope and acceptance through the consuming project's process. Include the repaired test and the relevant surrounding tests, order or parallel conditions, data and cleanup paths, and supported environments that exercise the cause. Use the project's chosen seeds, repetitions, durations, and pass criteria; this module establishes none of those values.

Record the exact revision, command, environment, conditions, attempt count, outcomes, and artifacts. Compare results with the original evidence. Mark mocked or substitute runs and incomplete coverage clearly. A finite successful run is measured evidence for its recorded conditions, not a guarantee against every future failure.

## Remove quarantine and close the loop

When the project's removal criteria are met, have the authorized owner remove the narrow quarantine and confirm the test is visible in its ordinary reporting path. If criteria are not met, retain the visible outcome and follow the project's review or expiry decision process. Do not call the issue closed while a required investigation, risk decision, or exception review remains unresolved.

## Closure sequence

1. Have the authorized owner compare the recorded results with the consuming project's removal criteria.
2. When those criteria are met, remove the narrow quarantine through the project's existing process and confirm ordinary reporting shows the test.
3. Retain the initial symptom, root-cause evidence, fix, verification scope, limitations, owner decision, and quarantine-removal record.
4. Assign any remaining follow-up and monitor relevant results for recurrence. Reopen or escalate under local policy, and distinguish measured outcomes from guarantees.
