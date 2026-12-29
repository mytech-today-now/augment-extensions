# AI Agent Incident Response Rules Index

Use this sequence when agent output or activity may have caused harm, exposure, unauthorized effects, or continuing operational impact. Adapt the response to actual evidence and local policy.

## Response sequence

1. **Recognize and open.** Record what happened, when it was noticed, the agent or workflow involved, whether activity continues, possible affected people and systems, and the coordinator.
2. **Contain ongoing activity.** If there may be continuing impact, an authorized operator uses a control that actually exists and records its scope, time, and outcome.
3. **Assess impact and preserve evidence.** Identify direct and downstream effects. Preserve the smallest useful set of protected records and label facts, plausible explanations, and unknowns.
4. **Choose a safe response.** Apply local severity and escalation procedures. Identify the person authorized to approve consequential decisions.
5. **Recover deliberately.** Determine what changed, whether scoped recovery is possible and safe, what requires separate review, and what conditions must hold before reactivation.
6. **Communicate and record.** Keep internal updates factual and appropriately scoped. Record actions and decisions. Follow local processes for any provider or external-party contact.
7. **Review and follow up.** Hold a blameless review, document uncertainty, and assign concrete improvements that can be verified.

```text
notice -> coordinate -> contain if needed -> assess -> decide -> recover if approved -> review
```

This is a navigation aid, not a severity model, automated state machine, or instruction to delay immediate containment while following the numbered order.

## Role boundaries

- The incident coordinator keeps the response organized, maintains a factual timeline, and routes decisions to the local owners. The coordinator does not gain authority merely by coordinating.
- System and workflow owners explain available controls, dependencies, current state, and possible side effects.
- Authorized operators apply controls that their role and local procedures allow.
- Security, privacy, safety, legal, operations, communications, and service owners participate when local policy or incident facts call for their expertise.
- A reviewer who approves recovery or external communication must have the authority assigned by the consuming organization.

## Rule map

- [01 Recognize and open an incident](01-recognize-and-open.md) lists triggers and the initial intake facts.
- [02 Contain ongoing activity](02-contain-activity.md) prioritizes bounded, authorized action and records its effects.
- [03 Assess impact and preserve evidence](03-impact-and-evidence.md) covers scope, minimal evidence, privacy, and uncertainty.
- [04 Choose a safe response](04-triage-and-escalation.md) connects evidence to local decisions and escalation routes.
- [05 Roll back and recover](05-recovery.md) covers reversibility, approval, validation, and reactivation.
- [06 Communicate and record decisions](06-communication-and-records.md) gives documentation and communication practices.
- [07 Run a post-incident review](07-post-incident-review.md) turns evidence into learning and owned follow-up.

## Boundaries that apply throughout

- This module does not monitor agents, stop processes, revoke access, perform rollbacks, notify people, or execute commands.
- Use only controls available in the consuming system and only when the operator is authorized to use them.
- Do not continue a potentially harmful run merely to gather evidence, blindly retry it, or grant extra permissions so it can recover itself.
- Follow local severity definitions, escalation contacts, privacy and retention rules, incident authority, and external obligations. Do not invent universal scores or thresholds.
- Preserve the minimum necessary evidence. Do not place secrets, credentials, or unnecessary personal data in incident notes.
- Do not assume that an output or action can be reversed. Record what remains uncertain or unrecovered.
