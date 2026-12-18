# Schema rollout checklist

This is a review aid, not an executable migration. The SQL fragment changes schema if run. Use an approved disposable database for experiments and follow the project's migration process for any real deployment.

```sql
-- SCHEMA CHANGE: adds a nullable column to an example table.
ALTER TABLE app.tenant_events ADD COLUMN source_system text;
```

Before adapting a staged rollout:

1. Record the minimum and deployed PostgreSQL versions, the old and new application versions, table size, write rate, and rollback objective.
2. Check the target version's `ALTER TABLE` lock and rewrite behavior. Test representative schema and data in an isolated environment.
3. Add only a compatible structure. Set an intentional lock timeout and migration deadline according to the service's operational policy.
4. Deploy code that can read and write both schema states before backfilling or enforcing a new invariant.
5. Backfill in bounded, restartable batches. Record progress and monitor locks, WAL growth, replica lag, and application latency.
6. Validate data and constraints. Where the target version supports `NOT VALID` and later validation for the selected constraint, verify that exact sequence and its lock behavior.
7. Stop or repair if validation, replication, latency, or error signals exceed the approved threshold.
8. Remove old columns or constraints only in a later change after old application versions and external consumers have been retired.
9. Confirm the recovery plan. A reverse DDL statement does not restore data removed by a destructive change.
