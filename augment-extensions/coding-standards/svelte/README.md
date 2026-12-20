# Svelte Coding Standards

Project-agnostic guidance for building, reviewing, testing, and maintaining Svelte components and applications. The module focuses on component contracts, Svelte reactivity, accessible interactions, security, rendering, and project-aware maintenance.

## Overview

Use these rules with the versions and architecture selected by the consuming project. This module complements JavaScript and TypeScript standards with guidance about Svelte component files, compiler behavior, templates, runes, and component boundaries. It does not install, configure, or execute a Svelte project.

## Scope and compatibility

Svelte is a component framework. SvelteKit is a separate application framework and is optional. Do not assume a Svelte project uses SvelteKit, TypeScript, server rendering, a specific bundler, router, state library, styling system, or test framework.

No consumer version is imposed. Read the project's manifest, lockfile, compiler configuration, browser support policy, and scripts before using an API or changing configuration. The static examples use Svelte 5 syntax, including typed props, snippets, and runes. They are not Svelte 4 examples. The rules describe legacy-mode and store interoperability for teams maintaining existing code without presenting those APIs as the Svelte 5 component model.

Official Svelte, OWASP, and W3C documentation was checked on 2026-12-19. The sources list identifies which version-sensitive behavior each page supports. Examples are complete static source files for inspection and adaptation. This repository does not install Svelte or claim that these files compile here.

## Installation

    augx search Svelte
    augx show coding-standards/svelte README.md
    augx link coding-standards/svelte
    augx gui

The canonical module ID is coding-standards/svelte. Search also matches the Svelte-specific aliases in the manifest.

## Contents

### Rules

| Rule | Use it for |
|---|---|
| [Project baselines and component boundaries](rules/01-project-baselines-and-component-boundaries.md) | Version, compiler, project structure, and Svelte core boundaries |
| [Component contracts and composition](rules/02-component-contracts-and-composition.md) | Props, callbacks, events, snippets, bindings, context, and public APIs |
| [Reactivity, runes, and stores](rules/03-reactivity-runes-and-stores.md) | Svelte 5 state, derivation, effects, legacy mode, and store interoperability |
| [State, lifecycle, and asynchronous flows](rules/04-state-lifecycle-and-async-flows.md) | State ownership, cleanup, cancellation, forms, and visible result states |
| [Accessibility and interaction](rules/05-accessibility-and-interaction.md) | Semantics, names, keyboard operation, focus, motion, and compiler warnings |
| [Security boundaries](rules/06-security-boundaries.md) | HTML, URLs, user input, server trust boundaries, and secrets |
| [Rendering, SSR, and performance](rules/07-rendering-ssr-and-performance.md) | Browser-only APIs, hydration, per-request state, and measurement |
| [Testing and maintenance](rules/08-testing-and-maintenance.md) | Consumer-selected checks, component tests, debugging, and upgrades |

### Examples

See [Examples README](examples/README.md) for the Svelte 5 example baseline, component contracts, an accessible local search workflow, prerequisites, and consumer-project validation commands. Augx displays the examples as static text and never executes them.

## Usage

1. Read the consuming project's manifest, lockfile, Svelte compiler configuration, TypeScript configuration if present, and build and test scripts.
2. Keep Svelte core guidance separate from optional SvelteKit and other ecosystem integrations.
3. Use the syntax supported by the project's declared Svelte version. Keep maintained legacy components in their established model until a deliberate migration is tested.
4. Verify user-visible behavior, accessibility, server rendering if used, and the project's supported browser targets with configured tools.

## Version

Module version: 1.0.0. See [CHANGELOG](CHANGELOG.md) for the initial module release.

## Character count

Character count: 45027 characters.
