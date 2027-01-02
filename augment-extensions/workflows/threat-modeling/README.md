# Threat Modeling Workflow

## Overview

This module provides static, project-agnostic guidance for planning, recording, and revisiting threat models before significant feature, integration, data-flow, or architecture changes. It helps a team identify what matters, where trust changes, how a plausible threat could affect an asset, and what evidence is still needed.

The module is guidance only. Linking it does not install security tools, run an analysis, enforce approval, certify a design, or prove that a system is secure or threat-free. Follow the consuming project's security, privacy, risk, and review policies wherever they define requirements.

## When to use it

Use a full threat model when a proposed change adds or materially changes an external interface, sensitive data flow, identity or authorization behavior, trust boundary, privileged action, significant service or dependency integration, persistence behavior, or major architecture. For a low-impact change, use the lightweight triage described in [the trigger and scope rule](rules/01-trigger-and-scope.md), and record why a broader model is not warranted.

Escalate when triage reveals a sensitive asset, meaningful authority, a new boundary, a material unknown, or a plausible high-impact abuse path. The consuming project's policy determines required gates, approvers, frameworks, risk scales, and record locations.

## Workflow

1. **Trigger and scope:** decide the level of analysis, define the change and system boundary, and separate verified facts from assumptions and questions.
2. **Map the system:** identify important assets, actors, entry points, data and control flows, and trust boundaries.
3. **Identify and assess threats:** describe plausible paths to impact, use the project's risk method, and record uncertainty and confidence.
4. **Select and verify mitigations:** tie each proposed control to a threat and enforcement point, then record its status, evidence, validation, and residual risk.
5. **Record and maintain:** use existing project records, summarize the result proportionately, and revisit the model when its inputs change.

## Contents

- [Rules index](rules/00-index.md) is the entry point and links to each workflow stage.
- [Examples guide](examples/README.md) explains the synthetic end-to-end example and reusable record template.
- [Synthetic webhook delivery model](examples/synthetic-webhook-delivery.md) shows scope, assets, entry points, flows, boundaries, threats, proposed controls, residual risks, and verification status.
- [Threat model record template](examples/threat-model-record-template.md) provides a starting structure that teams can adapt to their own process.

## Installation

Link the static guidance with Augx. This makes its files available to the consuming project but does not install or run security tools:

```sh
augx link workflows/threat-modeling
```

## Usage

Search, inspect, and link the static guidance with the normal Augx commands:

```sh
augx search threat modeling
augx show workflows/threat-modeling
augx gui
```

In the GUI, find the workflow under Workflows, open its details, and browse the declared README, rules, and examples. Browsing or linking only makes this guidance available to the consuming project.

## Related security guidance

This module covers the pre-change lifecycle for understanding a system and its plausible threats. [Security Review](../security-review/README.md) is a shorter change-review workflow that also addresses secret scanning, dependency review, and AI-generated code. [Access Control Review](../access-control-review/README.md) gives deeper guidance for authorization design, implementation, assessment, and reassessment. Use those modules alongside this one when their focused work applies; this module does not replace them.

## Privacy and limits

Keep threat records limited to information needed for the review. Use the consuming project's data classification, access, and retention rules. Do not place credentials, customer records, or sensitive production architecture in examples or prompts. Share confidential design information with an external service only when project policy authorizes it, and avoid publicly disclosing exploitable details.

A threat model supports analysis. Its coverage depends on the scope, evidence, assumptions, and people involved. A completed record is not proof of security and does not establish exhaustive threat coverage.

## Character Count

The verified recursive character count is 29,647 characters.
