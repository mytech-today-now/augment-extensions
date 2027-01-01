# Findings, Reporting, and Prioritization

## Write a reviewable finding

Use the organization's approved report or tracker. For each finding, capture the fields needed to make and verify a decision, such as:

- a stable local reference and a concise, factual title;
- affected asset, owner, environment, component, tenant or account, and scope reference;
- assessment period, tester, method category, observation, and evidence provenance;
- condition observed, evidence location, reproduction status, confidence, and uncertainty;
- supported impact and relevant assumptions, controls, or limitations;
- recommended remediation or safer next validation step;
- local risk decision, decision owner, disposition, work owner, and review trigger;
- retest scope and evidence when retesting occurs.

The [finding record template](../examples/finding-record-template.md) is optional. Do not include credentials, unnecessary personal information, raw data dumps, or unrelated system details. Link to protected evidence rather than embedding sensitive material in a broadly distributed report.

## Triage with organizational context

Use the organization's risk method and business context. Consider the affected service, exposure, impact to people or operations, privileges, controls, confidence, exploitability where supported, and uncertainty. A technical score or label may be useful input, but it is not by itself a complete business priority or a substitute for a local decision.

Do not invent universal severity thresholds, due dates, risk acceptance roles, or escalation deadlines. Identify the source and version of any rating method used, explain local prioritization, and preserve the decision rationale. If an issue appears urgent or may require immediate containment, use the agreed escalation path and stop conditions rather than waiting for the final report.

## Handle ambiguity and coverage honestly

- Correlate duplicate observations while retaining source references and the reason for consolidation.
- Mark suspected or inconclusive observations as such. Do not call a false positive confirmed without supporting evidence.
- Preserve disagreements and unresolved questions; identify what safe, authorized evidence could resolve them.
- Describe the assets, methods, periods, and conditions actually covered.
- Record exclusions, unavailable accounts, interrupted work, environmental limitations, and methods not performed.
- Distinguish no issue observed from no issue present. An absence of findings is not proof of security.

## Review and distribute securely

Prepare audience-appropriate summaries without changing the underlying evidence. Review factual accuracy, scope, severity rationale, confidence, redactions, and limitations with the appropriate local reviewers. Identify urgent communication already made and avoid exposing sensitive details to people who do not need them.

Distribute reports only through approved channels to authorized recipients. Follow local access, encryption, retention, disclosure, and provider-handling rules. Confirm how corrections, follow-up questions, and report copies will be controlled.
