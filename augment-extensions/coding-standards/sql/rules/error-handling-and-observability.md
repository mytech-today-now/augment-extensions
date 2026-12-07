# Error Handling and Observability

Make database failures diagnosable without exposing data. SQL error numbers, SQLSTATE values, transaction abort behavior, retryability, and diagnostic detail vary by engine and driver. Preserve the underlying database code and classify failures using the actual provider rather than matching message text alone.

## Report failures at the right boundary

- Add context such as the named operation, logical table or migration, request or trace identifier, and whether the operation was read or write.
- Keep database diagnostics attached as a cause when wrapping an error. Do not replace a useful vendor code with a generic message.
- Convert database exceptions into a stable application error only at a boundary that can make a meaningful decision. Do not silently treat a failed write as success or return partial results as complete.
- Distinguish constraint violations, connection loss, timeout, deadlock, serialization failure, syntax or deployment error, and cancellation when the driver makes that distinction reliable.
- Retry only documented transient failures, with a bounded policy and a transaction that can safely be repeated.

```sql
-- T-SQL example: expose a stable application-owned error for a known condition.
IF @quantity <= 0
    THROW 50001, 'quantity must be positive', 1;
```

## Record useful telemetry

Capture duration, operation name, outcome, row count where meaningful, connection or pool wait time where available, and the database error code. Correlate application spans with database telemetry using the tracing integration already selected by the project. Measure normalized query shapes or fingerprints when possible instead of recording every literal query.

Use slow-query thresholds and sampling configured for the environment. A failed query may be important even when it was fast. Keep success and failure rates, latency distributions, timeouts, and pool saturation distinguishable.

## Protect sensitive values

Do not log bound values by default. Parameters can contain credentials, tokens, personal information, or tenant data. If value-level diagnostics are necessary in a restricted test environment, use synthetic inputs, access controls, redaction, and short retention. Do not put sensitive values in SQL comments or exception text.

Avoid logging full result rows or raw SQL batches that embed literals. Ensure database audit logs and query-history tools have appropriate access and retention policies. Errors shown to end users should not reveal schemas, server names, connection strings, SQL text, or private data.

## Make the event actionable

Record enough stable context for an operator to locate the migration or application operation and compare it with a known query plan. Keep request IDs, migration version, dialect, and application release as structured fields where available. Do not place high-cardinality request IDs into SQL comments on every statement unless the database and telemetry design explicitly support that pattern.
