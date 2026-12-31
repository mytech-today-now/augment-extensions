# Authorization Threat Modeling

Threat modeling identifies where authorization can fail in a specific design. A checklist prompts analysis but is not proof of coverage.

## Repeatable method

1. **State purpose and assumptions.** Identify the protected action and what is trusted about identities, attributes, callers, policy, and storage.
2. **List assets and impact.** Include protected records, tenants, privileged operations, policy data, keys, sessions, audit evidence, and decision availability.
3. **Name actors.** Consider users, administrators, support, services, workers, integrations, compromised accounts, and anonymous callers.
4. **Map boundaries and paths.** Include clients, APIs, services, databases, queues, policy systems, admin tools, and alternate, batch, export, webhook, and recovery paths.
5. **Mark decision and enforcement points.** Trace policy evaluation, attribute sources, caches, propagation, and the component that blocks the operation.
6. **Write abuse cases.** State the actor, action, target, precondition, and impact. Examine IDs, tenant selectors, role fields, replay, stale grants, and job handoffs.
7. **Connect each material risk to a control and testable property.** Record the owner, source of truth, failure behavior, and residual risk.
8. **Revisit after change.** Repeat when policy, resources, identity, tenancy, service boundaries, or asynchronous work changes.

## Authorization-specific abuse cases

| Threat | Questions to ask | Example property to test |
|---|---|---|
| Privilege escalation | Can a user reach another user's object or an ungranted administrator action? | Deny the other user's object and ungranted admin action. |
| Insecure direct object reference | Does the service trust an ID rather than authorize the selected object? | Changing an ID cannot expand the authorized object set. |
| Cross-tenant access | Is tenant scope trusted and applied to reads, lists, writes, exports, and jobs? | Cedar cannot read, change, count, or export Birch data. |
| Confused deputy | Can a service's broad credential exceed the requester's scope? | A worker cannot exceed the verified requester's permissions. |
| Stale permission | Can a cached grant outlive its revocation requirement? | A removed grant stops working within the stated bound. |
| Policy or path bypass | Are alternate, export, admin, or retry paths missing checks? | Every path enforces the same resource and tenant constraints. |
| Time-of-check/time-of-use gap | Can state change between a check and side effect? | A stale decision cannot commit after ownership or policy changes. |
| Input tampering | Can client fields change role, owner, tenant, approval, or classification? | Conflicting values cannot broaden access. |

## Document controls and residual risk

For each abuse case, record the resource and action, trusted inputs, policy, enforcement component, mitigation, owner, test, and residual risk. Logging a denial does not prevent access, and testing one route does not establish batch-path coverage.

For time-of-check/time-of-use risk, identify mutable state and the available atomic boundary. A pre-queue check does not prove later worker authority; carry bounded, verifiable scope or re-evaluate at execution.

Record assumptions such as trusted identity claims or policy freshness. Define whether failure denies access or uses an approved bounded cache. Do not report an untested assumption as a verified control.

See [the fictional tenant threat model](../examples/threat-model-tenant-notes.md) for a compact example of mapping threats to concrete security properties and tests.
