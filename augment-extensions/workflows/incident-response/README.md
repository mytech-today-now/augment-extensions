# Security Incident Response Workflow

Static, project-agnostic guidance for responding to cybersecurity incidents, including incidents involving AI models, agents, tools, data, and integrations.

## Overview

### Purpose and audience

Use this workflow to organize a response from preparation and recognition through intake, containment, impact assessment, eradication, recovery, communication, and post-incident learning. It is written for people coordinating or supporting a response, such as system owners, security and privacy responders, operations staff, and other roles defined by the consuming organization.

The sequence is adaptable. Follow local authority, incident roles, severity definitions, records practices, escalation paths, and qualified advice. Use only the steps that fit the evidence and the affected environment.

## Scope and limits

The module is static procedural guidance. It does not monitor systems or detect incidents, disable agents, revoke access, execute commands, notify people, restore services, determine legal duties, or provide an incident-response service. Authorized people make decisions and use controls that actually exist in their environment.

The guidance covers common cases such as phishing, compromised accounts, malware or ransomware, exposed or altered data, unauthorized access, service disruption, and compromised software or suppliers. AI-related examples include prompt injection that leads to unauthorized action or disclosure, unsafe tool use, compromised models or dependencies, exposed credentials or training data, poisoned data, compromised integrations, and runaway automation.

Do not infer a universal severity score, response threshold, notification deadline, or guarantee of recovery. Protect evidence and personal information under local access, privacy, retention, and deletion rules. Do not assume an external action or affected data can be reversed.

## Response stages

1. Prepare and recognize a suspected incident.
2. Open and triage the response using confirmed facts, hypotheses, and unknowns.
3. Contain ongoing activity through authorized, available controls.
4. Assess possible impact and preserve the minimum useful evidence.
5. Identify and eradicate the confirmed cause and persistence.
6. Recover and validate integrity before approved restoration or reactivation.
7. Communicate and escalate through authorized local routes.
8. Review what happened and assign verifiable improvements.

Immediate containment may be needed before intake is complete. Use local procedures to decide who acts and what must be recorded.

## Contents

### Rules

- [00. Rules index](rules/00-index.md) - Sequence, roles, and boundaries.
- [01. Prepare, recognize, open, and triage](rules/01-recognize-and-open.md) - Readiness, common signals, initial reporting, and minimum intake facts.
- [02. Contain activity](rules/02-contain-activity.md) - Conditional guidance for limiting further impact.
- [03. Assess impact and preserve evidence](rules/03-impact-and-evidence.md) - Affected scope, evidence, and uncertainty.
- [04. Eradicate the cause](rules/04-eradicate-the-cause.md) - Approved removal or neutralization of the confirmed cause.
- [05. Recover and validate](rules/05-recovery.md) - Integrity checks, staged restoration, and residual impact.
- [06. Communicate and escalate](rules/06-communication-and-records.md) - Factual updates and authorized routes.
- [07. Review and improve](rules/07-post-incident-review.md) - Blameless learning and verifiable follow-up.

### Examples

- [Examples guide](examples/README.md) - Using the worksheets safely.
- [Incident record template](examples/incident-intake-template.md) - Intake, timeline, evidence, actions, recovery, and follow-up.
- [Synthetic incident](examples/synthetic-agent-incident.md) - A fabricated AI-enabled incident used to illustrate the stages.

## Installation

From the consuming project, link the static guidance with the normal Augx command:

    augx link workflows/incident-response

Remove the link with augx unlink workflows/incident-response. Linking and unlinking do not apply incident controls.

## Usage

Start with local reporting and the index. Record the observation, when it occurred, affected systems or data, whether activity continues, and who is coordinating. Mark what is confirmed, what is a working hypothesis, and what remains unknown. If harm may continue, an authorized operator should use an available control and record the action and its effects.

Preserve only evidence needed for the response. Before eradicating, restoring, or resuming automation, identify the cause, the approval owner, the checks needed to verify integrity, and any unresolved impact. Treat worksheets as notes, not executable configuration or an incident-management system.

Discover and browse the module:

    augx search "cybersecurity incident"
    augx show workflows/incident-response
    augx show workflows/incident-response rules/00-index.md
    augx gui

## Version

Module version: 1.1.0.

## Character count

The complete module contains ~31,605 characters. This canonical recursive count is maintained in augment.characterCount in [module.json](module.json).
