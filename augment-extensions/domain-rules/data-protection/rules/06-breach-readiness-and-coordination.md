# Breach Readiness and Coordination

This rule helps privacy and engineering teams coordinate within the consuming organization's incident process. It is not an incident-response plan. NIST SP 800-61 Revision 3 provides current cybersecurity incident-response recommendations; GDPR Articles 32-34 describe security and specified personal-data-breach duties only within that Regulation's scope. See [incident readiness sources](../sources.md#incident-readiness).

## Prepare before an incident

- Name the security incident lead, privacy contact, service owner, legal contact, communications owner, and provider escalation path. Keep contacts and delegated authority current.
- Know how to preserve relevant logs and system state with restricted access, how to contain processing safely, and how to recover service without restoring data that should remain deleted.
- Prepare a fact-gathering record that captures sources and timestamps without copying unnecessary personal data. Pre-approve secure channels for internal escalation and provider coordination.
- Rehearse a synthetic scenario involving unintended disclosure, loss, alteration, access, or re-identification. Include backups, exports, logs, vendors, and downstream recipients.

## Triage and contain

Escalate a suspected event through the established security process. Determine what is known and unknown, what systems and data flows may be affected, whose information may be involved, which copies or recipients are in scope, and whether access or processing is continuing. Separate confirmed facts from estimates.

Coordinate containment with service owners so it stops ongoing exposure without destroying evidence or causing uncontrolled data loss. Restrict affected access, preserve relevant evidence according to incident procedure, record each action and time, and avoid broad cleanup that could remove evidence or affect unaffected people.

## Assess obligations and communicate

Have the designated privacy and legal owners assess whether the event is a personal-data breach under applicable law, the relevant organizational roles, affected people, exceptions, and required notifications or communications. Determine any applicable deadline from current law and the actual trigger; this module sets no notification deadline. Follow contract, regulator, and internal escalation terms that apply.

Communications should be accurate, authorized, accessible to their audience, and limited to supported facts. Coordinate any affected-person, customer, regulator, law-enforcement, or public notice through the designated owners. Do not speculate, promise an outcome, or disclose more personal information while explaining the event.

## Recovery and learning

Restore from a verified state, monitor for recurrence, close temporary access, and account for retained or restored copies. After stabilization, review root causes, privacy impact, decisions, delays, evidence gaps, and whether affected data maps, controls, contracts, defaults, or training need revision. Assign owners and dates for follow-up without retaining unnecessary incident data.
