# Security Monitoring Workflow

Project-agnostic guidance for defining, validating, tuning, and maintaining security detections, alert handling, and bounded response playbooks.

## Overview

Use this workflow to connect a documented security risk to authorized data sources, a testable detection, a useful alert, and an owned response plan. Keep the record clear about scope, source quality, privacy constraints, uncertainty, and the person or process responsible for each decision.

The guidance is static. It does not configure a SIEM or other provider, install an agent, collect telemetry, run a detection, send an alert, approve a response, or execute an operational action. Follow the consuming project's security, privacy, legal, incident, access-control, and records policies. Where those policies do not define an approach, identify the decision and obtain it from the responsible project owner. This module does not set universal severities, thresholds, retention periods, response deadlines, or approval roles.

## Lifecycle

1. Define the objective, system boundary, authorized sources, ownership, and applicable policies.
2. Minimize telemetry and document source completeness, reliability, access, retention, and deletion under local rules.
3. Describe each detection use case, its signals, logic, expected context, dependencies, blind spots, owner, and validation evidence.
4. Validate with authorized methods and synthetic or approved test data. Record quality, coverage, duplicates, tuning, and remaining uncertainty.
5. Triage alerts using local priority and routing rules. Keep a signal distinct from a confirmed incident.
6. Maintain response playbooks with explicit authority, prerequisites, scope, risks, verification, rollback where feasible, and handoff.
7. Review coverage, alert quality, operational load, timeliness, ownership, and changes. Revalidate, update, or retire stale detections and playbooks.

## Contents

- [Rules index](rules/00-index.md) maps the lifecycle and related workflows.
- [Scope, objectives, and authority](rules/01-scope-objectives-authority.md) defines what may be monitored and who owns decisions.
- [Telemetry and data handling](rules/02-telemetry-and-data-handling.md) covers source quality, minimization, access, and local retention requirements.
- [Detection use cases](rules/03-detection-use-cases.md) explains how to document signals, behavior, context, dependencies, and blind spots.
- [Validation and tuning](rules/04-validation-and-tuning.md) covers safe tests, coverage, noisy results, tuning, and uncertainty.
- [Alert triage and escalation](rules/05-alert-triage-and-escalation.md) addresses context, routing, acknowledgement, and incident handoff.
- [Response playbooks](rules/06-response-playbooks.md) describes bounded investigation, containment, communication, recovery, and follow-up.
- [Measurement and maintenance](rules/07-measurement-and-maintenance.md) reviews quality, operating load, ownership, drift, and revalidation.
- [Examples guide](examples/README.md) explains the safe fictional example and adaptable record.
- [Detection and playbook record template](examples/security-detection-playbook-template.md) provides fields teams can adapt to their approved process.
- [Synthetic monitoring lifecycle](examples/synthetic-security-monitoring-lifecycle.md) shows a fabricated use case through validation, triage, a tabletop response, and reassessment.

## Related guidance

- [Threat Modeling](../threat-modeling/README.md) helps identify risks and trust boundaries that monitoring may need to cover.
- [Security Review](../security-review/README.md) reviews changes, dependencies, secrets, and generated code. It does not define ongoing detection operations.
- [Observability](../observability/README.md) helps design application and agent telemetry. This workflow applies security use cases and alert decisions to authorized signals.
- [Vulnerability Management](../vulnerability-management/README.md) manages vulnerability findings through remediation or documented risk decisions.
- [Incident Response](../incident-response/README.md) guides the handling of a suspected or confirmed incident. An alert alone does not establish an incident.
- [Privacy Engineering and Data Protection](../../domain-rules/data-protection/README.md) provides deeper privacy lifecycle guidance for data and records.

Use each workflow for its own scope and follow the consuming project's process for escalation, evidence, access, retention, approval, and external communication.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/security-monitoring
```

Linking makes the module available as project guidance. It does not configure, enable, or run monitoring software or response actions.

## Usage

Start at the rules index. Record the local owner, objective, authorized data sources, policy references, unresolved decisions, and the evidence needed to validate a use case. Keep detection and response records in the consuming project's approved system. Use synthetic or specifically approved test data, and record what a test did not cover.

Search and inspect the module with Augx:

```sh
augx search "security monitoring"
augx search "security-monitoring"
augx show workflows/security-monitoring
augx show workflows/security-monitoring rules/00-index.md
augx gui
```

In the GUI, find this workflow under Workflows, open its details, and browse the declared README, rules, and examples. Use the normal link or unlink controls to manage the guidance in the consuming project.

## Limits

Monitoring can miss activity when sources are absent, delayed, incomplete, misconfigured, or outside the documented scope. A detection result is evidence to assess, not proof of a security incident. A clean test or low alert volume does not prove coverage or safety. Record these limits and route consequential decisions through the authority assigned by the consuming project.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 41,425 characters. The canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json).
