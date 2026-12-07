# SQL Performance

Optimize from representative measurements and execution plans. A syntactically concise query or an index that appears relevant does not prove the database will use it efficiently. Record the target engine, version, schema, statistics, parameters, and data distribution when reviewing a plan.

## Inspect real plans

Use the target engine's EXPLAIN or equivalent on representative parameter values. Compare estimated and actual row counts where available, and look for repeated scans, expensive sorts, spills, excessive lookups, and row multiplication. A plan is evidence for one schema, statistics state, parameter set, and database version, not a permanent guarantee.

Some plan tools execute the query. PostgreSQL EXPLAIN ANALYZE runs the statement; use a safe read-only fixture or transaction for read queries, and do not casually run it on production writes. SQL Server's actual execution plan also requires execution. Know whether the selected tool is estimated-only or executes work before using it.

```sql
-- PostgreSQL plan inspection. EXPLAIN ANALYZE executes the SELECT.
EXPLAIN (ANALYZE, BUFFERS)
SELECT order_id, ordered_at
FROM sales_order
WHERE customer_id = 42
ORDER BY ordered_at DESC, order_id DESC;
```

## Indexes and predicates

- Create an index to support a measured access pattern, join, uniqueness rule, or ordering need. Consider write and storage costs, overlapping indexes, selectivity, and maintenance.
- Match composite index key order to common predicates and ordering, but verify the optimizer's actual use. Index prefix behavior, included columns, partial or filtered indexes, expression indexes, and null ordering vary by engine.
- Keep predicates sargable when it helps the target optimizer. Applying a function or incompatible cast to an indexed column can prevent use of a conventional index; a compatible expression index or computed column may be available for that dialect.
- Avoid leading-wildcard searches, unbounded scans, repeated correlated work, and unnecessary DISTINCT as a way to conceal duplicate-producing joins. Use an appropriate full-text or specialized index only when the target supports it and measured needs justify it.
- Select only required columns. Narrow projections can reduce I/O and memory, but confirm the plan and data path before making claims.

## Result volume and round trips

Paginate or stream large results. Use a unique deterministic order. Offset-based pagination can require walking skipped rows and can shift under concurrent changes. Keyset pagination can use the last seen ordered key for sequential traversal, provided the key and filter semantics match the product.

Avoid N+1 query patterns by loading related rows in a bounded query, using a deliberate join, or batching identifiers. Do not create one enormous unbounded IN list; parameter limits and planning behavior differ. Chunk work within driver limits and preserve transaction semantics.

## Measurement

Set a baseline for latency and rows read or returned. Re-test after a schema, query, version, or statistics change with realistic cardinality and parameter distributions. Do not add optimizer hints, force an index, or denormalize data as a first response. Use them only after a reproducible plan issue is understood, documented, and covered by a regression check.

References: [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html), [SQLite query planning](https://www.sqlite.org/queryplanner.html), and the target engine's query-plan documentation.
