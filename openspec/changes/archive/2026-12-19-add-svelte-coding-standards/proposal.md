# Proposal

## Why

Svelte projects need framework-specific guidance for compiler-aware components, component contracts, reactivity, accessibility, security, and rendering. The existing JavaScript and TypeScript modules cover their respective languages, while React and Vue standards describe different component models. A project-agnostic Svelte module can fill this gap without requiring an application framework or package.

## What Changes

- Add the canonical coding-standards/svelte module with synchronized manifests, official sources, focused rules, and static Svelte 5 examples.
- Use existing manifest-driven CLI and GUI discovery, search, browse, link, unlink, and validation paths.
- Declare the root sources.md file as an additional static GUI asset so users can read the official source index alongside README, rules, and examples while preserving existing default asset lists.
- Extend the installed-package verifier and maintained inventories with Svelte-specific checks.
- Add source and packaged GUI regression coverage for Svelte search, browsing, and link preservation.

## Capabilities

### New Capabilities

- coding-standards/svelte: Project-agnostic Svelte component guidance, compatibility boundaries, and browsable static assets.

### Modified Capabilities

- terminal-manager: Include the Svelte module and its source index in GUI discovery, search, static browsing, and link lifecycle expectations.

## Impact

The change adds files under augment-extensions/coding-standards/svelte/, updates a shared module URL validator and GUI asset allowlist, adds a focused integration test, extends the installed-package verifier and catalogs, and records the feature in OpenSpec, Beads, and .augment/coordination.json. Module manifests already drive discovery and GUI rendering, so no Svelte-specific menu, runtime behavior, dependency, workspace version change, or release operation is expected.
