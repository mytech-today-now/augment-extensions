# Design Critique Workflow

## Overview

Use this project-agnostic workflow to prepare, facilitate, document, synthesize, and follow up on a critique of a design artifact. The aim is useful feedback tied to the work, project goals, and available evidence. A critique can identify questions and options. It does not make every preference a defect or give every participant approval authority.

Start with [the rules index](rules/00-index.md). Use the [critique record template](examples/design-critique-record-template.md) to capture the session and the [fictional account setup example](examples/fictional-account-setup-critique.md) to see how uncertainty, disagreement, a decision, and follow-up can be recorded.

## Contents

### Rules

- [Rules index](rules/00-index.md) maps the session stages and boundaries.
- [Purpose and scope](rules/01-purpose-and-scope.md) frames the artifact, decision, goals, sources, evidence, and limits.
- [Participants and evidence](rules/02-prepare-participants-and-evidence.md) prepares roles, context, access needs, and working norms.
- [Facilitation](rules/03-facilitate-the-session.md) provides an adaptable sequence and ways to reduce common group effects.
- [Actionable findings](rules/04-record-actionable-findings.md) separates observations, interpretations, impacts, questions, recommendations, and assumptions.
- [Synthesis and follow-up](rules/05-synthesize-decide-and-follow-up.md) records distinctions, decisions, owners, outcomes, and later revision checks.

### Examples and template

- [Examples guide](examples/README.md) explains how to adapt the sample records.
- [Critique record template](examples/design-critique-record-template.md) provides a reusable worksheet.
- [Fictional account setup critique](examples/fictional-account-setup-critique.md) demonstrates a complete synthetic session and follow-up.

## Suggested path

1. [Establish purpose and scope](rules/01-purpose-and-scope.md). Name the artifact, revision, decision, intended users, goals, constraints, design sources, evidence, and in-scope questions.
2. [Prepare participants and evidence](rules/02-prepare-participants-and-evidence.md). Set roles and access needs, share context, and agree on respectful norms.
3. [Facilitate the session](rules/03-facilitate-the-session.md). Orient participants, gather observations, discuss possible impact, ask questions, and identify candidate next steps.
4. [Record actionable findings](rules/04-record-actionable-findings.md). Keep observations, interpretations, evidence, impacts, assumptions, and recommendations distinct.
5. [Synthesize and follow up](rules/05-synthesize-decide-and-follow-up.md). Preserve useful disagreement, document decisions and suggestions separately, assign owned outcomes, and revisit findings against a later revision.

Adapt the sequence to the artifact, group, time, and participation needs. A short asynchronous review can use the same distinctions without copying a meeting agenda.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/design-critique
```

Linking makes the written guidance available to the project. It does not install facilitation software or automated checks.

## Usage

Start with the [rules index](rules/00-index.md), then read the stages that fit the session. Copy the [critique record template](examples/design-critique-record-template.md) and replace its prompts with verified project context. Keep assumptions, evidence limits, decision authority, and unanswered questions visible.

Discover and browse the module through the CLI or GUI:

```sh
augx search "facilitated critique"
augx show workflows/design-critique
augx show workflows/design-critique rules/03-facilitate-the-session.md
augx gui
```

## Related design workflows

Use the workflow that owns the question. These modules complement facilitated critique:

- [UI Design Review](../ui-design-review/README.md) examines changed interface behavior and evidence against user goals and product authority.
- [Visual Design](../visual-design/README.md) addresses visual principles and visual design review.
- [Accessibility Design](../accessibility-design/README.md) addresses accessible design decisions and evidence.
- [Component Design](../component-design/README.md) addresses reusable component contracts and implementation handoff.
- [Design System](../design-system/README.md) addresses shared foundations and governance.
- [Interaction Design](../interaction-design/README.md) describes observable interaction behavior.
- [Responsive Design](../responsive-design/README.md) addresses content-driven responsive behavior and layouts.
- [Information Architecture](../information-architecture/README.md) addresses organization, labels, navigation, and findability questions.

Use more than one workflow when the critique spans those concerns. Keep each finding tied to its applicable project requirements, sources, and evidence.

## Limits and authority

This module is static written guidance. It does not run a session, inspect an artifact, conduct user research, decide product policy, enforce a design standard, or prove usability, accessibility, or visual quality. Linking it does not install facilitation software or automated checks. A completed template alone does not establish that a critique occurred or that its feedback is correct.

The consuming project remains authoritative for user needs, requirements, terminology, design sources, approval roles, severity or priority conventions, and evidence. Mark missing context and unverified claims clearly. Route decisions to the locally authorized owner.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~38,336 characters. The canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json).
