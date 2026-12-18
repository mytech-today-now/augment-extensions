# Proposal

## Why

The repository has broad GraphQL API design advice, but no independent coding-standards module for GraphQL schema semantics, resolver execution, request-scoped security, resource controls, and implementation testing. A focused module will make those practices discoverable without prescribing a server framework, client, transport, or runtime dependency.

## What Changes

- Add a complete project-agnostic GraphQL coding-standards module with synchronized metadata, dated primary references, substantive rules, and static examples.
- Extend the existing terminal-manager coding-standards inventory and installed-package coverage for the new canonical module.
- Update curated and generated catalogs and the coding-standards index.
- Add source and installed-package tests for discovery, search, CLI inspection and validation, static browsing, link lifecycle, cancellation, and project-state preservation.
- Keep the existing GraphQL API design guidance and generic GUI implementation unchanged.
- Do not add automatic context loading, GraphQL runtime dependencies, framework commitments, package-version changes, or a GraphQL-specific GUI path.

## Capabilities

### New Capabilities

- coding-standards/graphql: GraphQL schema, operation, resolver, security, compatibility, transport, testing, and observability guidance.

### Modified Capabilities

- terminal-manager: Add GraphQL to the maintained coding-standards inventory and verify the existing generic browse and link flow.

## Impact

The change adds the module under augment-extensions/coding-standards/graphql, updates the terminal-manager and coding-standards specifications, source integration tests, the installed GUI package verifier, module catalogs, README inventories, LF attributes, and coordination records. The npm package already includes augment-extensions. No shared CLI implementation or new dependency is expected.

The existing domain-rules/api-design module remains unchanged. Its broad GraphQL API design guidance is complemented by implementation-level type-system, resolver, execution, and server operational detail.
