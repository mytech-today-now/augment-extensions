# Proposal

## Why

Projects need a shared, reviewable place for design-system decisions so tokens, components, and interface patterns remain understandable as teams and products evolve. A project-agnostic workflow gives contributors and agents a consistent lifecycle while leaving each adopting project in control of its tools, technology, standards, and approvals.

## What Changes

- Add a static `workflows/design-system` module with actionable rules and illustrative records for foundations, tokens, components, patterns, accessibility, contribution review, and lifecycle changes.
- Direct consuming projects to identify their own source of truth, owners, approval routes, accessibility requirements, and compatibility policy.
- Use the existing module manifest and generic Augx discovery, search, browsing, and link workflows.
- Add focused source and installed-package coverage, update maintained catalogs and specifications, and keep coordination and Beads records aligned.
- Add no design-system runtime, framework or design-tool integration, component package, provider connection, or module-specific GUI branch.

## Capabilities

### New Capabilities

- `workflows/design-system`: Guidance for establishing and evolving shared design tokens, reusable components, interface patterns, accessibility practices, governance, and project-specific agent behavior.

### Modified Capabilities

None. The existing terminal-manager requirements already cover valid manifest discovery, search, static browsing, reversible linking, and packaged modules.

## Impact

The change adds static files under `augment-extensions/workflows/design-system/`, focused integration coverage, installed-package assertions, catalog entries, and OpenSpec and coordination records. It uses existing module manifests and generic GUI behavior. It adds no production GUI behavior or dependencies.
