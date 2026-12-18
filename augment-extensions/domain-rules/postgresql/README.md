# PostgreSQL Guidance

Project-agnostic PostgreSQL guidance for teams that build, secure, migrate, diagnose, and operate PostgreSQL-backed systems. Canonical module ID: `domain-rules/postgresql`.

## Overview

Use these rules with the consuming project's supported PostgreSQL major versions, client or driver, extensions, deployment model, and operating policies. PostgreSQL behavior can vary by major version, configuration, and hosted-service limits. This module does not select a driver, ORM, pooler, migration tool, provider, or topology.

The PostgreSQL 19 manual was the current manual when the official sources were checked on 2026-12-17. That dated upstream snapshot is not a compatibility claim for any consumer. Check every version-sensitive feature against the project's minimum and deployed versions and use the matching version of the PostgreSQL manual.

## Module boundaries

- [`coding-standards/sql`](../../coding-standards/sql/README.md) covers shared and multi-dialect SQL practices such as query construction, parameter binding, and portable syntax. This module explains PostgreSQL engine behavior.
- [`domain-rules/database`](../database/README.md) covers broad relational, NoSQL, and database design concerns. This module focuses on PostgreSQL-specific implementation and operations.

Link either module alongside this one when the project needs its separate guidance. This module does not replace them.

## Key benefits

- Check schemas, types, object names, roles, and row security against PostgreSQL behavior and the actual version baseline.
- Reason about MVCC, isolation, locks, retries, indexes, query plans, planner statistics, and vacuuming.
- Plan connection budgets, compatible schema rollouts, backup verification, WAL recovery, and replication limits.
- Use PostgreSQL features such as JSONB, full-text search, partitioning, materialized views, and extensions only where project requirements and server support justify them.

## Installation and usage

```sh
augx search PostgreSQL
augx search Postgres
augx show domain-rules/postgresql
augx show domain-rules/postgresql README.md
augx validate domain-rules/postgresql
augx link domain-rules/postgresql
augx list --linked
augx unlink domain-rules/postgresql
```

## Usage

Start by identifying the application's minimum and deployed PostgreSQL versions, driver, enabled extensions, and deployment constraints. Read the rules that match the change, then adapt examples to the project's migrations, authorization model, and testing workflow.

In `augx gui`, search PostgreSQL or Postgres, open the module details, and browse its README, rules, or examples. The generic GUI displays these assets as static text and uses the existing link and unlink flow. Linking provides guidance to Augx workflows that already load linked modules. It does not connect to or configure a database.

## Contents

### Rules

- [Versioned schema and types](rules/01-versioned-schema-and-types.md): supported-version checks, schemas, names, data types, and constraints.
- [Roles, privileges, and row security](rules/02-roles-privileges-and-row-security.md): ownership, grants, authentication, transport security, and RLS boundaries.
- [Transactions, MVCC, and locking](rules/03-transactions-mvcc-and-locking.md): isolation, locks, deadlocks, retries, idempotency, and advisory locks.
- [Query plans, indexes, and vacuum](rules/04-query-plans-indexes-and-vacuum.md): measured index design, safe plan inspection, statistics, and maintenance.
- [Connections and failure handling](rules/05-connections-and-failure-handling.md): bounded connections, optional pooling, timeouts, and ambiguous outcomes.
- [Migrations and compatibility](rules/06-migrations-and-compatibility.md): staged changes, lock review, compatible rollout, and rollback planning.
- [Backup, replication, and recovery](rules/07-backup-replication-and-recovery.md): logical and physical backups, WAL, PITR, replicas, and recovery objectives.
- [JSON, search, partitioning, and extensions](rules/08-json-search-partitioning-and-extensions.md): optional PostgreSQL features and their trade-offs.
- [Monitoring, testing, and diagnostics](rules/09-monitoring-testing-and-diagnostics.md): statistics, logs, realistic tests, and controlled investigations.

### Examples

The [examples guide](examples/README.md) describes the static files, prerequisites, and operations that can change a database. Examples use fictional identifiers and do not contain credentials or connection strings.

## Examples and operational limits

The examples are teaching material, not migration scripts or production runbooks. Several contain DDL or role statements that change a database if executed. Review them first and run only in an approved disposable environment. Query-planning examples avoid `EXPLAIN ANALYZE`, which executes the target statement. No example requires a PostgreSQL server just to read it.

Operational decisions such as backups, replication, failover, authentication, pool sizing, and maintenance depend on the actual deployment and its responsible operators. The module describes review questions and PostgreSQL behavior; it does not prescribe a provider setup or claim an operational configuration is safe for a particular system.

## Official references

Official PostgreSQL references and their 2026-12-17 checked date are listed in [sources.md](sources.md). Links to the PostgreSQL 19 manual identify the reviewed documentation snapshot. Before adopting guidance, consult the same page in the consumer's supported major version.

## Character count

The verified recursive character count is 48,858 characters. It includes every file in this module, including both manifests, this README, the version file, changelog, rules, source list, and examples. Both manifests record the same value. LF line endings are pinned for this directory to keep the count stable across Windows checkouts.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial contents.
