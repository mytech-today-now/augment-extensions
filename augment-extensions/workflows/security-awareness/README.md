# Security Awareness Workflow

Project-agnostic guidance for ongoing security learning, safe phishing simulation planning, suspicious-activity reporting, and habit reinforcement for developers and operators.

## Overview

Use this workflow to plan a learning program around observable objectives, give people accessible ways to practice and report, and improve activities using evidence and participant feedback. It covers the full awareness lifecycle from purpose and ownership through evaluation and revision.

This module is static guidance. It does not send training messages, run a simulation, collect participant data, monitor systems, or provide a training service. A consuming organization decides whether an exercise is appropriate and supplies its own owners, approvals, policies, legal interpretation, cadence, retention, and employment decisions.

## Workflow

1. Define the learning objective, accountable owner, participants, boundaries, and local policy references.
2. Select role-relevant material for developers and operators. Make it understandable and accessible across languages, experience levels, and work contexts.
3. Decide whether a simulation is appropriate. If it is approved, document its scope, safeguards, communication, debrief, stop conditions, and limitations. Use a tabletop or discussion activity when a simulation could harm trust or cause unintended impact.
4. Provide a safe way to practice reporting suspicious activity. Never request or capture passwords, MFA codes, session tokens, or other secrets.
5. Give constructive feedback, support participants, and reinforce secure habits through managers and leadership.
6. Review learning and behavior over time. Use multiple signals and revise when feedback, false positives, accessibility gaps, threats, or organizational context change.

## Contents

- [Rules index](rules/00-index.md) is the entry point.
- [Program purpose, owners, and boundaries](rules/01-purpose-ownership-scope.md)
- [Audience and learning design](rules/02-audience-and-learning-design.md)
- [Phishing simulation planning](rules/03-simulation-planning.md)
- [Safe exercise operation](rules/04-safe-exercise-operation.md)
- [Privacy, fairness, and trust](rules/05-privacy-fairness-and-trust.md)
- [Reporting, debriefing, and reinforcement](rules/06-reporting-and-reinforcement.md)
- [Measurement and improvement](rules/07-measurement-and-improvement.md)
- [Examples guide](examples/README.md)
- [Awareness activity planning template](examples/awareness-activity-plan-template.md)
- [Synthetic no-send discussion scenario](examples/synthetic-no-send-discussion.md)

## Related guidance

- [Security Review](../security-review/README.md) covers change-focused review, secret scanning, dependency review, and AI-generated code.
- [Security Monitoring](../security-monitoring/README.md) covers signals, detections, alerts, and monitoring operations.
- [Incident Response](../incident-response/README.md) covers suspected or confirmed incident decisions and actions.
- [Secure SDLC](../secure-sdlc/README.md) covers security practices across software delivery.
- [Privacy Engineering and Data Protection](../../domain-rules/data-protection/README.md) provides deeper privacy lifecycle guidance.

Use the relevant module for its own scope. The consuming organization's policies govern approvals, escalation, privacy, accessibility, employment, records, retention, and external communication.

## Setup

Link the static guidance into a consuming project:

```sh
augx link workflows/security-awareness
```

## Usage

Search, inspect, and browse it with Augx:

```sh
augx search "security awareness"
augx search phishing simulation
augx show workflows/security-awareness
augx show workflows/security-awareness rules/00-index.md
augx gui
```

In the GUI, find the workflow under Workflows, open its details, and browse the declared README, rules, and examples. Linking makes the written guidance available in the consuming project. It does not conduct training or change that project's security policy.

## Limits

Training completion, exercise outcomes, or a low click rate do not prove secure behavior, individual competence, or regulatory compliance. Results depend on the learning objective, audience, conditions, measurement method, and organizational context. Treat them as limited program evidence, protect participant trust, and route consequential decisions to the consuming organization's authorized owners.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 35,816 characters. The canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json).
