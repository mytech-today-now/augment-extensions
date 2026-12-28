# Graceful Degradation and Budget-Aware Review

When a limit is at risk, protect correctness, security, user requirements, and the evidence needed to report the outcome. Reduce optional work in a visible order. At a hard limit, stop resource-consuming work unless the authorized owner changes the limit.

## When a budget is at risk

1. Reconcile remaining capacity from an authoritative meter when available. Otherwise state that remaining usage is estimated or unknown.
2. Compare it with the plausible high cost of required remaining phases and the recorded safety margin.
3. Stop optional polish, duplicate exploration, repeated summaries, and low-priority enhancements first.
4. Keep required acceptance criteria, safety checks, and verification. If one cannot fit, stop and report the impact instead of silently omitting it.
5. Identify any deferral by its concrete effect, owner or follow-up needed, and status.

Do not shrink the user request without authorization. A smaller implementation is acceptable only if it still meets the criteria or the owner explicitly accepts the changed scope.

## At a hard limit

- Stop additional model calls, tools, or work covered by that limit.
- Do not silently enlarge the limit, reset the ledger, or move the work to an untracked budget.
- Preserve the current worktree and evidence. Record incomplete changes, known usage, remaining checks, and the next safe action.
- Ask the authorized owner to approve a specific budget change if more work is required. Until then, leave the task in a truthful partial state.
- Do not report completion while required work or verification remains.

## Review under a constraint

Allocate limited review time to risks in this order, adjusted to the system under review:

1. Security boundaries, user authorization, privacy, credentials, and external effects.
2. Data integrity, destructive operations, recovery, and failure behavior.
3. Acceptance-critical correctness and likely regressions.
4. Compatibility, observability, and maintainability.
5. Optional polish.

Tie findings to inspected code, behavior, or source evidence. Do not invent issues or inflate severity to fill a review budget. List important files, flows, criteria, or risks not reviewed because of the limit.

## Report status precisely

For each required check, distinguish:

- **Planned**: selected but not run.
- **Executed**: command or action occurred; include the result.
- **Passed** or **failed**: supported by the observed result.
- **Not run**: skipped, with the reason and any effect on acceptance.
- **Unverified**: no evidence establishes the behavior, including manual, provider, deployed, or runtime behavior outside the checks performed.

A token or cost estimate does not prove that work is complete, secure, or correct. A passing build does not prove behavior that the build did not exercise.
