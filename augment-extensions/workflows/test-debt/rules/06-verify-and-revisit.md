# Verify and Revisit Test Debt

## Use a bounded improvement cycle

For each selected item:

1. Confirm the behavior, risk, baseline, and planned change.
2. Make one bounded remediation or evidence-gathering change with a clear owner.
3. Run the narrowest relevant check that can demonstrate the intended effect.
4. Run broader project checks when risk, shared behavior, or local policy warrants them.
5. Compare measurements with the baseline when suitable evidence exists.
6. Record the actual result, limitations, unresolved debt, and next review point.

Follow [Quality Gates](../../quality-gates/README.md) and the consuming project's own requirements for deciding which checks are required before an action. This module does not create or enforce a gate.

## Report only what the evidence supports

State the scope, revision, environment, commands or checks actually run, and their outcomes using the project's terms. Distinguish passed, failed, skipped, unavailable, inconclusive, and not verified where relevant. Explain whether a measured speed or reliability change is comparable to its baseline and whether it is large enough to matter under local criteria.

Do not claim that a suite is debt-free because it passed, that a percentage proves adequate protection, or that an unmeasured change improved feedback time. Keep remaining concerns and unknowns visible.

## Revisit without requiring zero debt

Update or close the item only under the project's process. Reassess it when supported behavior, risk, test architecture, failure history, or available measurements change. Deferred items should retain their reason, owner or follow-up path, and useful trigger for review. A maintained backlog supports decisions; it is not a mandate to eliminate every possible improvement.
