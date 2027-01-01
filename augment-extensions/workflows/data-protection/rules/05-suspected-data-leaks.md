# Suspected Data Leaks

Use this rule when information may have been disclosed, exposed, copied, retained, or accessed outside an approved purpose or boundary. Follow the consuming organization’s incident process and authority. This module does not determine incident severity, legal duties, notification deadlines, or whether a disclosure is reportable.

## Act on ongoing exposure first

If exposure may still be occurring, an authorized operator should use an available and proportionate containment measure under local procedures. This may include limiting an affected route, permission, integration, export, or logging path when the operator has authority and the effect is understood.

Do not delay necessary authorized containment to finish the inventory or worksheet. Avoid broad or irreversible changes without the required authority. Preserve relevant evidence and service continuity where possible. Notify the established security or incident authority promptly. Bring in privacy, legal, data, and system owners through the local escalation route.

For the general incident lifecycle, use `workflows/incident-response`. This rule adds data-specific scope and handoffs; it does not replace the general incident process.

## Scope the data and boundaries

As facts become available, identify:

- data categories and approved labels, or the unresolved classification decision;
- affected people or groups using only the detail needed by authorized responders;
- source systems, identities, recipients, trust boundaries, and time range;
- known or possible copies in logs, exports, analytics, backups, caches, providers, and downstream systems;
- the access or use that occurred, the evidence for it, and what remains unknown;
- controls that failed, were bypassed, were unavailable, or cannot yet be checked.

Separate confirmed facts, estimates, and unknowns. Do not copy sensitive payloads into an unrestricted incident note. Preserve evidence under local handling and retention rules, and record permitted references to its controlled location.

## Escalate decisions to the proper authority

The incident owner coordinates response. The data owner helps interpret purpose and classification. System operators explain and apply available controls. Security and privacy authorities assess the situation within their roles. Legal or other designated advisors determine applicable obligations when engaged by the organization.

Do not decide autonomously whether to contact affected people, regulators, customers, providers, or the public. External communication, irreversible deletion, and other high-impact actions use the consuming organization’s authorized process. Do not invent deadlines or imply legal advice.

## Verify containment and recover carefully

Record which control was applied, by whom, under what authority, its scope, side effects, and the evidence that exposure stopped or narrowed. If containment cannot be confirmed, state that uncertainty and escalate it. Keep investigation and control changes coordinated so evidence is not unintentionally lost.

Before restoring a data path or access, have the authorized owner confirm the cause is understood well enough for the proposed step, required safeguards are present, and an operator has verified the relevant behavior. Use staged restoration where local procedures support it. Record remaining uncertainty, follow-up owners, and reassessment triggers in the incident system of record.
