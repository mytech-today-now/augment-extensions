# Design

## Context

The existing module loader discovers valid manifests from the module tree. The generic GUI searches metadata, displays README, rules, and examples as static text, and uses shared link and unlink services. The package verifier checks an explicit source and installed module inventory. The terminal-manager specification also maintains a canonical list of coding-standards modules, which must stay aligned with discovered package content.

The current API design module already contains GraphQL guidance for schema basics, queries, mutations, subscriptions, naming, errors, N+1 queries, pagination, and broad best practices. This module will avoid copying those general recommendations wholesale. It will explain GraphQL specification semantics and implementation details such as nullable input omission, non-null error propagation, request-scoped batching, field authorization, cost controls, schema compatibility checks, transport boundaries, and behavioral tests.

## Decisions

### Use existing manifest and GUI behavior

The canonical ID is coding-standards/graphql. A valid manifest, complete declared file list, and searchable tags provide discovery. Existing GUI browse and link flows are sufficient. No shared production code should change unless a focused behavior test exposes a missing capability.

### Keep the module project-agnostic

The rules distinguish GraphQL core requirements from recommendations and from the separate GraphQL over HTTP specification. Optional patterns such as Relay connections, persisted operations, subscriptions, introspection policy, schema composition, and framework directives are described with their tradeoffs rather than as universal requirements.

### Keep examples static

GraphQL SDL and operation documents are language-neutral. One TypeScript example illustrates a request context and authorization seam using local interfaces, with no server library. The GUI only reads declared files. No example starts a server, contacts a service, or accesses credentials.

### Avoid automatic context loading and dependencies

Do not change context-refresh mappings or enable autoLoad. Do not add GraphQL packages to validate static examples. The repository currently has no GraphQL parser installed, so record that SDL and operation syntax were reviewed against primary sources but not executed through a parser. The local TypeScript compiler can validate the TypeScript example.

### Verify the self-inclusive inventory and package

The canonical module character counter includes every visible file in the module, including both manifests and the README's count statement. Recalculate until module.json, metadata.json, and README agree. Use the existing CLI catalog generator for cli/MODULES.md and maintain the curated root catalogs through their established format.

## Risks and limits

- Specification editions can change -> use dated versioned links and mark transport-specific drafts separately from core GraphQL.
- A count can drift after any module edit -> assert file inventory and exact recursive count in the focused integration test and package verifier.
- Static source tests do not prove installed assets -> inspect the actual packed consumer and run the GUI prompt harness there.
- Prompt-injected GUI automation is not a manual interactive TTY session -> report only the automated installed consumer behavior that is actually verified.
