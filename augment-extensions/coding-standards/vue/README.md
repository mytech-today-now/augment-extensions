# Vue Coding Standards

Project-agnostic guidance for building, reviewing, testing, and maintaining Vue applications. This module covers Vue components, single-file components, reactivity, UI state, accessibility, security, and rendering without prescribing a project architecture.

## Overview

Use the rules as review guidance that follows the consumer project's declared dependency and platform choices. The module does not install, configure, or execute a Vue application.

## Scope and compatibility

Use this module for Vue application code. It complements general JavaScript and TypeScript guidance. Inspect the consuming project's configured Vue version, SFC compiler, TypeScript settings, runtime, build, and test tools before adopting an API or changing configuration. The module does not require an upgrade.

The examples use Vue 3.3 or later SFC and Composition API features with TypeScript syntax supported by the consumer's selected Vue toolchain. Check the Vue, TypeScript, SFC compiler, and `vue-tsc` versions in the project's lockfile. Examples do not require Nuxt, Pinia, Vue Router, a UI kit, a CSS framework, or a live service. The syntax validation command for an example copied into a configured Vue project is `vue-tsc --noEmit -p tsconfig.json`, followed by that project's build and tests. This repository does not install Vue or a Vue SFC compiler.

Official Vue and W3C references were checked on 2026-12-10. Version-specific APIs are marked in the rules and sources. Optional ecosystem tools are conditional examples, not module dependencies.

## Installation

```sh
augx search Vue
augx show coding-standards/vue
augx show coding-standards/vue README.md
augx link coding-standards/vue
augx gui
```

Search also matches Vue.js, Vue 3, Vue SFC, and the Vue-specific aliases listed in the module metadata. The canonical module ID is `coding-standards/vue`.

## Contents

### Rules

| Rule | Use it for |
|---|---|
| [Project baselines and SFC boundaries](rules/01-baselines-and-sfc-boundaries.md) | Toolchain compatibility, project layout, and template/script/style responsibilities |
| [Component contracts](rules/02-component-contracts.md) | Props, emits, slots, `v-model`, and Composition or Options API boundaries |
| [Reactivity and lifecycle](rules/03-reactivity-and-lifecycle.md) | Derived state, watchers, composables, async cancellation, and cleanup |
| [State, routing, and async flows](rules/04-state-routing-and-async-flows.md) | State ownership, optional stores and routers, forms, and UI states |
| [Accessibility and interaction](rules/05-accessibility-and-interaction.md) | Semantic markup, forms, keyboard behavior, focus, and feedback |
| [Security boundaries](rules/06-security-boundaries.md) | Templates, HTML, URLs, dynamic components, and user-controlled content |
| [Performance, SSR, and hydration](rules/07-performance-ssr-and-hydration.md) | Measurement, rendering costs, server effects, and hydration stability |
| [Testing and maintenance](rules/08-testing-and-maintenance.md) | Behavior tests, Vue tooling, debugging, dependency choices, and upgrades |

### Examples

See [Examples README](examples/README.md) for the component contract, lifecycle-aware search composable, accessible form flow, dependencies, baseline, and validation commands. The examples are static files for inspection. `augx gui` displays them as text and never executes them.

## Usage

1. Read the project's package manifest, lockfile, SFC compiler, TypeScript configuration, and build and test scripts.
2. Keep Vue core behavior separate from optional Nuxt, Pinia, Vue Router, form libraries, UI kits, and test tools.
3. Use version-specific examples only when the project's declared compatibility range supports them.
4. Verify behavior and accessibility with the project's supported test and browser setup.

## Version

Module version: 1.0.0. See [CHANGELOG](CHANGELOG.md) for the initial module release.

## Character count

Character count: 40,919 characters.
