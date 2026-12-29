# Run a Post-Incident Review

After immediate response work is stable, hold a blameless review that explains what happened, how the team responded, what remains unknown, and which changes could reduce recurrence or impact.

## Review the event and response

Record a concise summary and timeline. Describe affected people, systems, data, outputs, tools, and downstream actions. Review how the issue was detected, what helped or delayed recognition, the containment choices, recovery and verification, communication, evidence limitations, unresolved questions, and any remaining effects.

Use the available records to review:

- What happened, how the team detected it, and which effects are confirmed.
- Which containment and recovery choices worked, failed, or created side effects.
- Which controls, workflow conditions, or evidence gaps shaped the response.
- Which users, systems, data, and downstream actions remain affected or uncertain.

Describe contributing conditions across the whole workflow. Consider task and prompt design, data quality, tool boundaries, permissions, integration behavior, testing and evaluation, monitoring and stop conditions, human review, system operations, and decisions made during the event. Avoid naming an individual model response as the entire root cause when system design, controls, integrations, or operational choices contributed.

Keep the review blameless while being precise about actions, authority, and evidence. Blameless review does not mean hiding a control failure or avoiding accountability for a system that needs correction.

## Assign verifiable follow-up

Create concrete actions tied to evidence from the incident. Give each action an owner and, where the local process supports it, a priority or due date. State how completion will be verified, such as an approved configuration review, a replayed evaluation, a tested recovery procedure, or an observed control. Track actions in the organization’s normal system and link them to the incident record under local access rules.

Consider changes to permissions, tool boundaries, prompts, source validation, evaluation cases, monitoring, human review, stop conditions, operator training, incident routes, or recovery procedures only where the evidence supports them. Review whether similar workflows share the same condition.

```text
summary and timeline: what happened and when
impact and detection: affected scope and how it was noticed
contributing conditions: workflow, controls, integrations, and operations
containment and recovery: decisions, verified results, and remaining effects
evidence limits and unknowns: records unavailable or questions unresolved
follow-up: action, owner, local priority or date, and verification method
```

Use this structure as a review aid. The organization’s review and records process remains authoritative.
