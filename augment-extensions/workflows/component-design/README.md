# Component Design Workflow

Project-agnostic guidance for defining reusable component boundaries, public contracts, variants, applicable states, accessibility behavior, and implementation handoff.

## Overview

Use this workflow when a designer, product owner, engineer, or agent needs to propose, revise, review, or hand off a reusable component. It helps make the observable contract clear before implementation choices are made.

The component and its intended consumers come from the consuming project. This workflow does not prescribe a framework, component library, design language, naming policy, or universal component taxonomy.

## Scope and limits

This module is static guidance. It does not generate, render, test, enforce, or ship components. Linking it does not change a consuming project. The consuming project remains responsible for its framework, design system, platform conventions, product requirements, accessibility policy, compatibility rules, and implementation decisions. Do not claim accessibility conformance or implementation quality from this guidance alone.

Use the workflow to create a component specification another engineer can implement without inventing required behavior. Keep assumptions and unresolved product decisions visible. The [template](examples/component-specification-template.md) and [worked example](examples/topic-filter-specification.md) are illustrative and establish no policy for another project.

## Workflow

1. Identify the user or system need, intended consumers, applicable project sources, and evidence that a component or shared contract is useful.
2. Define the component's purpose, responsibilities, non-goals, composition, and boundary. Compare existing components and patterns before proposing another abstraction.
3. Specify only the public inputs, outputs, events, slots, and methods consumers need. Define types, required values, defaults, constraints, ownership, side effects, validation, and failure behavior.
4. Define stable public variants and select states from the component's real responsibilities. State their observable behavior, ownership, transitions, conflicts, and recovery.
5. Specify semantic and accessible interaction behavior against the consuming project's current standards and platform conventions.
6. Complete the handoff template with examples, edge cases, limits, compatibility notes, acceptance checks, and unresolved decisions.
7. Review the contract with its consumers and authorized owners before implementation or adoption.

## Contents

### Rules

- [Workflow index](rules/00-index.md) selects an entry point and summarizes the expected specification.
- [Purpose and boundaries](rules/01-purpose-and-boundaries.md) grounds the component in a user or system need, existing evidence, cohesion, and composition.
- [Public API and variants](rules/02-api-and-variants.md) defines consumer-facing contracts, ownership, compatibility, and clear configuration choices.
- [States and transitions](rules/03-states-and-transitions.md) models applicable states, events, precedence, asynchronous behavior, and recovery.
- [Accessibility and interaction](rules/04-accessibility-and-interaction.md) describes semantic controls, names, keyboard use, focus, feedback, and applicable input needs.
- [Documentation and handoff](rules/05-documentation-and-handoff.md) prepares a complete, reviewable implementation contract.

### Examples and template

- [Examples guide](examples/README.md) explains the examples and their limits.
- [Component specification template](examples/component-specification-template.md) is a framework-neutral worksheet.
- [Topic Filter specification](examples/topic-filter-specification.md) is a fictional, internally consistent worked example.

## Related guidance

- [Design System Workflow](../design-system/README.md) covers shared tokens, component governance, and system-level change.
- [Interaction Design Workflow](../interaction-design/README.md) covers end-to-end user actions, transitions, feedback, and recovery.
- [Responsive Design Workflow](../responsive-design/README.md) covers layout behavior across available space and input modes.
- [Visual Design Workflow](../visual-design/README.md) covers visual principles and design review.
- [Information Architecture Workflow](../information-architecture/README.md) covers content structure, concepts, labels, and findability.

Use only the related workflows that apply. This module remains focused on component boundaries, public contracts, applicable states, and implementation handoff.

## Installation

From a project containing this module, link the static guidance:

```sh
augx link workflows/component-design
```

Linking adds guidance files only. It does not create or install a component.

## Usage

Search, read, or browse the module through the existing Augx commands:

```sh
augx search "component specification"
augx show workflows/component-design README.md
augx gui
```

Without Augx, start with the [workflow index](rules/00-index.md) and read the files directly.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~43,613 characters. The canonical recursive count, including `module.json`, is maintained in `augment.characterCount` in [module.json](module.json).
