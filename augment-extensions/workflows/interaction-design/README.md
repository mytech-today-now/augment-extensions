# Interaction Design Workflow

Project-agnostic guidance for specifying observable interaction behavior, including states, transitions, feedback, accessibility, asynchronous work, and recovery.

## Overview

Use this workflow when an agent needs to describe or implement a user-facing action across web, desktop, or mobile interfaces. It turns interaction intent into a compact contract that product owners, designers, engineers, and testers can review together.

The workflow complements the consuming project's design system, component library, coding standards, platform guidance, and documented accessibility requirements. It does not replace them or define product policy.

## Scope and boundaries

This module is static guidance. It does not prescribe a framework, component library, visual treatment, universal timeout, animation duration, or single platform control. Product-specific values, permissions, retention rules, confirmation policy, and recovery guarantees must come from the consuming project or an authorized decision maker.

The examples are fictional. They demonstrate how to record behavior and recovery; they do not describe an existing product or establish a policy for another project. The guidance does not claim conformance to an accessibility standard.

## Workflow

1. Identify the user's goal, entry point, relevant context, and the result the user can observe.
2. Name the events and guards that can change that result. A state is an observable condition; a transition is a response to an event when its guards pass.
3. Select only the states and interaction patterns that matter for the action. Record which controls remain available and how repetition or interruption behaves.
4. Specify visible and announced feedback, keyboard and focus behavior, applicable pointer or touch behavior, and reduced-motion treatment.
5. Walk success, validation, delay, failure, cancellation, and recovery paths. Preserve user input and prevent stale or duplicate side effects.
6. Turn each meaningful transition into an acceptance check using the consuming project's actual requirements and test tools.

## Contents

### Rules

- [00. Workflow index](rules/00-index.md) maps the rules and the expected interaction record.
- [01. Model and transitions](rules/01-model-and-transitions.md) defines goals, events, guards, states, outcomes, side effects, and a compact transition table.
- [02. States and patterns](rules/02-states-and-patterns.md) covers relevant state choices, operability, common controls, and proportional confirmation or undo.
- [03. Feedback and motion](rules/03-feedback-and-motion.md) makes feedback useful, interruptible, and understandable without animation or color alone.
- [04. Accessible input and focus](rules/04-accessible-input-and-focus.md) covers semantic controls, keyboard use, focus, announcements, platform conventions, and reduced motion.
- [05. Async failure and recovery](rules/05-async-failure-and-recovery.md) covers delays, stale results, repeated activation, concurrent changes, and preserving user input.
- [06. Review and product decisions](rules/06-review-and-product-decisions.md) turns decisions into checks and separates project evidence from unresolved policy.

### Examples and template

- [Examples guide](examples/README.md) describes the examples and their limits.
- [Fictional profile save flow](examples/profile-save-flow.md) shows validation, a successful save, and a recoverable request failure.
- [Fictional reversible archive flow](examples/reversible-archive-flow.md) shows dismissal, keyboard focus, archive, and undo behavior.
- [Interaction specification template](examples/interaction-specification-template.md) is a reusable worksheet. Fill product-specific values from the consuming project.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/interaction-design
```

The module adds guidance files only. It does not install a component, change application behavior, or connect to a service.

## Usage

Start with the [workflow index](rules/00-index.md), then read the rules relevant to the interaction. Copy the [template](examples/interaction-specification-template.md) and replace every project input with verified product requirements. Keep unanswered decisions visible and route them to the responsible owner.

Discover and browse the module through the existing CLI or GUI:

```sh
augx search "interaction states"
augx show workflows/interaction-design
augx show workflows/interaction-design rules/01-model-and-transitions.md
augx gui
```

## Accessibility and platform guidance

Follow the consuming project's documented accessibility standards and native platform conventions. Verify claims against the current authoritative source named by that project. This module describes implementation questions to answer; it does not certify a product or assert a conformance level.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~39,638 characters. The canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json).
