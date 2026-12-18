# Query Plans, Indexes, and Vacuum

## Measure before changing indexes

- Start with representative query shapes, predicates, ordering, row counts, and write rates. An index can reduce reads while increasing storage, write work, vacuum work, and maintenance complexity.
- Choose an index method for the operators and data distribution the query actually uses. B-tree is a common fit for equality, range, and ordered access. GIN, GiST, SP-GiST, and BRIN serve different operator or data-layout needs; confirm their operator classes and trade-offs for the target version.
- Design multicolumn indexes from measured predicates and ordering. Column order matters. Partial and expression indexes help only when query expressions and predicates are compatible with the index definition.
- Check planner statistics and real cardinalities before concluding that the planner is wrong. A sequential scan may be the correct choice for a small table or a query that returns a large fraction of rows.
- Use plain `EXPLAIN` first to inspect estimates without running the query. `EXPLAIN ANALYZE` executes the statement, so it can perform writes, call functions, take locks, and consume production resources. Use it only with reviewed side effects and an approved environment. A rollback is not a universal safety boundary for external effects or every statement.
- Review index creation separately from query logic. `CREATE INDEX CONCURRENTLY` has different transaction and failure behavior from ordinary creation and can leave an invalid index after failure. Check version-specific restrictions and recovery steps before using it.

## Keep maintenance evidence-based

- Understand autovacuum and analyze behavior before changing settings. PostgreSQL needs vacuuming to reclaim reusable row space, refresh planner statistics, maintain visibility information, and prevent transaction ID wraparound.
- Diagnose table churn, long-lived transactions, replication slots, and stale statistics before tuning per-table thresholds. Avoid disabling autovacuum as a generic performance fix.
- Monitor dead tuples, analyze cadence, vacuum progress, table and index growth, and query latency using the views and permissions available in the target version.
- Treat `VACUUM FULL` as an operational change that rewrites a table and takes a strong lock. Do not recommend it as routine cleanup without assessing availability, space, and rollback or recovery plans.
- Recheck the plan after a schema, statistics, data-volume, or PostgreSQL-version change. Plan costs and row estimates are not stable performance guarantees across machines or data distributions.

```sql
-- Static plan inspection. This does not execute the SELECT statement.
EXPLAIN (COSTS, VERBOSE)
SELECT id, occurred_at
FROM app.event_records
WHERE event_key = '11111111-2222-4333-8444-555555555555';
```

The table and sample value are illustrative. See [index types](../sources.md#queries-concurrency-and-maintenance), [`CREATE INDEX`](../sources.md#queries-concurrency-and-maintenance), [EXPLAIN](../sources.md#queries-concurrency-and-maintenance), and [routine vacuuming](../sources.md#queries-concurrency-and-maintenance).
