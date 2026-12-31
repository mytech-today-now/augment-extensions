# Data Protection Workflow Index

Use this workflow for a new or changed use of information, and whenever a control failure or suspected disclosure changes the risk. Start with the consuming organization's policy and authority map. This module is static guidance: it cannot classify data, change controls, establish legal duties, or respond to an incident for a project.

## Choose the entry point

| Situation | Start here | Expected handoff |
|---|---|---|
| New collection, purpose, dataset, provider, or AI feature | [01. Ownership and classification](01-ownership-and-classification.md) | Data owner confirms purpose, scheme, and decision roles. |
| Changed data path, extra copy, or unclear necessity | [02. Purpose, minimization, and flows](02-purpose-minimization-and-flows.md) | System owner maps the path and proposes what can be removed or reduced. |
| New safeguard or requested exception | [03. Control selection and exceptions](03-control-selection-and-exceptions.md) | Authorized owner decides, and an operator records what can actually be applied. |
| Need to show whether a safeguard works | [04. Control verification and review](04-control-verification-and-review.md) | Reviewer records evidence, limits, and unresolved gaps. |
| Information may have reached an unauthorized place or person | [05. Suspected data leaks](05-suspected-data-leaks.md) | Incident authority coordinates response with security and privacy roles. |

If a leak may still be occurring, follow the suspected-leak handoff immediately. Do not delay necessary authorized containment to finish classification, inventory, or paperwork.

## Confirm roles and authority

Before routine review, identify by role:

1. Who approves the purpose and classification decision?
2. Who owns the system and can explain its actual data path?
3. Who may apply or test each control?
4. Who independently reviews the evidence and accepts residual risk?
5. Which security, privacy, legal, and incident authorities receive escalations?

Use the organization's current policy and contact route. If the responsible owner, scheme, control authority, or escalation path is unknown, record it as an unresolved decision and request an authorized assignment. Do not substitute this module's wording for local authority.

## Keep a small, useful record

For each review, record only what the approved project record requires:

- system or project reference and review date;
- accountable roles and approved purpose;
- information categories and the approved scheme and label, or the missing decision;
- data sources, recipients, trust boundaries, and meaningful copies;
- selected controls, owners, exceptions, and residual risks;
- evidence reference, scope, result, reviewer, and limitations;
- unresolved decisions, escalation, next review trigger, and due point set by the owner.

Do not put data samples, credentials, secret values, or unnecessary personal details in the worksheet. Store sensitive evidence only in an approved location and use a permitted reference.

## Decision states

Use terms the consuming organization understands. At minimum, distinguish:

- **Confirmed:** the stated fact is supported by identified evidence for the stated scope.
- **Partial:** some expected behavior is evidenced, but coverage or a material condition remains unresolved.
- **Not verified:** evidence is absent, inaccessible, stale, or does not test the claim.
- **Failed:** evidence shows the expected behavior did not hold.
- **Exception requested or approved:** keep the request separate from approval. An undocumented or expired exception is not approval.

If a needed safeguard cannot be verified, describe the gap, scope, owner, interim decision, and escalation. Do not report an assumption as a pass.

## Reassessment triggers

Return to ownership, purpose, flow, control, and evidence decisions when the purpose changes, a new source or recipient appears, a provider or model changes, a new data store or copy is added, a control fails, a suspected leak occurs, or policy and ownership change. Record who accepted any remaining risk and when or under what trigger the decision must be revisited.
