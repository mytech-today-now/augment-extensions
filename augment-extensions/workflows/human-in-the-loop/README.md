# Human-in-the-Loop Workflow

Project-agnostic guidance for pausing consequential or materially ambiguous work, asking an authorized human for a bounded decision, and resuming only when the approved scope still matches.

## Overview

Use this workflow during software, research, and content tasks when an action may affect people, data, safety, security, privacy, cost, legal or compliance exposure, user intent, or an irreversible result. It helps an agent make a proportionate choice between proceeding, inspecting further, clarifying, and waiting for approval.

Routine, low-impact, reversible work that fits the request, repository policy, and available capabilities can proceed without an extra approval gate. This module does not define a universal risk score, approval hierarchy, retention period, or project policy. The consuming project's documented rules and authority remain in control.

## Boundaries

This module is static guidance. It does not provide an approval service, runtime policy engine, human contact channel, credentials, permissions, or authority to act. A human response cannot grant unavailable capabilities or override higher-priority instructions, law, security controls, or applicable policy. Approval does not guarantee that an action is safe or correct.

## Installation

Link the static guidance from a project that uses Augx:

```sh
augx link workflows/human-in-the-loop
augx show workflows/human-in-the-loop README.md
```

In `augx gui`, search for `human-in-the-loop`, `escalation`, or `approval`, inspect this module's metadata, and browse its README, rules, template, and examples. The GUI reads static content only. Linking does not create an approval flow or change the project's policy.

## Usage

1. Read [risk triage](rules/01-risk-triage.md) and [escalation triggers](rules/02-escalation-triggers.md) before a consequential action.
2. If a decision is needed, stop the action and use the [decision request process](rules/03-request-a-decision.md) with the [request template](templates/decision-request.md).
3. Check [authority and approval scope](rules/04-authority-and-approval-scope.md), then follow [safe waiting and response handling](rules/05-safe-waiting-and-responses.md).
4. Record the minimum required context and [revalidate before acting](rules/06-recording-and-revalidation.md).
5. Read the [illustrative scenarios](examples/scenarios.md) to see when to proceed, pause, clarify, or keep an action pending.

## Contents

- [Risk triage](rules/01-risk-triage.md)
- [Escalation triggers](rules/02-escalation-triggers.md)
- [Request a decision](rules/03-request-a-decision.md)
- [Authority and approval scope](rules/04-authority-and-approval-scope.md)
- [Safe waiting and responses](rules/05-safe-waiting-and-responses.md)
- [Recording and revalidation](rules/06-recording-and-revalidation.md)
- [Decision request template](templates/decision-request.md)
- [Illustrative scenarios](examples/scenarios.md)

## Version

Module version: 1.0.0.

## Character Count

Character Count: 19,271
