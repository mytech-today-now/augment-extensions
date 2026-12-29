# Communicate and Record Decisions

Keep incident communication useful, factual, time-stamped, and limited to people who need the information. Follow the consuming organization’s incident, privacy, security, and communications procedures.

## Identify the owner and audience

Record who is coordinating, who owns the affected system, and which internal contacts are responsible for security, privacy, safety, legal, operations, service status, or communications under local procedure. Coordination does not itself grant authority to make a decision.

Choose an audience and channel appropriate for the information. Do not put protected incident details in a broad status channel or expose secrets, personal data, or sensitive evidence to unauthorized readers. Use approved incident systems for detailed evidence and refer to access-controlled records when a brief update is enough.

## Keep updates factual

Distinguish confirmed facts from suspected effects and unknowns. State the time of the update, current activity status, known impact, containment or recovery status, next owner, and when the next update is expected if local practice requires one. Correct earlier statements when evidence changes. Do not promise recovery or impact scope that has not been verified.

Contact a provider, customer, regulator, or other external party only when local policy and authorized reviewers direct it. Confirm the approved recipient, minimum information, channel, and recordkeeping requirements first.

## Maintain an action and decision timeline

For significant containment, evidence, escalation, recovery, and communication steps, record the actor, time and timezone, reason, action or decision, scope, result, and linked evidence or approval. Distinguish a recommendation, a request, an approval, an attempted action, and a confirmed outcome.

For each timeline entry, include:

- The responsible actor or role and the time with timezone.
- The affected scope and reason for the step.
- Whether it was a request, decision, attempted action, verified outcome, or update.
- The result, remaining uncertainty, and protected evidence or approval reference.
- The next owner when another check or decision is needed.

```text
time and actor: local timestamp with timezone and responsible role
type: observation | request | decision | action | verification | communication
scope and reason: affected system or people, and why it matters
result: observed outcome, failure, partial result, or unknown
evidence and approval: protected reference, decision owner, or not applicable
next owner: role or person responsible for the next check
```

Use the consuming organization’s approved record system. Apply its access, retention, and deletion policy to both the timeline and linked evidence.
