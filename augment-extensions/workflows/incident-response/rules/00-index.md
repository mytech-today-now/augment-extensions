# Security Incident Response Rules Index

Use this sequence to coordinate a suspected or confirmed cybersecurity incident. Let the evidence and local procedure guide the order. If impact may continue, authorized containment can begin before intake is complete.

## Eight response stages

1. **Prepare and recognize.** Know the local reporting route, decision owners, available response records, and signs that may indicate an incident.
2. **Open and triage.** Record the minimum useful facts, separate facts from hypotheses and unknowns, and use local severity and escalation rules.
3. **Contain.** Limit further impact with controls that exist in the affected environment and that the acting person is authorized to use.
4. **Assess impact and preserve evidence.** Identify potentially affected people, systems, identities, data, models, tools, integrations, outputs, and downstream copies. Protect only the evidence needed for the response.
5. **Eradicate the cause.** Confirm the cause and persistence, then remove or neutralize them through approved actions and available controls.
6. **Recover and validate.** Restore in a controlled way, verify integrity, and record residual impact and uncertainty before resuming access or automation.
7. **Communicate and escalate.** Use authorized internal routes and keep updates factual, time-stamped, and appropriately scoped.
8. **Review and improve.** Document what happened and assign follow-up actions with an owner and a way to verify completion.

## Rule map

- [Prepare, recognize, open, and triage](01-recognize-and-open.md) covers readiness and initial assessment.
- [Contain activity](02-contain-activity.md) covers authorized ways to limit continuing impact.
- [Assess impact and preserve evidence](03-impact-and-evidence.md) covers scope, evidence, privacy, and uncertainty.
- [Eradicate the cause](04-eradicate-the-cause.md) covers confirmed causes, persistence, and approved corrective actions.
- [Recover and validate](05-recovery.md) covers integrity, staged restoration, and resumption.
- [Communicate and escalate](06-communication-and-records.md) covers local owners, factual updates, and decision records.
- [Review and improve](07-post-incident-review.md) covers learning and verifiable follow-up.
- [Examples](../examples/README.md) provides adaptable notes and a clearly fabricated scenario.

## Authority and evidence boundaries

- This module is static procedural guidance. It does not monitor or detect incidents, disable systems or agents, revoke access, execute commands, notify people, restore services, determine legal duties, or provide an incident-response service.
- Decisions and actions belong to authorized people using the consuming organization's actual controls, roles, policies, escalation paths, and qualified advisers.
- Use local severity definitions, approval rules, access boundaries, privacy requirements, evidence retention and deletion rules, and external-contact procedures. Do not invent universal scores, thresholds, or notification deadlines.
- Keep confirmed facts, working hypotheses, and unknowns distinct. Preserve the minimum useful evidence, avoid secrets and unnecessary personal data in notes, and record relevant transformations or redactions.
- Do not assume a rollback, deletion, message retraction, external action, or data recovery will reverse every effect.
