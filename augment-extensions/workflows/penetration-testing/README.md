# Penetration Testing Workflow

Project-agnostic guidance for planning, authorizing, conducting, reporting, remediating, and retesting internal or external penetration assessments.

## Overview

This workflow supports security teams, asset owners, engineering and operations teams, internal assessment groups, and external providers as they coordinate an authorized assessment. It helps people make scope and safety decisions explicit, keep evidence traceable, explain uncertainty, assign follow-up work, and record the limits of retesting.

Use it to structure an engagement around a business question and the organization's actual authorization, security, privacy, legal, change-management, risk, and incident processes. The worksheets and checklist are adaptable prompts, not required schemas or approvals.

## Scope and boundaries

The workflow applies to planning and managing an authorized penetration assessment. It distinguishes that work from routine vulnerability discovery, code review, threat modeling, incident response, and remediation tracking. Those activities may inform or follow an assessment, but they do not substitute for its authorization or rules of engagement.

This module is static guidance. It does not grant authorization, choose targets, contact a target or provider, execute tests, validate legal obligations, approve risk, or prove that a system is secure. Linking or browsing this module does not create a testing service. No test should begin until the responsible organization has documented authority, ownership, scope, permitted methods, safety limits, communications, and stop conditions. If any of those are unclear, pause the affected activity and obtain direction from the responsible organization.

Do not copy credentials, personal data, confidential findings, or production evidence into the examples or a module copy. Handle actual evidence only in systems approved by the responsible organization.

## Lifecycle

1. Establish the business question, assessment purpose, candidate assets, owners, participants, and expected deliverables.
2. Confirm explicit authorization and define in-scope assets, exclusions, third parties, allowed methods, schedule, limits, communication, and stop conditions.
3. Review operational readiness, sensitive data, monitoring, access, recovery arrangements, and evidence handling. For an external provider, confirm its personnel and boundaries through local processes.
4. Conduct only the approved work, stay within scope and limits, stop when required, and collect the least intrusive evidence needed.
5. Describe observations and uncertainty, prioritize with the organization's risk method, handle urgent issues through its escalation path, and protect reports.
6. Assign remediation or a separately approved disposition, authorize any retest, verify only the stated correction, record limits, and close through the organization's decision process.
7. Review coordination, coverage, reporting, and follow-through after the engagement.

## Contents

### Rules

- [Lifecycle index](rules/00-index.md) maps the decision sequence and boundaries.
- [Intake and objectives](rules/01-intake-and-objectives.md) defines the business question and distinguishes related security work.
- [Authorization, scope, and rules of engagement](rules/02-authorization-scope-and-rules-of-engagement.md) sets the written permission, boundaries, methods, window, communications, and stop conditions.
- [Readiness and safety](rules/03-readiness-and-safety.md) addresses service impact, monitoring, access, sensitive evidence, recovery, and external providers.
- [Controlled execution and evidence](rules/04-controlled-execution-and-evidence.md) keeps work bounded and records observations with provenance and uncertainty.
- [Findings, reporting, and prioritization](rules/05-findings-reporting-and-prioritization.md) supports consistent reports, local risk decisions, and secure distribution.
- [Remediation, retesting, and closure](rules/06-remediation-retesting-and-closure.md) covers owned dispositions, safe changes, authorized retests, and honest closure.

### Examples

- [Examples index](examples/README.md) explains the fictional materials and how to adapt them.
- [Engagement planning worksheet](examples/engagement-planning-worksheet.md) collects decisions and open questions before approval.
- [Rules-of-engagement checklist](examples/rules-of-engagement-checklist.md) helps reviewers find missing boundaries and safety details.
- [Finding record template](examples/finding-record-template.md) captures evidence, confidence, impact, disposition, and retest limits.
- [Synthetic assessment lifecycle](examples/synthetic-assessment-lifecycle.md) illustrates a fictional engagement without reporting real test results.

## Installation

Link the static guidance in a consuming project with augx link workflows/penetration-testing. Linking exposes documentation only and does not grant permission or start assessment activity.

## Usage

Search for the module with augx search penetration testing, inspect it with augx show workflows/penetration-testing README.md, or browse its declared Markdown assets with augx gui. Link it with augx link workflows/penetration-testing.

These commands expose static documentation. They do not authorize or perform assessment activity. Use the consuming organization's processes to approve and coordinate any real work.

## Related guidance

- [Security Review Workflow](../security-review/README.md) covers software-change review, secret scanning, dependency changes, and AI-generated code.
- The `workflows/vulnerability-management` workflow, where available in the repository, handles findings from authorized discovery through disposition and verification.
- The `workflows/threat-modeling` workflow supports design-time asset, flow, boundary, and mitigation analysis when available.
- [Incident Response Workflow](../incident-response/README.md) supports handling and recovery when an incident occurs.

These guides have different purposes. Follow the responsible organization's processes when work crosses from assessment into incident response, vulnerability management, change, or risk acceptance.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~47,842 characters. The canonical recursive count, including this README and the manifest, is maintained in augment.characterCount in [module.json](module.json).
