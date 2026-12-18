# Sources

Official PostgreSQL documentation checked on 2026-12-17. The PostgreSQL 19 manual was current on that date, and the upstream version policy page listed major versions 15 through 19 as supported. This is a dated upstream snapshot, not a claim that every provider or consumer supports those versions. Links to version 19 are pinned to identify the reviewed manual. Check the matching manual and deployment documentation before applying version-sensitive guidance.

## Version policy, schemas, and data types

- [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/): upstream major-version support, release numbering, and upgrade guidance.
- [PostgreSQL documentation index](https://www.postgresql.org/docs/19/): version 19 manual and links to other supported manuals.
- [Schemas](https://www.postgresql.org/docs/19/ddl-schemas.html): schema organization, search path, privileges, and object names.
- [Constraints](https://www.postgresql.org/docs/19/ddl-constraints.html): primary keys, uniqueness, foreign keys, checks, and exclusions.
- [Date and time types](https://www.postgresql.org/docs/19/datatype-datetime.html): timestamp and time-zone behavior.
- [Identity columns](https://www.postgresql.org/docs/19/ddl-identity-columns.html): identity generation and sequence behavior.
- [JSON types](https://www.postgresql.org/docs/19/datatype-json.html): `json` and `jsonb` storage differences and indexing.
- [Table partitioning](https://www.postgresql.org/docs/19/ddl-partitioning.html): declarative partitioning, pruning, constraints, and trade-offs.

## Roles, authentication, and security

- [Database roles](https://www.postgresql.org/docs/19/user-manag.html), [role attributes](https://www.postgresql.org/docs/19/role-attributes.html), and [role membership](https://www.postgresql.org/docs/19/role-membership.html): role ownership, login, privileges, and group roles.
- [Client authentication](https://www.postgresql.org/docs/19/client-authentication.html): `pg_hba.conf` and authentication methods.
- [Secure TCP/IP connections](https://www.postgresql.org/docs/19/ssl-tcp.html): TLS support for client and server connections.
- [Row security policies](https://www.postgresql.org/docs/19/ddl-rowsecurity.html): policy behavior, default deny, and bypass considerations.
- [PL/pgSQL dynamic commands](https://www.postgresql.org/docs/19/plpgsql-statements.html): safe separation of values and identifiers for dynamic commands.

## Queries, concurrency, and maintenance

- [PREPARE](https://www.postgresql.org/docs/19/sql-prepare.html) and [libpq command execution](https://www.postgresql.org/docs/19/libpq-exec.html): PostgreSQL prepared statements and parameterized client APIs. Other clients have their own binding interfaces.
- [Transaction isolation](https://www.postgresql.org/docs/19/transaction-iso.html) and [explicit locking](https://www.postgresql.org/docs/19/explicit-locking.html): MVCC interactions, lock modes, deadlocks, and advisory locks.
- [Indexes](https://www.postgresql.org/docs/19/indexes.html), [index types](https://www.postgresql.org/docs/19/indexes-types.html), and [`CREATE INDEX`](https://www.postgresql.org/docs/19/sql-createindex.html): index methods, costs, and concurrent index creation.
- [Using EXPLAIN](https://www.postgresql.org/docs/19/using-explain.html): estimated plans, `EXPLAIN ANALYZE`, and its execution caveats.
- [Routine vacuuming](https://www.postgresql.org/docs/19/routine-vacuuming.html): vacuum, planner statistics, transaction ID wraparound, and autovacuum.
- [Connection settings](https://www.postgresql.org/docs/19/runtime-config-connection.html): server connection limits and related configuration.

## PostgreSQL features and operations

- [Text search](https://www.postgresql.org/docs/19/textsearch.html) and [text search functions and operators](https://www.postgresql.org/docs/19/functions-textsearch.html): PostgreSQL full-text search.
- [CREATE EXTENSION](https://www.postgresql.org/docs/19/sql-createextension.html): extension installation and privilege implications.
- [ALTER TABLE](https://www.postgresql.org/docs/19/sql-altertable.html): table changes, validation steps, and locking notes.
- [Monitoring database activity](https://www.postgresql.org/docs/19/monitoring.html) and [cumulative statistics](https://www.postgresql.org/docs/19/monitoring-stats.html): activity, locks, replication, and statistics views.
- [Backup and restore](https://www.postgresql.org/docs/19/backup.html) and [continuous archiving and PITR](https://www.postgresql.org/docs/19/continuous-archiving.html): logical dumps, physical backups, WAL archives, and point-in-time recovery.
- [Warm standby and streaming replication](https://www.postgresql.org/docs/19/warm-standby.html) and [logical replication](https://www.postgresql.org/docs/19/logical-replication.html): PostgreSQL replication modes and their operational boundaries.
