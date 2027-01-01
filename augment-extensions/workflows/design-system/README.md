# Design System Workflow

## Overview

Project-agnostic guidance for establishing and evolving a shared design system across its tokens, components, interface patterns, and contribution process.

## Purpose and Audience

Use this workflow when a team needs shared, reusable decisions for an interface or when an existing design system needs a change. It is for designers, developers, reviewers, maintainers, and AI coding agents working in a consuming project.

The consuming project remains authoritative for its design-system source of truth, technology, token format, component APIs, supported platforms, accessibility requirements, owners, approvals, compatibility policy, and release process. This module supplies a decision process, not a preselected design system.

## Scope and Boundaries

This module is static guidance. It does not create tokens or components, inspect a consuming repository, select a design tool, enforce rules, or certify accessibility. Treat every example as illustrative. Replace its names and unresolved project choices with decisions from the adopting project's owners and records.

Use it to:

- Locate the authoritative records, applicable rules, and people who can approve shared design decisions.
- Define token meaning and allowed change while keeping the token structure and storage format project owned.
- Document component and pattern responsibilities, public contracts, states, composition, and limits.
- Include accessibility and content review in design decisions and record evidence accurately.
- Govern proposals, exceptions, compatibility, adoption, deprecation, and migration.
- Direct agents to reuse documented foundations and retain human approval where the project requires it.

## Start Here

1. Read the [workflow index](rules/00-index.md) and identify the change being proposed.
2. Find the consuming project's design-system source of truth, local rules, and approval route. If repository evidence does not identify them, record the gap and ask the appropriate owner.
3. Read the rules that apply to tokens, components, patterns, accessibility, or governance.
4. Adapt an [illustrative proposal](examples/design-system-change-proposal.md) or [migration record](examples/token-deprecation-migration.md) only after replacing project-specific choices with approved local information.
5. Record the decision, validation evidence, remaining limits, and migration work in the project's approved system of record.

## Installation

From a project that uses Augment Extensions, link the static guidance:

```sh
augx link workflows/design-system
```

Remove it later with:

```sh
augx unlink workflows/design-system
```

Linking adds guidance to the project's Augx configuration. It does not install a design tool, UI library, tokens, or runtime behavior.

## Usage

Start with [the index](rules/00-index.md). Choose only the lifecycle rules that apply, and keep each decision with the consuming project's existing source of truth. When Augx is available, the module can be found and browsed through its generic commands:

```sh
augx search "design system"
augx show workflows/design-system
augx show workflows/design-system rules/01-authority-and-tokens.md
augx gui
```

## Contents

### Rules

- [00. Workflow index](rules/00-index.md): entry points, authorities, and decision records.
- [01. Authority and tokens](rules/01-authority-and-tokens.md): sources of truth, token meaning, organization, themes, ownership, and token changes.
- [02. Components and patterns](rules/02-components-and-patterns.md): reusable responsibilities, public contracts, states, composition, content, and pattern selection.
- [03. Accessibility and content](rules/03-accessibility-and-content.md): project requirements and review evidence for inclusive, usable interfaces.
- [04. Governance and change](rules/04-governance-and-change.md): contribution review, approvals, ownership, exceptions, compatibility, versioning, deprecation, and migration.
- [05. Agent guidance](rules/05-agent-guidance.md): repository-first behavior for AI agents and human review boundaries.

### Examples

- [Examples guide](examples/README.md): how to interpret and adapt the fictional records.
- [Design-system change proposal](examples/design-system-change-proposal.md): an illustrative token, component, and pattern proposal with project choices left explicit.
- [Token deprecation and migration](examples/token-deprecation-migration.md): an illustrative change record with compatibility and approval gates.

## Adoption Choices

An adopting project should record, in its own source of truth, the answers that apply:

- Where canonical design decisions and usage documentation live, and who owns each area.
- How tokens are named, typed, organized, themed, validated, and deprecated.
- How component and pattern contracts, states, content, and limitations are documented.
- Which accessibility, localization, platform, and review requirements apply.
- Who can approve routine changes, exceptions, breaking changes, releases, and migrations.
- How agents find these rules, resolve conflicts, and request human decisions.

Do not infer an answer from an example or from the presence of this module. Follow the consuming project's current policy and approval process.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~34,378 characters. The canonical count across all module files is maintained in `augment.characterCount` in [module.json](module.json).
