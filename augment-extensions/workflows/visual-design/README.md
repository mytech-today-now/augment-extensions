# Visual Design Workflow

## Overview

Project-agnostic guidance for planning, applying, and reviewing visual design against the goals, constraints, and evidence available for a specific artifact.

## Purpose and Audience

Use this workflow when creating or improving a visual design, or when reviewing an existing design created by a person or an AI system. It supports screen interfaces and other visual media. The consuming project defines its audience, product or communication goals, design system, supported platforms, requirements, decision owners, and acceptance criteria.

Treat requirements as constraints to satisfy. Record preferences as preferences. When context is missing, state an assumption, limitation, or question instead of filling the gap with an invented standard or an aesthetic preference.

## Scope and Boundaries

The workflow covers spacing and layout, typography, color, visual hierarchy, and other considerations that apply to the artifact, such as responsive behavior, accessibility, interaction states, keyboard focus, reduced motion, imagery, and platform conventions. Select checks for the medium and task. A print layout does not need a browser viewport check, and a static image does not expose keyboard behavior.

This module is static guidance. It does not inspect source files, render designs, run browser checks, validate accessibility automatically, or enforce project policy. Linking the module does not perform those actions. Use configured tools and human review when the project requires them, then report only the evidence they produced.

## Workflow

1. Establish the design context, acceptance criteria, applicable requirements, and available evidence. Separate requirements from preferences and record gaps.
2. Identify the project's existing design system, tokens, platform rules, and source of truth. Reuse them when they fit the need.
3. Apply the spacing, typography, color, and hierarchy guidance in [the rules](rules/00-index.md). Select other checks only when they apply to the artifact and platform.
4. For a review, compare the supplied artifact and its observable states with the brief and applicable criteria. Separate observation, interpretation, and recommendation.
5. Report verified findings, assumptions, unresolved questions, and areas not assessed. Use the project's severity terms when available.
6. Recheck recommendations against the brief, existing tokens, and the same artifact states. Record what was actually reviewed and what remains unknown.

## Usage

Read the [rule index](rules/00-index.md), then follow the rules for the work. The [application example](examples/apply-principles.md) and [review report example](examples/design-review-report.md) are synthetic.

When Augx is available, search, show, browse, or link the workflow through the standard module paths:

```sh
augx search "workflows/visual-design"
augx show workflows/visual-design README.md
augx gui
augx link workflows/visual-design
```

Linking provides the module's static files. It does not invoke a renderer, testing tool, accessibility checker, or design service.

## Contents

| File | Purpose |
|---|---|
| [00 index](rules/00-index.md) | Navigate the workflow and choose checks that fit the artifact. |
| [01 context and evidence](rules/01-context-and-evidence.md) | Capture the audience, goals, constraints, criteria, and evidence limits. |
| [02 apply visual principles](rules/02-apply-visual-principles.md) | Apply spacing, typography, color, hierarchy, and relevant platform considerations. |
| [03 review designs](rules/03-review-designs.md) | Compare human-created or AI-generated work with its brief and support each finding with evidence. |
| [04 reporting and limitations](rules/04-reporting-and-limitations.md) | Report findings, assumptions, questions, unassessed areas, and tool boundaries. |
| [Applying principles example](examples/apply-principles.md) | Synthetic design context and decisions using placeholder project tokens. |
| [Design review report example](examples/design-review-report.md) | Synthetic evidence-based report with explicit assumptions and limits. |

## Complementary Guidance

The separate `visual-design` module contains broader design principles, platform guidance, and a design review procedure. It is optional. This workflow includes enough context to use without that module and focuses on a repeatable process rather than a vendor style or a single design system. The `workflows/responsive-design`, `workflows/interaction-design`, and `workflows/design-system` modules provide additional process guidance when those subjects apply.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~26,461 characters, including module.json. The manifest count is measured across every module file with CRLF normalized to LF.
