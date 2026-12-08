# Proposal

## Why

Angular applications need framework-specific guidance for templates, dependency injection, state ownership, forms, HTTP, security, rendering, and accessibility. Those concerns belong beside the existing TypeScript standards, while general language guidance should remain in `coding-standards/typescript`.

## What Changes

- Add `coding-standards/angular` as a project-agnostic module with synchronized metadata, actionable rules, offline examples, and compatibility notes.
- Cover supported Angular baselines, standalone APIs, components and templates, dependency injection, signals and RxJS, forms and routing, HTTP validation, security, accessibility, testing, performance, SSR, and hydration.
- Keep terminal-manager discovery manifest-driven. Add Angular to its maintained canonical inventory and package-consumer checks without adding a hard-coded GUI registry.
- Regenerate the CLI catalog and update the curated module catalog and coding-standards index.
- Validate declared module file inventories so missing assets are reported as module errors.

## Capabilities

### New Capabilities

- `coding-standards/angular`: Optional Angular framework guidance for TypeScript applications.

### Modified Capabilities

- `terminal-manager`: Canonical coding-standards inventories and packaged search, browse, and link checks include Angular.

## Impact

Adds module assets under `augment-extensions/coding-standards/angular/`, a focused integration test, a small declared-file validation improvement, catalog and specification updates, and package verifier coverage. No GUI registry, Angular runtime dependency, or workspace version bump is expected.
