# Testing and Observability

Validate both the schema contract and the behavior beneath it. A schema that parses can still expose unsafe authorization, expensive queries, unstable pagination, or misleading nullability.

## Test contracts and resolver behavior

- Parse and validate SDL with the GraphQL parser supported by the consuming project. Fail CI on invalid schemas and operations.
- Validate representative and persisted client operations against proposed schema changes.
- Test variable coercion, defaults, unknown values, omission versus explicit null, and custom scalar serialization and parsing.
- Test query and mutation resolvers at domain boundaries. Verify authentication separately from object and field authorization, including aliases, fragments, nested access, and cross-tenant cases.
- Assert partial data, error paths, and non-null propagation for failures at nested fields and list items.
- Test transaction boundaries, idempotency promises, repeated requests, and failed domain operations.
- Test cursor stability, tie-break ordering, invalid cursors, maximum page sizes, and filter combinations.
- Measure query count or data-source calls on nested lists to catch N+1 behavior. Test that request-scoped loaders do not share cached values across requests.
- Exercise query limits with aliases, fragments, nested lists, batching, large inputs, cancellation, and timeouts using the same execution path as production.
- If subscriptions or optional transports are enabled, test disconnect, authorization changes, event filtering, backpressure, cleanup, and reconnect semantics.

Use deterministic local data and fakes at external boundaries. Do not require a provider, production endpoint, or user credential for ordinary schema and resolver tests.

## Observe operations without collecting secrets

Measure operation duration, outcome, resolver or schema coordinate where supported, estimated and actual work, batch size, page size, and timeout or rejection reason. Operation names or persisted document hashes can support aggregation when their cardinality is controlled.

Do not log raw variables, credentials, full query text, uploaded data, personal data, or internal resolver objects by default. Redact before export and set access and retention controls for logs, metrics, traces, and error reports. Avoid user-controlled values as unbounded metric labels.

Correlate client-safe errors with protected server-side diagnostics using a request ID. Make the observability schema compatible with deprecation and privacy policy.
