# Accessibility Design Workflow

Project-agnostic guidance for making accessibility and inclusion part of product discovery, requirements, interface design, handoff, and review.

## Overview

Use this workflow while goals, content, structure, and interaction patterns are still open to change. It helps teams connect the people and contexts a product should serve to requirements, design decisions, acceptance criteria, and planned evidence.

## Purpose and Audience

This module is for product owners, designers, researchers, developers, testers, reviewers, and AI coding agents working in an adopting project. It helps each role make its decisions visible and pass them on to the next role.

## Scope and Boundaries

This is static guidance. It does not inspect a project, conduct user research, create a product requirement, select a platform or component, run an accessibility evaluation, or certify a result. Examples are fictional. A checklist is a planning aid, not proof of conformance.

The adopting project remains authoritative for its documented accessibility policy, how applicable legal or contractual obligations are handled, standard and version, conformance target, platforms, design system, component library, owners, and review process. If one of those inputs is missing or conflicting, record the decision and ask the responsible project owner. Do not substitute a module default.

WCAG is guidance for web content. The [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) is a W3C Recommendation dated 12 December 2024. Confirm the adopting project's target and check the current W3C publication and project policy before applying a criterion. WCAG success criteria have levels and specific scopes and exceptions. Even content that conforms at the highest level may not address every person's needs. Do not transfer a web criterion to a native platform without an applicable project requirement.

The [WAI stories of web users](https://www.w3.org/WAI/people-use-web/user-stories/) can help teams consider varied tasks and barriers. They are illustrative stories, not research about the adopting project's users. Use them to form questions, not to report findings or treat one person as representative of a group.

## Workflow

1. Establish project authority, affected tasks and contexts, available evidence, and unresolved owner decisions.
2. Include access needs in discovery and translate relevant needs into requirements and observable acceptance criteria.
3. Review structure, content, visual presentation, interaction, media, and platform choices while they can still change.
4. Carry decisions, states, alternatives, acceptance criteria, and verification plans into design specifications and implementation handoff.
5. Review evidence during design and implementation, document limitations, and assign each remaining issue an owner and next step.

Start with the [rule index](rules/00-index.md). Use the [design record template](examples/accessibility-design-record-template.md) to capture project inputs and the [fictional appointment flow](examples/fictional-appointment-flow.md) to see how open decisions and planned checks can be recorded without claiming research or evaluation.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/accessibility-design
```

Linking provides documentation only. It does not change the consuming product or install an accessibility testing tool.

## Usage

Search and browse through the existing Augx CLI or terminal GUI:

```sh
augx search "accessibility design"
augx show workflows/accessibility-design README.md
augx show workflows/accessibility-design rules/01-project-scope-and-people.md
augx gui
```

Replace template placeholders with verified project inputs. Keep assumptions, unanswered decisions, planned checks, observed results, and unresolved issues distinguishable. Never describe an unrun check as a result.

## Contents

| File | Purpose |
|---|---|
| [Rule index](rules/00-index.md) | Sequence the workflow and choose applicable rules. |
| [Project scope and people](rules/01-project-scope-and-people.md) | Establish authority, tasks, contexts, evidence, and responsible owners. |
| [Requirements and acceptance](rules/02-requirements-and-acceptance.md) | Turn access needs into project requirements and observable checks. |
| [Design decisions](rules/03-design-decisions.md) | Review structure, interaction, visual, sensory, content, and platform choices. |
| [Specification and handoff](rules/04-specification-and-handoff.md) | Keep decisions and alternatives available to implementation and testing. |
| [Review evidence and follow-up](rules/05-review-evidence-and-follow-up.md) | Track planned and observed checks, limitations, and issue ownership. |
| [Examples guide](examples/README.md) | Explains how to use the illustrative files. |
| [Design record template](examples/accessibility-design-record-template.md) | Blank worksheet for project-specific inputs and decisions. |
| [Fictional appointment flow](examples/fictional-appointment-flow.md) | Demonstrates traceability without real research or test results. |

## Complementary Guidance

- [Responsive Design Workflow](../responsive-design/README.md) covers layout decisions across available space and variable content. This module supplies the access needs and project requirements that those layout decisions should preserve.
- [Interaction Design Workflow](../interaction-design/README.md) specifies states, transitions, feedback, keyboard behavior, and recovery. This module brings accessibility requirements into the decision process and handoff.
- [Design System Workflow](../design-system/README.md) governs shared tokens, components, patterns, and contribution changes. This module helps teams identify accessibility requirements for those shared choices without defining the adopting project's system.
- [UI Design Review Workflow](../ui-design-review/README.md) structures review findings and evidence. This module adds an earlier discovery-to-handoff path and does not replace a review process.
- [HTML, CSS, and JavaScript Coding Standards](../../coding-standards/html-css-js/README.md) covers implementation conventions for web projects. Follow the adopting project's language and platform guidance during implementation.

## Sources and version notes

The WCAG criterion names used in this module refer to WCAG 2.2. The linked W3C Recommendation is normative. W3C [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) documents explain criteria but are informative. Read the normative text for exact requirements, level, applicability, and exceptions. Check the project's required version even when the newest W3C version differs.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~38,726 characters. The verified recursive count is maintained in `augment.characterCount` in [module.json](module.json).
