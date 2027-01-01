# Brand Consistency Workflow

## Overview

Project-agnostic guidance for finding and applying an adopting project's documented brand rules across interfaces and content, then reviewing and recording human-created and AI-assisted work.

## Purpose and Audience

Use this workflow when creating, adapting, or reviewing product interfaces, editorial material, campaigns, support content, or other brand-facing artifacts. It is for designers, developers, writers, marketers, reviewers, and AI agents working under a consuming project's rules.

The adopting project remains the authority for its current brand guidance, owners, policies, design system, accessibility requirements, localization rules, platform conventions, and approval process. Locate those sources before making material choices. Do not infer a brand identity from this module or its examples.

## Scope and Boundaries

This workflow covers source discovery, audience and channel context, voice and tone, visual identity, AI briefs and review, evidence-based human review, decision records, and maintenance triggers. Apply only the checks relevant to the artifact and its context.

This module is static written guidance. It does not inspect a consuming project, enforce brand policy at runtime, validate an artifact automatically, guarantee compliant output, or replace human review and approval required by the project. A checklist or AI response is not proof of compliance.

Brand consistency must coexist with accessibility, inclusive content, localization, legal requirements, usability, and platform constraints. Follow the project's documented way to resolve conflicts. If a material decision remains unclear, record the gap and ask the responsible owner. Do not sacrifice an applicable requirement to preserve visual similarity.

## Workflow

1. Identify the artifact, audience, purpose, channel, supported platforms, and applicable review or publication gates.
2. Find the current project brand sources, design system, related policies, decision owners, and approval routes. Record what is authoritative and what is only an example or draft.
3. Apply documented voice and tone to the content context, and use documented visual assets and design-system patterns where they apply.
4. Treat human or AI-created work as a candidate. Review the exact artifact against its brief and the sources that apply to it.
5. Record relevant sources, observed evidence, decisions, exceptions, unknowns, owner input, and approval status. Report only the areas actually reviewed.
6. Revisit affected guidance and records when project sources, owners, policies, or approval routes change.

## Installation

Link this static module in a consuming project:

```sh
augx link workflows/brand-consistency
```

Linking provides files only. It does not inspect the project, install a brand tool, or change project policy.

## Usage

Start with the [rule index](rules/00-index.md). Before applying an example, replace its placeholders with verified project sources and follow the project's actual approval process. When a decision cannot be derived from evidence, keep it unresolved and ask its owner.

With Augx, find and inspect the module through generic commands:

```sh
augx search "workflows/brand-consistency"
augx show workflows/brand-consistency README.md
augx gui
```

## Contents

### Rules

- [00. Workflow index](rules/00-index.md): lifecycle, scope, and complementary guidance.
- [01. Authority and context](rules/01-authority-and-context.md): source discovery, owners, conflicts, and unknowns.
- [02. Voice, tone, and content](rules/02-voice-tone-and-content.md): applying documented language rules to audiences and channels.
- [03. Visual identity](rules/03-visual-identity.md): using approved identity within design, accessibility, localization, and platform constraints.
- [04. AI-assisted work](rules/04-ai-assisted-work.md): brief, generation boundaries, and review of AI-produced candidates.
- [05. Review and records](rules/05-review-and-records.md): shared review criteria, evidence, exceptions, and approval status.
- [06. Maintenance](rules/06-maintenance.md): keeping project references, owners, and records current.

### Examples

- [Examples guide](examples/README.md): how to adapt fictional materials without adopting them as policy.
- [Content brief template](examples/content-brief-template.md): placeholders for source-backed human or AI work.
- [Brand review record](examples/brand-review-record-example.md): a fictional unresolved decision with evidence and owner fields.
- [AI generation and review checklist](examples/ai-generation-review-checklist.md): a reusable check for the brief, candidate, and approval path.

## Complementary Guidance

Use other modules when their disciplines apply. They are optional and do not replace the consuming project's own requirements:

- `domain-rules/seo-sales-marketing` covers marketing-specific brand and channel practices.
- `workflows/design-system` covers shared tokens, components, patterns, and governance.
- `visual-design` covers broader visual principles and design review.
- `workflows/accessibility-design` covers accessibility from discovery through handoff and review.
- `workflows/responsive-design` covers layout and content behavior across supported viewports.
- `workflows/interaction-design` covers states, transitions, input, feedback, and recovery.
- `workflows/information-architecture` covers content organization, labels, and findability.
- `workflows/ui-design-review` covers evidence-based review of changed interfaces.
- `workflows/ai-content-pipeline` covers a staged content process and approval handoff.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~33,195 characters, including `module.json`. The canonical count is maintained in `augment.characterCount` in [module.json](module.json).
