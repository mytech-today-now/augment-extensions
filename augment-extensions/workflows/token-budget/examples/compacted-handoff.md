# Example: Compacted Task Handoff

> **Illustrative fixture only.** This fictional state and its estimates are not a real repository record or measured usage.

## Objective

Add an optional status label to a fictional issue list.

## Accepted requirements

- Preserve existing issue data if the new label is absent.
- Escape the label in the rendered view.
- Run the focused behavior check.
- Report changed files and actual verification status.

These are the fictional owner's requirements. The suggestion to add a dashboard is not accepted and is out of scope.

## Budget state

- Scope: fictional task total, input plus output tokens.
- Hard cap: 25,000, supplied by the fictional owner.
- Estimate at handoff: 10,000 to 16,000 tokens consumed. This is an estimate, not an actual meter reading.
- Authoritative usage meter: unavailable, so actual usage is unknown.
- Other limits: 30 tool calls and 45 minutes, both fictional independent caps. Current remaining values are not measured.
- Next action: check the available time and call ledger before another operation. Do not assume the estimate is remaining capacity.

## State and evidence

- Inspected `src/issue-view.js` and `test/issue-view.test.js` in the fictional project.
- No files changed yet.
- No verification command has run.
- Source links and line references should be reopened before making an edit. The summary above does not replace the files.

## Decisions and assumptions

- Accepted decision: keep the change optional and preserve the old view when no label exists.
- Assumption: the project's current escaping helper is appropriate. Verify this in source before implementation.
- Unresolved: whether the selected runtime exposes a current per-call output cap.

## Risks and next steps

1. Reopen the referenced implementation and test files.
2. Verify the escaping behavior and update the estimate from the actual change scope.
3. Implement only if the acceptance criteria still fit the authorized limits.
4. Run the focused check and record its exact command and result.
5. Stop at a hard cap and report any acceptance criteria that remain incomplete.

No secrets, credentials, or private chain-of-thought are included in this handoff.
