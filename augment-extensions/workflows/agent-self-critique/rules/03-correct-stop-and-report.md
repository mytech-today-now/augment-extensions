# Correct, Stop, and Report

## Purpose

Make authorized corrections without turning self-review into an endless loop. End with a result that separates completed work from evidence that is missing.

## Correct within the authorized scope

When a finding is within scope and the correction is authorized:

1. Make the smallest correction that addresses the finding.
2. Preserve unrelated user work and existing project behavior.
3. Re-run the relevant check after the change. For code, this may include a focused test and a fresh diff review. For non-code work, compare the corrected content with its source and format constraints.
4. Update the evidence record. Evidence gathered before a relevant change does not verify the changed result.

If a finding requires broader scope, missing information, a permission, a provider, or user approval, do not silently take that action. Continue independent work when possible and report the unresolved item.

## Bound the review loop

Use at most three full review passes over the acceptance criteria:

1. **Pass 1:** Check the draft against every criterion and record findings.
2. **Pass 2:** After authorized corrections, check every criterion again, including criteria affected by the changes.
3. **Pass 3:** Perform the final check. Stop after this pass. Do not start a fourth full review.

Stop sooner when every applicable criterion has evidence and required checks are complete. If a final pass reveals a correctable issue, make an in-scope correction and run a focused check if that check can establish the result without restarting the full review. Otherwise report the item as unresolved or unverified. Do not claim the criteria are satisfied when the last correction was not checked.

Stop work on the affected criterion when:

- A material requirement is ambiguous and cannot be safely inferred.
- Applicable instructions conflict and the authority order does not resolve them.
- A correction would exceed the user's authorization or alter unrelated work.
- A required test, independent review, permission, or approval is unavailable.
- The three-pass limit is reached with a defect or uncertainty remaining.

When stopping, state what is blocked and what decision or evidence would resolve it. Do not use repeated rephrasing or a self-assigned quality score as a reason to continue reviewing indefinitely.

## Report evidence, not private reasoning

Use a concise handoff with the sections that apply:

- **Completed:** The deliverable and scope finished.
- **Verified:** Checks actually run, their relevant results, and the scope they covered.
- **Unverified:** Required checks considered but not run, unavailable evidence, or limits.
- **Assumptions:** Decisions made where the request or project did not specify a detail.
- **Unresolved:** Findings, conflicts, or approvals that remain open.

Do not list a check as passing merely because it was considered, planned, or expected to pass. Include useful commands and outcomes when available. Avoid overstating local tests as hosted or production proof.

Keep private chain-of-thought and hidden scratchpads private. Provide concise conclusions, criteria, evidence, and decisions that the user can review without reproducing internal deliberation.

## Handoff format example

Use only the fields that matter to the task. This is a format example, not a report of executed checks:

```text
Completed: updated the example summary to include the requested sections
Verified: the summary was compared with the supplied checklist
Unverified: no project-specific test or accessibility check was run
Assumptions: this example uses fictional inputs
Unresolved: none
```
