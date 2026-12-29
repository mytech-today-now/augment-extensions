# Independent Review and Bounded Revision

## Independent checks

The reviewer receives the exact candidate revision, approved brief, evidence map, plan, acceptance criteria, and applicable safety policy. Keep the reviewer independent from the drafting context when practical. It should challenge claim support rather than repeat the drafter's conclusions.

Record a structured result using [the review-decision template](../templates/review-decision.json) and [schema](../schemas/review-decision.schema.json). Cover applicable areas:

- Factual support, source provenance, freshness, and contradictions.
- Instruction safety and whether source or model content attempted to change authority.
- Privacy, data minimization, confidentiality, and attribution constraints.
- Editorial accuracy, clarity, tone, audience fit, format, and acceptance criteria.
- Accessibility and domain-specific checks when the brief or subject requires them.
- Review completeness, with `not-applicable` limited to criteria that truly do not apply.

Each pass or finding points to the relevant artifact, criterion, evidence, or source. Use concise decision evidence such as `criterion`, `outcome`, `evidenceRefs`, and `policyVersion`. Never record private chain-of-thought or treat model confidence as a substitute for evidence.

## Review outcomes

- `pass`: all required checks pass for this exact revision; it may proceed to human approval.
- `revise`: named, correctable findings can be addressed within the current brief and authority.
- `escalate`: evidence is uncertain, requirements conflict, privacy or instruction safety is unresolved, or judgment needs a qualified human.
- `reject`: the request or artifact cannot be accepted under the governing constraints.

An invalid, incomplete, or uncertain judgment is not a pass. Route it to the deterministic fallback or a human reviewer. No reviewer or typed decision result can authorize publication.

## Bounded revision

Set the maximum number of revisions, overall deadline, and stop conditions before drafting. Count revisions across agents and restarts. Each revision packet includes only the exact artifact, named findings, permitted write scope, required checks, and current remaining budget. Change only the failing unit; do not reset budgets or weaken the rubric to make the candidate pass.

Stop when:

1. All required checks pass and the candidate can proceed to human approval.
2. The configured revision count or deadline is exhausted.
3. Two consecutive attempts provide no new evidence or relevant progress, if a stall threshold is used.
4. A finding requires new authorization, restricted data access, a changed brief, or a specialized reviewer.
5. An input, output, or policy check fails or a candidate changes outside its scope.

On stop, preserve the last candidate and checks, state the unresolved criteria, and hand the work to its named owner. Never label an exhausted or escalated result as approved.
