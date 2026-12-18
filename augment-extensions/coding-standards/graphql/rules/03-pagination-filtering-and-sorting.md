# Pagination, Filtering, and Sorting

Bound every collection that can grow. A GraphQL selection can request nested lists, so limiting only the number of returned root fields does not bound the amount of data a request can produce.

## Require bounded page sizes

- Set a conservative default, such as 20 items, for an omitted page-size argument.
- Enforce a server-side maximum, such as 100 items, even when the schema argument has a default. The numbers are example policy values, not GraphQL requirements.
- Reject negative sizes. Choose whether an excessive value is rejected or capped and make that behavior consistent and visible to clients.
- Avoid an unbounded list argument or a public **totalCount** that forces an expensive full scan. If exact counts are costly, omit them, make them optional by design, or expose a separately bounded estimate with clear semantics.

## Prefer stable cursors for large or changing sets

Cursor pagination is useful when offsets become expensive or rows can be inserted while clients page. A cursor should refer to a deterministic ordering that includes a unique tie-breaker, for example **(updatedAt, id)**. Without a stable order, items can be repeated or skipped between pages.

- Treat cursors as opaque client values. Validate their format, scope, ordering version, and authorization context before use.
- Do not treat base64 encoding or opacity as encryption or authorization.
- Apply the same filters and sort definition across page requests. Reject a cursor that is incompatible with changed filter or sort inputs when continuing would be ambiguous.
- Return page information that matches the actual result window. Do not promise that a next page exists based only on a count that may be stale.
- Offset pagination is reasonable for small, stable, directly-addressable lists when its costs and concurrent-change behavior are acceptable.

Relay's Cursor Connections Specification is an optional convention. It is not required for every GraphQL API. If using it, follow its cursor, edge order, and page slicing rules rather than copying only the type names.

## Make filters and ordering explicit

Use input objects for related filters and enums for supported sort fields and directions. Allowlist filterable fields and operators. Bound text length, number of conditions, and list values. Validate combinations before data access.

Avoid arbitrary SQL fragments, user-supplied field names, free-form sort expressions, or filter objects that let callers traverse private storage fields. Apply authorization before returning rows and before deriving counts or page metadata. Test that different sort keys still provide a stable tie-break.
