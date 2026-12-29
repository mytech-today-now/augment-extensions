# 03. Assignment and Execution

## Choose an evaluation mode that fits the decision

- **Offline:** Run fixed evaluation cases outside user-facing production. This is useful for controlled comparisons, but the result depends on how representative the cases and conditions are.
- **Shadow:** Observe or replay eligible requests without using the candidate output to serve the user. Shadowing can expose operational conditions, but copied production data still needs authorization, minimization, and protection. Shadow results do not show how users respond to the output.
- **Live:** Expose a candidate in a user-facing setting only through the consuming system's approved assignment, eligibility, consent, safety, privacy, monitoring, and rollback controls. This module does not provide that authorization or mechanism.

Use offline or other lower-risk evidence first when it can answer the question. State what an evaluation mode cannot establish.

## Make assignment fair and repeatable

Use identical task inputs and comparable run conditions for variants. Randomized or balanced assignment can reduce systematic differences when units can be assigned safely and independently. Choose the assignment unit, eligibility rules, allocation, and handling of repeated users or tasks before collecting results. When randomization is not suitable, document the alternative and its likely bias.

For nondeterministic systems, plan how many runs or repeats are useful for the decision, whether paired inputs are appropriate, and how to handle variability. Repeating the same case is not a substitute for representative cases.

## Define valid runs and exclusions

Set rules for timeouts, retries, duplicate requests, malformed outputs, missing evaluations, and infrastructure failures before reviewing which variant they favor. Preserve the original attempt and the retry relationship. Do not retry only unfavorable outcomes or treat a missing result as a success. Report valid, invalid, retried, and missing counts by variant and explain exclusions.

When the evaluation is small, qualitative review may be more informative than statistical testing. Use a stable rubric, capture concrete examples, and describe the scope as exploratory. Do not generalize beyond the evaluated conditions.
