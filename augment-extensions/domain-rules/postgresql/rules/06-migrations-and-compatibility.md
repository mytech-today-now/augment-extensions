# Migrations and Compatibility

## Design changes for mixed application versions

- Check the exact lock and rewrite behavior of every DDL statement in the project's supported PostgreSQL versions. `ALTER TABLE` operations can wait for or acquire strong locks, and cost depends on the action, table size, defaults, constraints, and server version.
- Prefer an expand, migrate, and contract sequence when old and new application instances may run together. Add compatible structures first, deploy code that can work with both states, backfill in bounded batches, verify, and remove old structures only after all consumers have moved.
- Keep backfills restartable and rate-limited. Use stable ordering and checkpoints, avoid one unbounded transaction for a large table, and monitor locks, WAL growth, replica lag, and application latency.
- Where supported by the target version, consider adding eligible constraints as `NOT VALID` and validating them separately. Verify the exact constraint type, lock behavior, and version rules before using this pattern.
- Review indexes as an operational migration. Concurrent creation has transaction restrictions and can leave an invalid index after failure. Treat cleanup and retry as explicit migration steps.
- Set migration lock and statement timeouts intentionally. A short lock timeout can fail fast instead of waiting behind a long transaction, but the deployment must report and retry the migration safely.

## Make rollout and rollback explicit

- Test migrations from every supported starting schema version using the same PostgreSQL major versions and extension set as the project.
- Verify both old and new application versions against the transitional schema. Include reads, writes, constraints, data conversion, and recovery after a partially completed backfill.
- Prefer a forward repair when a destructive change has already been deployed. Recreating dropped data may require a verified backup or point-in-time recovery, not a reverse DDL statement.
- Review what a migration tool wraps in a transaction. Some PostgreSQL commands cannot run inside a transaction block, and long DDL transactions can hold locks or retain row versions.
- Document ownership, execution role, maintenance window, expected lock behavior, monitoring signals, stop criteria, and recovery decision before production execution.

```text
Example rollout order, not an executable migration:
1. Add a nullable column or compatible object.
2. Deploy readers and writers that tolerate both old and new data.
3. Backfill bounded batches and verify constraints and counts.
4. Enforce the new invariant after existing data is valid.
5. Deploy code that no longer reads the old shape.
6. Remove the old object in a later reviewed change.
```

Schema examples in this module are not complete migration files. See [ALTER TABLE](../sources.md#postgresql-features-and-operations), [CREATE INDEX](../sources.md#queries-concurrency-and-maintenance), and the project's migration tool documentation.
