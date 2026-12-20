# 03. Queries, Aggregation, Indexes, and Plans

## Bound and shape queries

- Build query filters from validated application values. Do not accept an untrusted request object as a complete MongoDB filter or update document. Allowlist field names and supported operators at the application boundary.
- Use projections and bounded result sizes when the caller needs only part of each document. Use deterministic sort keys for pagination; range pagination can avoid the growing skip cost of large offsets when the data model supports it.
- Use server-side `maxTimeMS` where the operation needs a server execution bound. Client timeouts and server execution limits address different parts of the request path.
- Treat aggregation as a data processing program. Filter early when semantics permit, limit intermediate data, validate joins and array expansion, and review the cost of grouping, sorting, and `$lookup` stages.
- The optimizer can reorder or coalesce some pipeline stages, and its behavior changes between releases. Measure the actual plan instead of relying on a fixed rewrite rule or assuming that an early `$project` is always faster.

## Design indexes from workload evidence

Apart from the built-in `_id` index, indexes are explicit structures with storage and write-maintenance cost. Start from representative query filters, sorts, projections, collation, and cardinality. Compound indexes support their leading prefixes; field order and sort direction affect which query shapes they can serve. The equality, sort, range guideline is a useful starting point, not a substitute for testing the actual workload.

Evaluate unique, partial, sparse, multikey, TTL, text, wildcard, and other index types only when their semantics match the data contract. Check null and missing field behavior, collation, array fan-out, expiration timing, and sharded uniqueness constraints. A unique index can fail to build when existing data violates uniqueness. Adding an index consumes disk and can affect read, write, and replication performance.

## Inspect plans without overclaiming

Use `explain` with representative filters and options. Compare `nReturned`, `totalDocsExamined`, `totalKeysExamined`, chosen stages, and shard targeting where present. A collection scan is not automatically wrong for a small collection or query returning most documents. A low examined-to-returned ratio is not a complete latency measure.

`executionStats` runs the selected plan to completion, so use suitable test data and care with expensive queries. Explain output and planner decisions can change across versions. Its elapsed time includes planning effects and is not a substitute for application latency measurements, steady-state workload tests, or production telemetry. Use `hint` only as a measured diagnostic or deliberate policy with a documented reason.

References: [query documents](../sources.md), [aggregation optimization](../sources.md), [index types](../sources.md), [compound indexes](../sources.md), [explain slow queries](../sources.md), and [explain results](../sources.md).
