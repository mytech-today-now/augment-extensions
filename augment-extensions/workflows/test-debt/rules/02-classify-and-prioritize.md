# Classify and Prioritize Test Debt

## Describe the candidate

Give the item a short title and a category that fits the evidence: missing protection, brittle or weak test, observed flaky behavior, slow feedback, or another supported maintenance concern. Name the affected behavior or suite area, evidence source, evidence limits, current protection, and likely next action.

Do not label a test flaky only because it has a timing assumption, and do not label a test missing only because one coverage report shows no line coverage. Record whether the evidence is observed, suspected, or inconclusive using the consuming project's terminology.

## Compare relevant risk factors

Prioritization can consider:

- Potential customer, security, data-integrity, safety, or operational impact if the behavior fails.
- Likelihood of failure, exposure, and how often the behavior changes.
- Whether the behavior has no meaningful protection or has partial protection with known limits.
- Frequency and cost of intermittent failures, investigation, reruns, or slow feedback.
- Confidence in the evidence and the cost, uncertainty, or dependencies of remediation.
- Whether a short bounded action can reduce a material risk or clarify uncertainty.

Use the project's existing priorities, issue fields, owners, and scheduling process. Explain why a high-impact item needs immediate attention or why lower-risk work can be scheduled. A candidate with little evidence may warrant a bounded investigation instead of speculative remediation.

Do not require a universal numeric score, severity label, coverage percentage, or debt budget. If the project already uses scoring, explain its meaning and apply it consistently. An optional score must not hide evidence gaps or substitute for owner judgment.

## Track an explicit disposition

Select, schedule, defer with a reason, or close the item under local policy. Reuse an existing tracker when available. If work is deferred, retain its evidence, owner or follow-up path, and a useful review trigger such as a related behavior change or new evidence. Do not imply that a recorded item is approved, prioritized, or owned unless the project confirms that state.
