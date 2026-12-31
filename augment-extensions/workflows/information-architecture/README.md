# Information Architecture Workflow

Project-agnostic guidance for organizing content and concepts, shaping navigation, and planning findability validation before substantial UI work.

## Overview

Use this workflow to turn project goals, user tasks, available content, and constraints into a documented structure that people can review and evaluate. It covers framing, content inventory, concepts and labels, candidate hierarchies, decision records, pre-UI validation, handoff, and maintenance.

The workflow helps teams make the structure and its evidence visible. It does not decide product policy, approve terminology, perform user research, implement screens, or guarantee that people can use a proposed structure.

## Boundaries

- This module is static guidance. Linking it adds written material only. It does not contact participants, collect data, run card sorts or tests, or change a consuming product.
- Local product owners decide which audiences, tasks, content, policies, and terminology matter. Record missing authority or evidence as an open question instead of filling it with an assumption.
- The example is fabricated and untested. It is not research evidence or an approved sitemap.
- Information architecture can help describe labels and findability concerns. It does not establish that an implemented interface is accessible or usable.
- Handoff to interaction, visual, and content design or implementation when decisions move into those disciplines. This module does not duplicate their full guidance.

## Workflow

1. [Frame outcomes and evidence](rules/01-frame-outcomes-and-evidence.md): identify intended outcomes, relevant people and tasks, constraints, available evidence, owners, and unresolved questions.
2. [Inventory content](rules/02-inventory-content.md): record the content and page types that matter, selecting fields to fit the decision.
3. [Model concepts and labels](rules/03-model-concepts-and-labels.md): identify concepts, categories, synonyms, ambiguity, language needs, and understandable terms.
4. [Propose a structure](rules/04-propose-a-structure.md): document the hierarchy, groupings, relationships, important placements, and task destinations.
5. [Compare options and record decisions](rules/05-compare-options-and-record-decisions.md): preserve rationale, tradeoffs, risks, assumptions, ownership, and proposal status.
6. [Validate before UI work](rules/06-validate-before-ui-work.md): select a method for the question, define tasks and observable measures, protect participants, and report limits.
7. [Prepare handoff and maintenance](rules/07-prepare-handoff-and-maintenance.md): package useful artifacts, open questions, ownership, and revisit triggers.

## Contents

### Rules

- [Workflow index](rules/00-index.md)
- [01. Frame outcomes and evidence](rules/01-frame-outcomes-and-evidence.md)
- [02. Inventory content](rules/02-inventory-content.md)
- [03. Model concepts and labels](rules/03-model-concepts-and-labels.md)
- [04. Propose a structure](rules/04-propose-a-structure.md)
- [05. Compare options and record decisions](rules/05-compare-options-and-record-decisions.md)
- [06. Validate before UI work](rules/06-validate-before-ui-work.md)
- [07. Prepare handoff and maintenance](rules/07-prepare-handoff-and-maintenance.md)

### Examples and template

- [Examples guide](examples/README.md) explains the example and its limits.
- [Information architecture brief template](examples/information-architecture-brief-template.md) is a reusable worksheet for project-specific work.
- [Synthetic learning resource hub](examples/synthetic-learning-resource-hub.md) shows a proposed structure, task map, decision record, and validation plan without participant results.

## Setup

This module contains static guidance and has no research or product setup. From a project that can access the module, link it with Augx:

```sh
augx link workflows/information-architecture
```

## Usage

Search or browse it with the existing CLI or GUI:

```sh
augx search "information architecture"
augx show workflows/information-architecture README.md
augx gui
```

Linking does not run research or change project navigation. Start with the [workflow index](rules/00-index.md), use the [brief template](examples/information-architecture-brief-template.md), and replace every example input with current project evidence or an explicitly owned decision.

## Related guidance

- `workflows/interaction-design` takes structure decisions into observable interaction states, transitions, feedback, and recovery.
- `workflows/responsive-design` addresses how chosen content and components adapt across viewports and input modes.
- `workflows/documentation` helps teams maintain durable project documentation after handoff.

Use those modules when their work is in scope. This module remains focused on the organization, labels, relationships, and findability of information.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 40,360

The canonical recursive module character count is maintained in `augment.characterCount` in [module.json](module.json).
