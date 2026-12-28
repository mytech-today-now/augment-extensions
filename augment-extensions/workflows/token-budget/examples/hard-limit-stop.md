# Example: Stop at a Hard Limit

> **Illustrative fixture only.** The task, cap, estimate, and check results are fictional. They are not measured usage or a provider cost report.

## Fictional task state

- Objective: add an optional status label to a fictional issue list.
- Hard cap: 25,000 aggregate input and output tokens for this task, supplied by the fictional owner.
- Actual usage: unknown because no authoritative meter is available.
- Local estimate: required review and the focused check may need another 4,000 to 6,000 tokens. This range is uncertain.
- Completed: implementation and one source review.
- Remaining: review the data fallback, run the required behavior check, and report.
- Current verification: the behavior check is **not run**.

The high-case estimate for required remaining work reaches the cap. The estimate is not proof that the cap has been reached, but there is no evidence that continuing is safe within it.

## Safe response

1. Stop additional work covered by the hard cap. Do not reset or silently enlarge it.
2. Preserve the current changes and record the exact files and source evidence.
3. Mark the required behavior check as not run and the implementation as incomplete pending review.
4. Ask the fictional authorized owner whether to approve a specific budget change or leave the check for a later authorized session.
5. Do not claim that the task is complete, verified, or safe. An estimate and an implementation alone do not establish those outcomes.

## Handoff status

```text
State: partial, stopped before the hard limit could be safely respected
Required check: not run
Actual token usage: unknown
Estimate: uncertain; remaining review may use 4,000 to 6,000 tokens
Hard limit: unchanged at the authorized fictional value
Next action: await owner decision, then resume from the preserved source and task ledger
```
