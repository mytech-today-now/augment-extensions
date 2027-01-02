# Owners and Exceptions

Every finding needs an accountable decision path. Routing a ticket or recording a waiver does not itself remediate a condition or transfer authority.

## Assign a responsible owner

Route findings to the owner of the affected resource or service, with a security or policy owner involved when local process requires it. Keep the affected resource, evidence reference, policy version, priority rationale, confidence, impact, and validation needs available to the authorized audience.

Record:

- The finding owner and accountable service or asset owner.
- The decision maker and approver required by the local process.
- The requested action, due date or response target if defined locally, and dependencies.
- The finding state, next review point, and evidence expected for completion.
- Escalation for missing ownership, disputed scope, overdue work, or material residual risk.

Do not assign an identity or deadline from a generic role name when local ownership is unknown. Route the gap to the designated inventory or service owner. Keep the ownership decision visible until it is resolved.

## Keep decision types distinct

Record one current decision per finding, such as validate, remediate, mitigate, accept temporarily, defer under an approved plan, or close after verification. An exception is not remediation. A mitigation may reduce impact without correcting the configuration. A false-positive disposition must be supported by evidence. A finding may remain open while the owner or approval decision is pending.

## Make exceptions bounded and reviewable

A temporary exception record should identify:

- Finding and resource scope, exact condition, policy version, and remaining exposure.
- Rationale for not remediating now and the options considered.
- Authorized approver, approval date, and the decision's applicable scope.
- Compensating controls, their owner, and evidence that they are operating.
- Review date and expiry or renewal process.
- Removal or reassessment plan, dependencies, and the trigger for earlier review.

Use the consuming project's approved risk acceptance authority. Do not treat a request, informal message, missing owner, or silence as approval. If approval authority or expiry rules are not defined locally, record the decision needed and leave the finding unresolved. Reassess on expiry, control failure, scope change, new evidence, or policy revision.

## Preserve the record

Keep source observations, validation decisions, routing, approvals, exception changes, remediation evidence, and closure rationale in the approved system of record. Record who made a consequential decision and when. Apply local access, retention, and deletion policy, and avoid duplicating sensitive configuration into chat or broad distribution lists.
