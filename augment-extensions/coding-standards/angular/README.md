# Angular Coding Standards

Project-agnostic guidance for building, testing, securing, and maintaining Angular applications. This module complements [`coding-standards/typescript`](../typescript/README.md) with framework-specific practices. It does not replace general TypeScript guidance or prescribe a project architecture.

## Overview

Use this module when implementing or reviewing Angular application code. Its framework-specific rules focus on the boundary between Angular, templates, the browser, and external data. For TypeScript types, runtime semantics, and general error handling, also consult the separate TypeScript module.

## Scope and compatibility

The guidance is checked against the official Angular release, compatibility, and API documentation on 2026-12-08. Angular 22 is currently active and Angular 21 is in long-term support. The examples use APIs available in Angular 21 and remain suitable for Angular 22. Check the [official version compatibility table](https://angular.dev/reference/versions) against the consuming project's pinned Angular, TypeScript, Node.js, and RxJS versions before adopting APIs or changing toolchain versions.

Signal-based inputs became production ready in Angular 19. The examples use stable signal, `input`, `HttpClient`, reactive forms, and built-in template control flow APIs. Signal Forms are stable starting in Angular 22 and are described only as a version-specific option. Existing decorator-based inputs and NgModule applications remain supported; migrate only when the project has a reason and a compatible version.

This is framework guidance, not an Angular package or a runnable application. Browsing and linking it installs no packages and executes no examples.

## Installation

```sh
augx search Angular
augx show coding-standards/angular
augx show coding-standards/angular README.md
augx link coding-standards/angular
augx gui
```

Search also matches `angular-standards`, `components`, `signals`, `RxJS`, `standalone`, `templates`, `dependency injection`, and related manifest tags. The canonical ID is `coding-standards/angular`.

## Usage

Link the canonical module ID in the project that should use the guidance. In `augx gui`, search for Angular, inspect its metadata, then browse the README, rules, and examples as static text.

## Contents

### Rules

| Rule | Use it for |
|---|---|
| [Project structure and compatibility](rules/01-project-structure-and-compatibility.md) | Feature boundaries, standalone APIs, supported versions, and project-selected configuration |
| [Components and templates](rules/02-components-and-templates.md) | Component responsibilities, inputs and outputs, directives, pipes, template control flow, and rendering |
| [Dependency injection and lifecycle](rules/03-dependency-injection-and-lifecycle.md) | Provider scope, service boundaries, injection context, and cleanup |
| [State, signals, and RxJS](rules/04-state-signals-and-rxjs.md) | State ownership, signal derivation, observable workflows, interoperation, and cancellation |
| [Forms, routing, and accessibility](rules/05-forms-routing-and-accessibility.md) | Form selection, validation feedback, navigation, and accessible interactions |
| [HTTP, validation, and errors](rules/06-http-validation-and-errors.md) | Network services, runtime data checks, request cancellation, and error states |
| [Security and DOM boundaries](rules/07-security-and-dom-boundaries.md) | Template sanitization, untrusted data, DOM access, and security review |
| [Testing, performance, and rendering](rules/08-testing-performance-and-rendering.md) | Behavior tests, profiling, SSR, hydration, and production verification |

## Examples

See [Examples README](examples/README.md) for assumptions and verification guidance.

- [Signal-owned selection state](examples/state/selection-state.service.ts) shows immutable updates and a derived count.
- [Validated catalog API](examples/search/catalog-api.service.ts) treats response JSON as untrusted and validates it before use.
- [Cancellable search component](examples/search/catalog-search.component.ts) and [template](examples/search/catalog-search.component.html) show reactive forms, `switchMap`, `toSignal`, loading and error states, and accessible markup.

These files are examples to inspect and adapt. They do not include a server, app bootstrap, package manifest, or project-specific API contract.

## How to apply the guidance

1. Inspect the project's Angular, TypeScript, Node.js, and RxJS versions and use the compatibility table for that exact Angular release.
2. Read the relevant rule and compare it with existing project conventions and public component contracts.
3. Keep one clear owner for each state value. Choose signals for synchronous state and RxJS for asynchronous streams and event composition.
4. Validate data at runtime boundaries, keep server authorization authoritative, and preserve Angular's template security protections.
5. Verify behavior through the project's supported tests, accessibility checks, build, and rendering setup.

## Official references

See [sources.md](sources.md) for the official Angular pages checked while preparing this module.

## Character count

The verified recursive count is 47,946 characters. It includes every file, including the manifest, metadata, rules, documentation, and examples. The same count is recorded in both module.json and metadata.json.

## Version

1.0.0
