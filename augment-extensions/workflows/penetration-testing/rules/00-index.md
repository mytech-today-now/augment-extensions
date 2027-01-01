# Penetration Testing Workflow Index

This index maps the decisions in an authorized penetration assessment. The guidance is static and does not authorize or perform testing. Apply the responsible organization's actual processes, roles, risk method, legal review, change controls, privacy rules, and incident procedures.

## Lifecycle map

1. [Intake and objectives](01-intake-and-objectives.md): clarify the business question, purpose, assets under consideration, owners, participants, and deliverables.
2. [Authorization, scope, and rules of engagement](02-authorization-scope-and-rules-of-engagement.md): obtain explicit written authority and document included assets, exclusions, permitted methods, schedule, limits, contacts, and stop conditions.
3. [Readiness and safety](03-readiness-and-safety.md): coordinate operational dependencies, monitoring, access, sensitive evidence, recovery, and provider boundaries.
4. [Controlled execution and evidence](04-controlled-execution-and-evidence.md): stay within approved boundaries, stop when required, and record the least intrusive useful evidence.
5. [Findings, reporting, and prioritization](05-findings-reporting-and-prioritization.md): separate facts from interpretation, report limitations, use local risk decisions, and protect sensitive reports.
6. [Remediation, retesting, and closure](06-remediation-retesting-and-closure.md): assign a disposition, follow change controls, authorize a scoped retest, and close only through the designated local process.
7. Review the engagement and improve scope, coordination, coverage, reporting, or follow-through using the organization's normal review process.

## Decisions that gate testing

Before work begins, the responsible organization needs a documented authorization path, verified asset ownership, unambiguous scope, permitted methods and impact limits, approved schedule and timezone, test identities, evidence handling, communication route, escalation contact, and stop conditions. The actual approvers and records depend on local policy. This index does not define them.

Pause the affected activity if authority, ownership, a boundary, provider permission, method, limit, or stop condition is unclear. A test plan, purchase order, provider statement, or this module by itself is not proof that every target and action is authorized.

## Boundaries

- Do not expand a target, tenant, environment, network, method, data access, or time window without prior review and authorization through the responsible organization.
- Stop when an agreed stop condition occurs. Resume only after the responsible organization makes and records the required decision.
- Do not continue activity against an out-of-scope asset or third party. Preserve a minimal factual note and use the agreed escalation path.
- Protect evidence and reports under local security, privacy, access, transfer, and retention requirements.
- A clean or inconclusive report does not establish that an asset is secure, that coverage was complete, or that untested paths have no weakness.

## Adaptable records

The [planning worksheet](../examples/engagement-planning-worksheet.md), [rules-of-engagement checklist](../examples/rules-of-engagement-checklist.md), and [finding record](../examples/finding-record-template.md) are optional prompts. Use the organization's approved records and terminology when available. Record unknowns as unknown rather than guessing.
