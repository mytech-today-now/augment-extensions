# SQL Coding Standards

## Overview

Version 1.0.0 provides project-agnostic guidance for writing SQL that is readable, secure, testable, and appropriate to its database engine. It covers PostgreSQL, MySQL and MariaDB, SQL Server with T-SQL, SQLite, and Oracle. Recommendations identify dialect boundaries where behavior differs.

Canonical ID: coding-standards/sql. Manifest name: sql-standards. The independent domain-rules/database module covers broader database architecture, relational and NoSQL design, indexing, and data-system topics. Link both when a project needs both language-level SQL practices and database-system design guidance.

This module supplies static guidance and examples. It does not connect to a database, install a driver, run migrations, select an ORM, or assert that one dialect is portable to another.

## Key benefits

- Keep query syntax, identifier quoting, parameter markers, and pagination aligned with the selected engine and driver.
- Construct data queries with bound parameters and controlled choices for SQL structure.
- Review plans and indexes against real workload shapes instead of guessing.
- Make schema changes reviewable, staged, and safe to deploy with mixed application versions.
- Test migration and query behavior against the same engine family and supported versions as production.

## Installation and CLI use

Install Augx using the repository's normal Node and npm workflow. In an initialized project:

```sh
augx link coding-standards/sql
augx list --linked
augx search sql
augx show coding-standards/sql
augx show coding-standards/sql rules/security.md
augx validate coding-standards/sql
augx unlink coding-standards/sql
```

The manifest name sql-standards is also accepted by module lookup. Use the canonical path in documentation and links.

## Usage

1. Identify the database engine, minimum supported version, SQL mode or compatibility settings, and client driver.
2. Read the rules that apply to the query, schema change, security boundary, or production concern being reviewed.
3. Adapt examples to the target dialect and bind all data through the application's actual prepared statement API.
4. Run the project's SQL lint, migration checks, and database integration tests against its supported engine versions.

## Terminal GUI

Run augx gui in the consuming project. Search SQL, PostgreSQL, T-SQL, SQLite, or another tag, or choose Browse Coding Standards & Tools. Open the module details to read the overview and browse flat rules and examples. Link or unlink the canonical module using the GUI's confirmation flow. Dynamic discovery reads module metadata; SQL is not a separate GUI menu entry.

Linking makes guidance available to Augx features that already load linked modules. It does not install a host hook or prove that an AI client loaded the content.

## Contents

### Rules

- [Style and formatting](rules/style-and-formatting.md): readable layout, casing, identifiers, comments, and line length.
- [Dialect awareness](rules/dialect-awareness.md): version checks, quoting, parameter markers, and conditional syntax.
- [Query construction](rules/query-construction.md): explicit projections, joins, CTEs, windows, and set-based operations.
- [Schema and DDL](rules/schema-and-ddl.md): naming, constraints, migration sequencing, and reversible change planning.
- [Security](rules/security.md): parameter binding, safe dynamic SQL, privilege boundaries, and secrets.
- [Performance](rules/performance.md): plan inspection, index use, pagination, and avoiding unnecessary round trips.
- [Transactions and concurrency](rules/transactions-and-concurrency.md): isolation, locking, retry boundaries, and idempotent changes.
- [Error handling and observability](rules/error-handling-and-observability.md): useful database diagnostics without leaking sensitive values.
- [Testing and tooling](rules/testing-and-tooling.md): engine-realistic fixtures, migration assertions, linters, and formatters.

### Examples

The [examples guide](examples/README.md) explains the static files and dialect limits. Examples include [basic selects](examples/basic-selects.sql), [parameterized query forms](examples/parameterized-queries.sql), [a staged schema change](examples/schema-migrations.sql), and [dialect notes with official references](examples/dialect-notes.md).

## Prerequisites and limitations

Reading and linking the module requires only Augx. Running the SQL examples or tests requires a database and driver chosen by the consuming project. No server, credentials, dataset, migration framework, formatter, or linter is bundled. SQL syntax and features depend on engine version, configuration, and client protocol. Check the actual target before using a dialect-specific sample.

The examples are reference material, not a promise that every file runs unchanged on every supported database. They use fictional table and column names, contain no credentials, and make no live database claims. No database integration or performance result is implied by this package.

## Character count

The exact recursive character count is 48896. It includes every file in this module, including both manifests, this README, the version file, rules, changelog, and examples. The count uses calculateModuleCharacterCount and JavaScript string lengths. Module-scoped LF endings keep the value stable across checkouts. Both JSON manifests record the same count.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial contents.

## References

Primary references checked on 2026-12-06 include:

- [PostgreSQL SQL syntax](https://www.postgresql.org/docs/current/sql-syntax.html), [prepared statements](https://www.postgresql.org/docs/current/sql-prepare.html), and [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html).
- [MySQL 8.4 identifiers](https://dev.mysql.com/doc/refman/8.4/en/identifiers.html) and [prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html).
- [SQL Server identifiers](https://learn.microsoft.com/en-us/sql/relational-databases/databases/database-identifiers?view=sql-server-ver17), [sp_executesql](https://learn.microsoft.com/en-us/sql/relational-databases/system-stored-procedures/sp-executesql-transact-sql?view=sql-server-ver17), and [ORDER BY paging](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql?view=sql-server-ver17).
- [SQLite expression parameters](https://www.sqlite.org/lang_expr.html), [query planner](https://www.sqlite.org/queryplanner.html), and [transactions](https://www.sqlite.org/lang_transaction.html).
- [Oracle SELECT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html) and [database development guide](https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/database-development-guide.html).
- [OWASP SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html).

Vendor documentation can describe features added after a project's supported baseline. Confirm engine version and compatibility settings before adoption.
