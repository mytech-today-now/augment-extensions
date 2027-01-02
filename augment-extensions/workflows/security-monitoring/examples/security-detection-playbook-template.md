# Security Detection and Playbook Record Template

Adapt this template to the consuming project's approved change, alert, incident, and records systems. Delete fields that do not apply and do not create new policy by filling in an example value. Store sensitive evidence only in an approved location and reference it by a permitted identifier.

## Record identity and ownership

- Record ID and version:
- Status in local terminology:
- Detection or playbook owner:
- System and service owners:
- Review owner and local review trigger:
- Related approved project records:

## Purpose and scope

- Security objective and risk or threat addressed:
- System, identity, environment, and time boundary:
- Included and excluded assets or sources:
- Authorization and applicable policy references:
- Decisions still needed, accountable owner, and due condition:

## Data sources and handling

- Source, owner, permitted purpose, and collection boundary:
- Required fields and why each is needed:
- Excluded or minimized sensitive fields:
- Source completeness, delay, reliability, and known gaps:
- Access, forwarding, retention, deletion, and records references:
- Data-handling review and remaining questions:

## Detection design

- Signals and required context:
- Behavior or conditions at a reviewable level:
- Dependencies, assumptions, and blind spots:
- Expected matches and important non-matches:
- Alert context and local routing reference:
- Conditions that may require incident-response handoff:

## Validation and tuning history

| Date or change | Authorized scope and method | Synthetic or approved data | Expected result | Observed result | Coverage and uncertainty | Decision and owner |
| --- | --- | --- | --- | --- | --- | --- |
| Fill in locally | Fill in locally | Identify the approved data | Fill in locally | Fill in locally | Record missing and unmeasured outcomes | Fill in locally |

- Measured false positives or false negatives, if available:
- Duplicate or signal-quality observations:
- Tuning change, rationale, and possible coverage loss:
- Retest cases that preserve meaningful activity:
- Rollback or disable path, if one exists:

## Alert triage and escalation

- Alert identifier, detection version, event time, and timezone:
- Verified facts, inferences, missing context, and confidence:
- Deduplication references and evidence location:
- Local priority and routing decision:
- Assigned owner, acknowledgement expectation, and handoff:
- Signal disposition under local terminology:
- Incident-response decision or reason for no handoff:

## Response playbook

For each proposed action, record the trigger, objective, target, prerequisites, scope, likely effects, risks, authorized operator, required approval, verification, rollback or recovery where feasible, and handoff. Record explicitly when an action is only discussed or rehearsed and was not performed.

| Step | Trigger and purpose | Prerequisites and scope | Risk and authority | Verification | Rollback or recovery | Handoff |
| --- | --- | --- | --- | --- | --- | --- |
| Fill in locally | Fill in locally | Fill in locally | Refer to local authority | Fill in locally | Fill in locally | Fill in locally |

## Measurement and maintenance

- Coverage population, denominator, and known exclusions:
- Signal quality and operational load measures with definitions:
- Response-timeliness measure and local meaning:
- Source, threat, system, policy, or ownership changes to monitor:
- Revalidation, update, or retirement criteria:
- Residual uncertainty, owner, and next review trigger:

## Evidence and decision record

- Approved evidence references and handling restrictions:
- Summary of the decision and rationale:
- What the evidence does not establish:
- Approver or operator references according to local policy:
- Follow-up owner and completion evidence:

This template is a documentation aid, not a monitoring rule, response approval, incident record, or guarantee of detection.
