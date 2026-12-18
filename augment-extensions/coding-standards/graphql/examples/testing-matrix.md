# GraphQL Contract Test Matrix

This matrix is a static example. Adapt it to the server and repository test harness.

| Area | Fixture or operation | Observable assertion |
| --- | --- | --- |
| Schema | Current schema and proposed schema | Parse and validate both; report removed fields, changed types, required arguments, and enum changes against known operations. |
| Inputs | Update input with a field omitted, set to null, and set to a value | Omission leaves the stored value unchanged, null clears it only when permitted, and a value updates it. |
| Authorization | Authenticated caller, anonymous caller, and caller from another tenant | Each root and nested field follows the documented policy; hidden data is not returned through an alias or fragment. |
| Nullability | Resolver returns null or raises for nullable and non-null fields | Partial data, error path, and propagation boundary match the schema contract. |
| Pagination | Duplicate sort values, concurrent inserts, first below zero, and first above the configured maximum | Pages have stable order, cursors advance without duplicates, and invalid or excessive limits follow the documented policy. |
| Execution controls | Deep lists, repeated aliases, reused fragments, broad selections, and oversized inputs | Limits apply before or during execution at the stage supported by the chosen server. |
| Data access | A list of parent objects with repeated nested lookups | Batched query counts remain bounded and loaders do not share cached values between requests. |
| Mutation | Retried request using the same documented idempotency key | The domain side effect occurs at most once when the operation promises idempotency. |
| Subscription | Disconnect, expired authorization, and event from another tenant | Resources close and each emitted event is authorized for the current subscription policy. |
| Observability | Request with sensitive variables and a resolver failure | Metrics remain useful while logs, traces, and error details exclude secrets and private input values. |

Keep test data local and synthetic. Do not use production credentials or a live endpoint to validate schema behavior.
