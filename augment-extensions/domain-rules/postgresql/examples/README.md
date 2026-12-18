# PostgreSQL guidance examples

These files are static teaching examples checked against the PostgreSQL 19 manual on 2026-12-17. They do not establish compatibility with an older server, a hosted provider, a driver, or a production deployment. Check the matching manual and project policy first.

## Files

- `schema-and-security.sql` creates an example schema, table, roles, grants, and a row-security policy. If executed, these statements modify database objects and grants. Use only an approved disposable database. The example contains no passwords. Its custom tenant setting is safe only when the application server controls the connection and derives the tenant value from trusted authenticated identity. A caller with arbitrary SQL under the same role can set a custom setting, so this policy alone is not an identity boundary for untrusted database clients.
- `query-and-planning.sql` shows PostgreSQL positional parameters with `PREPARE`, JSONB containment, a GIN index, and plain `EXPLAIN`. The DDL creates an index. `EXPLAIN` without `ANALYZE` does not execute the query. No performance result is implied.
- `rollout-checklist.md` gives an expand, migrate, and contract review sequence. The SQL fragments change schema or data if run and are not a complete migration or rollback script.

## Local validation

No live database is required to read these examples. Review syntax against the project's PostgreSQL major version and its SQL client. If you execute any fragment, use a disposable environment with fictional data and verify its effects before adapting it to a project migration.
