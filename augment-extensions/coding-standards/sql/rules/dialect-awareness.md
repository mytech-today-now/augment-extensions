# Dialect Awareness

SQL is a family of related languages. Before writing or changing a statement, identify the database product, supported version, compatibility mode, driver, migration runner, and any configured SQL modes. Read the project's schema and migration history. Do not assume that code accepted by one engine is accepted or behaves the same in another.

## Mark dialect boundaries

- Keep dialect-specific syntax in a clearly named migration, query file, repository method, or conditional migration branch.
- Record the engine and minimum supported version beside examples that use nonportable syntax.
- Use the shared subset only when the project actually targets several engines and tests each one. A generic-looking query is not proof of semantic equivalence.
- Treat MySQL and MariaDB as related products, not as interchangeable version labels. Confirm each supported server's feature set and defaults.
- Avoid hiding engine-specific behavior behind a vague portability claim. Document the chosen behavior and test it on the target server.

## Identifiers and literals

Prefer unquoted lowercase identifiers with letters, digits, and underscores. Avoid reserved words, mixed-case names, and spaces. When an existing object must be quoted, use the target's correct delimiter and escape embedded delimiter characters according to that dialect.

PostgreSQL folds unquoted identifiers to lowercase and double-quoted names become case-sensitive. MySQL normally uses backticks for identifiers; ANSI_QUOTES changes how double quotes are parsed. SQL Server accepts bracketed identifiers, while double-quoted identifiers depend on QUOTED_IDENTIFIER. SQLite and Oracle use double quotes for delimited identifiers, subject to their own compatibility rules. Single quotes delimit string values, not ordinary identifiers.

Keep date, boolean, numeric, and JSON expressions within the documented target syntax. Implicit conversion, collation, null ordering, string concatenation, boolean representation, generated columns, and conflict handling differ between engines and sometimes between settings on one engine.

## Parameters and common syntax

Parameter markers belong to the driver or protocol as well as the SQL dialect. PostgreSQL's native prepared statement uses numbered $1 markers. MySQL prepared statements use ? markers. SQL Server commonly uses named @parameters. SQLite supports ? and named forms such as :name. Oracle clients commonly bind :name. Use the marker format supported by the actual client library. Never infer a placeholder style from the SQL file extension.

Pagination is not one universal clause. PostgreSQL, MySQL, and SQLite commonly use LIMIT and OFFSET; SQL Server uses ORDER BY with OFFSET and FETCH, or TOP for a bounded result; Oracle supports a row-limiting clause in current releases. Each form needs a deterministic ORDER BY for stable page membership. Verify syntax and minimum version before sharing a statement across engines.

```sql
-- PostgreSQL example. Do not copy this LIMIT syntax to every dialect.
SELECT order_id, ordered_at
FROM sales_order
ORDER BY ordered_at DESC, order_id DESC
LIMIT 25 OFFSET 0;
```

## Migration and feature boundaries

Test DDL transaction behavior, constraint validation, online index options, identity generation, upsert syntax, stored procedure language, and lock hints on the target engine. Some DDL statements commit implicitly or cannot run in a transaction. Do not make the migration runner retry such a statement blindly.

Keep a short dialect note near code that uses an engine extension. If a feature is optional, provide a tested alternative or state that the project intentionally supports only the primary engine.

See [examples/dialect-notes.md](../examples/dialect-notes.md) for a concise comparison and vendor references.
