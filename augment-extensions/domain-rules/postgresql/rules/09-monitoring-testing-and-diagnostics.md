# Monitoring, Testing, and Diagnostics

## Observe behavior without exposing sensitive data

- Track connection use, pool waits, transaction duration, query latency, lock waits, deadlocks, replication lag, WAL and disk growth, vacuum progress, and backup status. Establish thresholds from the service's own workload and recovery targets.
- Use PostgreSQL activity and statistics views available in the target version to answer a specific question. Check view permissions, reset behavior, sampling, and collection settings before treating counters as complete history.
- Capture SQLSTATE, operation name, duration, retry count, and sanitized database identity. Avoid logging passwords, connection strings, raw personal data, or bound parameter values by default.
- Align server logs, application request identifiers, and monitoring retention. Protect logs and query text because SQL can contain sensitive literals when clients do not bind values.
- Diagnose a plan on representative data and configuration. Do not run unrestricted `EXPLAIN ANALYZE`, `VACUUM FULL`, schema changes, or load tests on production as an exploratory first step.
- Treat query statistics extensions such as `pg_stat_statements` as optional. Confirm installation, configuration, privileges, overhead, and provider support before relying on them.

## Test the PostgreSQL behavior the project depends on

- Test schema constraints, migration transitions, SQLSTATE handling, locking, transaction boundaries, timestamp behavior, JSON operators, and extension-dependent behavior against PostgreSQL, not a different engine that happens to accept similar SQL.
- Run a version matrix for the project's minimum and deployed major versions when the feature or migration can differ. Include the same extensions and relevant settings used by production.
- Use an isolated disposable database or ephemeral test environment. Seed fictional data, make cleanup explicit, and never point tests or sample migrations at production credentials.
- Test migrations from a prior schema as well as from an empty database. Include interrupted or retried backfills, old and new application versions, and a restore rehearsal when recovery behavior is part of the change.
- Keep static parsing, unit tests, schema contract checks, integration tests, and production-like operational exercises as distinct evidence. A passing SQL parser does not prove permissions, lock impact, performance, restore readiness, or provider support.

```text
Report verification precisely:
- static file or SQL parser check: syntax and declared content only
- disposable PostgreSQL integration: behavior for the tested major version and fixture
- production or provider exercise: only the exact approved environment and operation
```

See [monitoring database activity](../sources.md#postgresql-features-and-operations), [EXPLAIN](../sources.md#queries-concurrency-and-maintenance), and [routine vacuuming](../sources.md#queries-concurrency-and-maintenance). This module's static examples are not executed by the Augx package.
