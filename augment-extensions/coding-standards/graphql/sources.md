# Sources

Official GraphQL specifications and documentation checked on 2026-12-16. Versioned specification links are used where available. Recommendations in the rules are identified as implementation guidance and are not presented as requirements of the core specification.

## Core language and execution

- [GraphQL Specification, September 2026 edition](https://spec.graphql.org/September2026/): SDL and type-system rules, operations, validation, input coercion, nullability, execution, errors, introspection, and subscriptions.
- [GraphQL Specification version index](https://spec.graphql.org/): edition history and current working draft.

## Transport and operations

- [GraphQL over HTTP Specification, September 2026 edition](https://http-spec.graphql.org/September2026/): separate HTTP transport contract. GraphQL.org identifies this as a draft, so consumers should check its current status and the edition supported by their server.
- [GraphQL.org: Serving over HTTP](https://graphql.org/learn/serving-over-http/): HTTP request and response guidance and links to the transport specification.
- [GraphQL.org: Subscriptions](https://graphql.org/learn/subscriptions/): operation shape, one root field per subscription operation, transport choices, lifecycle, and scale considerations.

## Design, security, performance, and compatibility

- [GraphQL.org: Schemas and Types](https://graphql.org/learn/schema/): type categories, input and output types, directives, and schema descriptions.
- [GraphQL.org: Error Handling](https://graphql.org/learn/error-handling/): top-level errors and errors represented as typed schema data.
- [GraphQL.org: Security](https://graphql.org/learn/security/): pagination, depth, breadth, alias and batch limits, rate control, and error detail.
- [GraphQL.org: Performance](https://graphql.org/learn/performance/): batching, caching, pagination, query limits, compression, and observability.
- [GraphQL.org: Schema Change Management](https://graphql.org/learn/governance-versioning/): breaking changes, deprecation, client migration, and schema evolution.
- [GraphQL.org: Schema Review](https://graphql.org/learn/schema-review/): schema compatibility, deprecation monitoring, and removal decisions.

## Optional cursor convention

- [GraphQL Cursor Connections Specification](https://relay.dev/graphql/connections.htm): an optional connection shape with opaque cursors and ordering rules. It is not required by the GraphQL core specification and does not require adopting Relay.
