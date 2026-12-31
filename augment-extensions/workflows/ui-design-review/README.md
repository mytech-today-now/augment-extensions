# UI Design Review Workflow

A project-agnostic process for reviewing changed screens, components, routes, and user journeys against user goals, established product patterns, applicable accessibility expectations, and observed behavior.

## Overview

Use this workflow to prepare a bounded review, establish the consuming product's authority, inspect relevant visual and interaction behavior, record evidence-based findings, and verify corrections. Review only the areas that apply to the change and its supported environments.

## Audience

This module is for software authors, AI reviewers, designers, and human reviewers who need a shared record of what changed, what was checked, and what remains uncertain.

## Boundaries

This is static guidance. It does not inspect a product, run an accessibility analyzer, conduct usability research, certify conformance, approve a release, or prove that a fix works. The consuming project remains authoritative for its requirements, design sources, accessibility target, supported platforms, review policy, terminology, and approval roles. AI-generated observations are recommendations until verified against the actual artifact and applicable policy.

Do not invent product requirements, design tokens, thresholds, platform behavior, severity scales, or legal obligations. When no target or requirement is available, identify the gap and label advice as a recommendation where it matters.

## Installation

From a project that uses Augment Extensions, link the module:

    augx link workflows/ui-design-review

Linking provides written guidance only. It does not change product policy or install a UI tool.

## Usage

1. Read the [rule index](rules/00-index.md).
2. Record the reviewed artifact, revision, user goal, intended behavior, supported environments, and available evidence.
3. Find the design-system sources, platform conventions, accessibility target, and review policy that apply.
4. Follow the numbered rules that fit the changed interface and journey. Mark out-of-scope and uninspected areas.
5. Record findings with the [synthetic review record](examples/synthetic-ui-review.md) as an illustration, then use the consuming project's actual format and authority.
6. Recheck findings after fixes against the exact revised artifact. Report the evidence and limits of inspection.

When Augx is available, search, inspect, and browse the module with:

    augx search "ui design review"
    augx show workflows/ui-design-review README.md
    augx gui

The GUI uses the same manifest-driven asset browsing and module controls used by other workflows. Without Augx, read the files directly.

## Contents

### Review sequence

| Step | Rule | Purpose |
|---|---|---|
| 1 | [Scope and evidence](rules/01-scope-and-evidence.md) | Identify the change, user goal, revision, environment, and evidence. |
| 2 | [Product authority and hierarchy](rules/02-authority-and-hierarchy.md) | Establish local sources and compare the interface with established patterns. |
| 3 | [Accessibility and interaction](rules/03-accessibility-and-interaction.md) | Review applicable semantics, input, focus, text, contrast, motion, and feedback. |
| 4 | [States and variations](rules/04-states-and-variations.md) | Cover relevant outcomes, responsive layouts, and product variations. |
| 5 | [Findings and evidence](rules/05-findings-and-evidence.md) | Separate defects from recommendations, risks, and unanswered questions. |
| 6 | [Human validation and follow-up](rules/06-human-validation-and-follow-up.md) | Confirm consequential decisions and keep the record current. |

## Complementary guidance

- [Code Review](../code-review/README.md) covers broader change review and code behavior.
- [Visual Design](../../visual-design/skills/design-review.md) offers additional visual, platform, and accessibility detail.
- workflows/design-system is for the governance and lifecycle of shared foundations.
- [Interaction Design](../interaction-design/README.md) is for specifying observable interaction behavior.

## Character Count

Character Count: 24,647

Use those modules where they apply. This workflow focuses on reviewing a concrete UI change and does not replace their responsibilities.

## Standards reference

For web content where the consuming project adopts WCAG 2.2, use the [official W3C Recommendation](https://www.w3.org/TR/WCAG22/) as a standards source. The project must still define applicability, conformance level, and policy. The reference alone does not establish conformance and does not set a target for other platforms.

## Example

The [synthetic UI review](examples/synthetic-ui-review.md) is explicitly fictional. Its artifacts and findings are invented for illustration and do not describe a real product or review.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 24,602 characters. This canonical measured count is maintained in augment.characterCount in [module.json](module.json).
