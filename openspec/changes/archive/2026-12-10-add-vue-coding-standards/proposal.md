# Proposal

## Why

Vue projects need framework-specific guidance for single-file components, component contracts, reactivity, lifecycle ownership, accessible interactions, and security boundaries. The repository has general TypeScript and adjacent framework guidance, but no discoverable Vue module that keeps optional ecosystem tools and each consuming project's versions explicit.

## What Changes

- Add `coding-standards/vue` with synchronized manifests, version-aware rules, official source references, and safe static examples.
- Reuse the existing manifest-driven CLI and GUI for metadata search, details, static browsing, and link management. Add no Vue-specific registry or GUI flow.
- Extend automatic module context so `.vue` files contribute a Vue relevance term while retaining their existing JavaScript relevance and leaving `.js` and `.ts` mappings unchanged.
- Add focused module, context, GUI, and installed-package coverage. Update catalogs, coding-standards documentation, applicable OpenSpec specifications, and coordination records.

## Capabilities

### New Capabilities

- `coding-standards/vue`: Project-agnostic Vue guidance, compatibility boundaries, official sources, and safe examples.

### Modified Capabilities

- `terminal-manager`: Include Vue in manifest-driven coding-standards search, static browsing, linking, and installed-package coverage.
- `automatic-module-context`: Select linked Vue guidance for `.vue` work without changing JavaScript or TypeScript file relevance.

## Impact

Adds module assets under `augment-extensions/coding-standards/vue/`, focused CLI and context tests, one narrow `.vue` relevance mapping, package verifier assertions, maintained catalogs, OpenSpec deltas, and Beads coordination. No runtime dependency, workspace version change, or package publication is required.
