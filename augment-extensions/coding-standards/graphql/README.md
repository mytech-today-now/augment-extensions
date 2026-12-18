# GraphQL Coding Standards

Project-agnostic guidance for GraphQL schema and operation design, resolver implementation, execution safety, and long-term maintenance.

## Overview

Use this module when creating or changing a GraphQL schema, client operation, resolver, GraphQL transport, or server integration. It explains practical choices in SDL, nullability, inputs, pagination, request context, access control, errors, resource limits, schema evolution, subscriptions, tests, and observability.

This is an implementation-focused companion to [API Design Guidelines](../../domain-rules/api-design/README.md). The API design module remains useful for choosing API styles and shaping broad client-facing contracts. This module focuses on GraphQL-specific type and execution semantics, server boundaries, and operational controls. It adds detail without replacing or changing the existing GraphQL API rule.

## Compatibility assumptions

The guidance uses the GraphQL Specification September 2026 edition and official GraphQL documentation checked on 2026-12-16. The GraphQL over HTTP September 2026 edition is a separate transport specification whose status can change; confirm the edition and implementation supported by the consuming server.

No GraphQL server, language, client, transport, schema registry, or dependency is required. The SDL and operation examples are language-neutral. The TypeScript resolver example is illustrative and defines its own small interfaces. Use the consuming project's declared versions and deployment policy as authoritative.

The module does not enable automatic context loading. It can be found by CLI and GUI search and linked explicitly. GUI examples are displayed as static text and are never executed.

## Installation

The GraphQL Coding Standards module ships with Augx. Browsing and linking it require no GraphQL runtime, server, client library, parser, or provider credentials. Linking adds the module's static guidance to the project; automatic context loading is disabled.

## Usage

Search, inspect, validate, and link the canonical module:

```bash
augx search "GraphQL"
augx show coding-standards/graphql
augx show coding-standards/graphql README.md
augx validate coding-standards/graphql
augx link coding-standards/graphql
augx gui
```

In the GUI, use **Browse Coding Standards & Tools** or **Search Modules**. Open the README, rules, or examples to read static content, then use the existing link management flow.

## Contents

### Rules

- **01. Schema and type system**: SDL, naming conventions, output and input types, nullability, custom scalars, enums, interfaces, unions, directives, and descriptions.
- **02. Operations and input contracts**: operation names, variables, fragments, queries, mutations, validation, atomicity boundaries, and idempotency.
- **03. Pagination, filtering, and sorting**: bounded lists, stable cursors, allowlisted filters, sort enums, and consistent page ordering.
- **04. Resolvers, context, and data access**: thin resolvers, request-scoped identity, authorization, batching, cache isolation, and cancellation.
- **05. Errors and null propagation**: request and execution errors, partial data, non-null guarantees, safe messages, and expected domain errors.
- **06. Execution limits and security**: depth, breadth, aliases, fragments, query cost, timeouts, rate controls, persisted operations, and introspection tradeoffs.
- **07. Compatibility and schema evolution**: additive changes, deprecation, operation checks, composition boundaries, and removal policy.
- **08. HTTP, subscriptions, and transports**: protocol boundaries, GraphQL over HTTP, subscription lifecycle, and optional transport choices.
- **09. Testing and observability**: schema and operation validation, resolver and authorization tests, performance checks, metrics, traces, and redaction.

### Examples

- examples/schema.graphql shows a small schema with custom scalars, an interface, a union, input and output types, bounded pagination arguments, a mutation, and an optional subscription field.
- examples/operations.graphql shows named operations, variables, a fragment, expected domain errors, and a subscription operation.
- examples/resolver-boundaries.ts illustrates request-scoped loading, tenant-aware access, field authorization, and cancellation using only local interfaces.
- examples/testing-matrix.md gives a static contract and observability checklist.

Examples contain no credentials, live endpoints, package installation, server startup, or network calls. The SDL and operations were reviewed against the linked GraphQL specification, but a GraphQL parser is not included in this repository checkout. The TypeScript example can be checked with the repository compiler when available.

## Sources

See [sources.md](sources.md) for primary documentation, edition details, and the date checked.

## Character Count

The verified recursive character count is 45,788 characters. It includes all visible files in this module directory, including this README, both manifests, the version file, rules, sources, changelog, and examples. The same exact count is stored in module.json and metadata.json.

## Version

1.0.0
