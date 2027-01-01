# Record Findings

## Use a reusable record

Use the [design-debt record template](../examples/design-debt-record-template.md) or the consuming project's issue format. Keep each record small enough to review and stable enough to link across decisions and implementation work. Adapt field names and status values to local tools; do not create a parallel tracker when an established one fits.

At minimum, record:

- A concise title, record identifier, current status, and review date or product revision when available.
- The audit or finding scope, affected product area, screen or component, and user journey.
- The observed condition and the expected or approved behavior, if a current source establishes it.
- Evidence references and what each item actually supports.
- User impact and reach or recurrence only to the extent supported by evidence.
- Confidence and its basis, with unknowns and sampling limits visible.
- Relevant design, content, accessibility, component, token, or implementation sources.
- Related findings, dependencies, constraints, and affected platforms or states when known.
- A suggested direction, clearly marked as a proposal rather than an approved design decision.
- The owner or local decision route, disposition, rationale, remediation link, verification evidence, and residual uncertainty as those become known.

Use explicit unknown markers rather than guesses. Unknown does not mean low impact, no affected users, no dependency, or no owner. Keep facts, interpretations, impact hypotheses, recommendations, and decisions in separate fields or clearly labeled sections.

## Make evidence traceable

For each evidence item, state its source, revision or date when available, inspected state or platform, and observation. Link to a project-controlled artifact if the reader has access. Summarize a screenshot rather than duplicating it when a reference is sufficient. Distinguish direct inspection from a report, recollection, automated output, or an inference.

Do not add a screenshot merely to make a record appear stronger. If evidence is partial, unavailable, stale, or not reproducible, say so and identify what would resolve the uncertainty. A record should help another reviewer repeat the comparison, not imply that unobserved states were checked.

## Describe impact without overclaiming

Explain the plausible or observed user task affected and how the mismatch could change comprehension, completion, access, confidence, recovery, or consistency. Label potential impact as a hypothesis until evidence supports an observed effect. Record severity using local terms only when the project defines how they apply. Keep severity distinct from confidence, recurrence, effort, and scheduling priority.

Counts need a denominator and scope. For example, a count of reviewed screens describes that sample, not the number of users affected. Do not create analytics, customer quotes, user research, or business outcomes to fill a field.

## Protect personal and confidential information

Follow local privacy, security, access, and retention rules for screenshots, recordings, logs, and design files. Redact personal and customer details, secrets, credentials, private URLs, and unrelated content before sharing. Store evidence only in an approved location and link to it with the minimum access required. Do not copy confidential evidence into a public issue or module example.

## Keep the record current

Update status when evidence, decisions, scope, or implementation changes. Preserve prior decisions and supersede stale evidence through the local history mechanism instead of silently rewriting the basis. Link duplicates or related records without deleting distinct user impacts. If ownership changes, record the handoff and the boundary of the receiving owner's decision.
