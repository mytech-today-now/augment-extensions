# AI Agent Incident Response Workflow

Project-agnostic guidance for responding to harmful or materially incorrect AI agent output, suspected disclosure, unauthorized actions, runaway activity, or unexpected resource use.

## Overview

Use this workflow when a team needs to coordinate a response to an AI agent or an agent-enabled workflow that may have affected people, data, systems, or downstream work. It gives operators and incident owners a sequence for opening a response, containing ongoing activity, assessing impact, preserving evidence, choosing a safe response, recovering, communicating, and reviewing what happened.

The intended audience includes service owners, incident coordinators, platform and operations staff, security and privacy responders, and people responsible for agent-enabled workflows. Apply only the steps relevant to the observed impact, while following the consuming organization’s incident process.

## Scope and boundaries

This module is static guidance. It does not monitor agents, stop processes, revoke access, perform rollbacks, notify people, or execute commands. It cannot establish severity, authority, policy, legal duties, or whether an action is reversible. The consuming project and its authorized people remain responsible for the controls that actually exist, incident decisions, applicable policies, and any external obligations.

Use local severity definitions, owners, escalation routes, access controls, privacy and retention rules, and recovery procedures. Do not infer a universal score or response threshold from this module. Treat irreversible actions, exposed data, external messages, and downstream copies as separate effects that may need separate review.

## Contents

### Rules

- [00. Workflow index](rules/00-index.md) - The response sequence, role boundaries, and rule map.
- [01. Recognize and open an incident](rules/01-recognize-and-open.md) - Triggers, initial facts, and the difference between a contained wrong answer and an incident with external effects.
- [02. Contain ongoing activity](rules/02-contain-activity.md) - Authorized, available controls and the evidence and service effects to consider.
- [03. Assess impact and preserve evidence](rules/03-impact-and-evidence.md) - Scope downstream effects, protect evidence, and separate facts from uncertainty.
- [04. Choose a safe response](rules/04-triage-and-escalation.md) - Local policy, decision authority, escalation, and response choices.
- [05. Roll back and recover](rules/05-recovery.md) - Scoped recovery, approval, validation, staged reactivation, and remaining uncertainty.
- [06. Communicate and record decisions](rules/06-communication-and-records.md) - Factual updates, decision records, and conditional external contact.
- [07. Run a post-incident review](rules/07-post-incident-review.md) - Blameless analysis and verifiable follow-up actions.

### Examples

- [Examples guide](examples/README.md) - How to use the worksheets and synthetic scenario.
- [Incident intake and action record](examples/incident-intake-template.md) - A local worksheet for intake, evidence, decisions, recovery, and follow-up.
- [Synthetic agent incident](examples/synthetic-agent-incident.md) - A fabricated example that follows the response from detection through review.

## Installation

From a consuming project, link the static guidance:

```sh
augx link workflows/incident-response
```

To remove the guidance from that project later, run `augx unlink workflows/incident-response`. Linking and unlinking do not apply incident controls.

## Usage

Start with the index, record only the minimum useful facts, and identify who is coordinating. If activity may still be causing harm, an authorized operator should use a control that exists in the consuming system. Do not delay needed containment to collect more evidence. Then assess affected users, systems, data, tools, outputs, and downstream actions; preserve relevant records under local rules; and escalate according to the organization’s process.

Before recovery or reactivation, establish what changed, whether a scoped recovery is possible and authorized, what still needs review, and who can approve the next step. Use the worksheets as notes, not as an executable configuration or incident system.

Discover and browse the module with Augx:

```sh
augx search "AI agent incident response"
augx show workflows/incident-response
augx show workflows/incident-response rules/00-index.md
augx gui
```

The terminal GUI reads the module’s canonical README, rules, and examples as static text. Linking does not activate controls or make the guidance an incident-response service.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~40,520 characters. This canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json).
