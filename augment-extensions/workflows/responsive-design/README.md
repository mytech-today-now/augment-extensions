# Responsive Design Workflow

## Overview

Project-agnostic guidance for choosing responsive layout behavior from content and interaction needs, then checking it across viewports and variable content.

## Purpose and Audience

Use this workflow when building or reviewing web pages and components that must remain readable and usable as available space, text size, content, or input mode changes. It is intended for developers, designers, reviewers, and AI coding agents working in an existing project.

The consuming project remains authoritative for its supported browsers, design tokens, component library, language and localization needs, accessibility policy, and release checks. This module does not prescribe a device list, a universal breakpoint scale, or a framework.

## Scope and Boundaries

This is static guidance. It does not inspect a project, change CSS, run browser checks, or certify accessibility. A plan, automated assertion, or simulated viewport is evidence only for the states it actually covers. Record unavailable or unrun checks as unverified.

Use the module to:

- Identify layout pressure from real content and actions.
- Prefer fluid and intrinsic layout behavior before adding breakpoint-specific overrides.
- Adapt navigation, forms, dense data, cards, dialogs, and media while preserving content and controls.
- Check keyboard use, text resizing, orientation, reflow, and touch interaction.
- Review unwanted overflow, clipping, overlap, sticky behavior, and variable content.

## Installation

From a project that uses Augment Extensions, link the module:

```sh
augx link workflows/responsive-design
```

Linking provides static guidance. It does not install a CSS framework or alter the consuming project.

## Usage

1. Read [the rule index](rules/00-index.md).
2. Read the rules that fit the change. Start with [layout and breakpoints](rules/01-layout-and-breakpoints.md), then check [components and content](rules/02-components-and-content.md), [accessibility and interaction](rules/03-accessibility-and-interaction.md), and [verification](rules/04-verification-and-failure-modes.md).
3. Adapt the [synthetic directory example](examples/searchable-directory-decision.md) and [verification matrix](examples/verification-matrix.md) to project content and existing tokens.
4. Record the viewports, content cases, interaction checks, results, and remaining gaps that were actually reviewed.

When Augx is available, use its normal CLI and terminal module manager:

```sh
augx search "responsive design"
augx show workflows/responsive-design README.md
augx gui
```

The manifest declares the module's Markdown guidance as GUI assets. The generic module manager can search, browse, link, and unlink it. Without Augx, read the files directly.

## Contents

| File | Purpose |
|---|---|
| [00 index](rules/00-index.md) | Choose and navigate the applicable rules. |
| [01 layout and breakpoints](rules/01-layout-and-breakpoints.md) | Find content pressure and choose fluid behavior or a justified breakpoint. |
| [02 components and content](rules/02-components-and-content.md) | Keep common component patterns and variable content usable. |
| [03 accessibility and interaction](rules/03-accessibility-and-interaction.md) | Preserve structure, keyboard use, reflow, orientation, zoom, and touch access. |
| [04 verification and failure modes](rules/04-verification-and-failure-modes.md) | Run a repeatable review and recognize failures. |
| [Searchable directory decision](examples/searchable-directory-decision.md) | A fictional content-driven layout decision with no reusable breakpoint value. |
| [Verification matrix](examples/verification-matrix.md) | A sample set of content, viewport, and interaction cases. |

## Complementary Guidance

The coding-standards/html-css-js module covers HTML, CSS, and JavaScript conventions and includes responsive syntax examples. This workflow adds a content-first decision and verification process. Treat numeric values in examples as examples, follow the consuming project's current tokens, and use the project's policy when guidance differs.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains ~28,424 characters. This measured count is maintained in augment.characterCount in [module.json](module.json).
