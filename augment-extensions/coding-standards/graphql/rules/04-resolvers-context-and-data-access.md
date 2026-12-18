# Resolvers, Context, and Data Access

Keep resolvers thin and place domain rules in services or domain-layer functions that can be tested without the GraphQL transport. A field resolver should translate GraphQL arguments and request context into a bounded application call, then return a value matching the schema.

## Separate authentication and authorization

Authentication establishes a trusted principal from the selected transport or middleware. Authorization decides whether that principal can perform an action on a specific object or field. Carry a verified principal in request context; never treat a client-supplied user ID, tenant ID, role, or header value as trusted identity by itself.

- Enforce authorization at every root and nested data access that can expose protected data. A caller may reach a field through aliases, fragments, another root field, or a relationship.
- Check object ownership and tenant scope in the data-access operation when possible. Do not fetch a private object and rely on the UI to hide it.
- Field-level checks should use the same policy source as mutation checks. Schema visibility, introspection settings, and error wording are not access control.
- Define how anonymous, forbidden, and not-found cases appear to clients without leaking object existence or sensitive policy details.

## Scope context, batching, and caches to the request

Create request context once per operation or transport request according to the server model. It may carry the verified principal, request identifier, cancellation signal, and request-scoped data loaders. Do not store a mutable current user or loader in a process-global singleton.

Batch repeated reads when resolver execution would otherwise issue one data-source request per object. A batch implementation must preserve key order, represent missing results deliberately, propagate authorization scope, and have bounded batch sizes. This reduces N+1 calls but does not replace query-cost limits or authorization.

Request-local caches should not outlive their identity and policy context. If using a longer-lived cache, key or partition it by every relevant tenant, permission, locale, and data version. Shared response caches must not serve private data across principals. Cache invalidation should follow successful writes and transaction outcomes.

## Bound data access and cancellation

Do not let a resolver expose an unrestricted ORM query, arbitrary table or field, unbounded result set, or internal exception. Translate validated GraphQL input into an allowlisted service call. Propagate request cancellation and deadlines into database, HTTP, and other downstream operations when the chosen server and clients support them.

Keep transactions in the domain service that owns the operation. A nested field resolver should not silently start a separate write while answering a query.

See **examples/resolver-boundaries.ts** for an illustrative request-scoped loader and per-field authorization seam.
