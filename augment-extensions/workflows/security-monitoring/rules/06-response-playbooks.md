# Response Playbooks

## Make each step bounded

For every consequential step, state its trigger, objective, scope, prerequisites, data or tools required, expected effect, possible harm, authorized operator, approval condition, verification, rollback or recovery path where feasible, and handoff. A role named in a playbook does not grant authority; confirm it against local policy.

Before an operator acts:

1. Confirm the trigger, evidence, target, scope, and prerequisites.
2. Verify the operator's authority and any required approval.
3. Identify likely effects, risks, and stop conditions.
4. Preserve required evidence and define verification, recovery, and the next handoff.

Prefer the least disruptive action that addresses the supported risk. Scope changes to the affected system or identity where feasible. Avoid broad isolation, deletion, access revocation, blocking, or external communication without the required authority and context. If an action is hard to reverse or could destroy evidence, state that risk before it is considered.

## Organize the response

### Investigation

Confirm the signal, affected scope, source health, alternate explanations, and ongoing impact. Ask the relevant system owner to verify facts that the monitoring record cannot establish. Record uncertainty and stop conditions.

### Evidence preservation

Preserve only the records needed for the investigation using approved systems and access. Record provenance, times, handlers, transformations, and integrity controls under local policy. Do not alter the original evidence or copy sensitive data into an unapproved location.

### Containment

Identify an authorized operator and any required approver before changing access, routing, service availability, or system state. State the narrow target, expected effect, dependencies, user impact, and rollback or recovery path. Verify the result and record side effects. If continued activity creates immediate risk, follow the consuming project's emergency authority and incident procedures.

### Communication

Identify who owns internal updates and who may approve external, customer, regulator, law-enforcement, or provider contact. Use approved channels, share only necessary verified facts, and follow local privacy, legal, and communications rules. Do not speculate or disclose protected indicators broadly.

### Recovery and follow-up

Verify that the cause or exposure is addressed before restoring affected service or access. Record the recovery decision, approver, remaining risk, monitoring needed, and handoff. Assign follow-up for the detection, source, control, or playbook weakness. Reopen or escalate if verification fails.

## Keep automation under explicit control

This module gives no authorization to automate containment or recovery. If a consuming project separately considers automated action, it must define scope, safeguards, approval, failure behavior, monitoring, audit, and rollback under its own policy. Keep response execution outside static guidance and require human review where local rules require it.

```text
Action: <bounded objective and target>
Prerequisites and authority: <local approval and operator>
Risk and stop condition: <possible effect and when to halt>
Verification and recovery: <evidence of outcome and rollback>
Handoff: <next owner and record location>
```
