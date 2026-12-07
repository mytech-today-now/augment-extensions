# SQL examples

These files are static review examples. They include fictional schema names and no credentials or production data. They do not connect to a server, create a database, or prove that a dialect version accepts the syntax.

## Files

- basic-selects.sql shows an explicit projection, CTE, window function, left join, and deterministic ordering over a fictional order schema.
- parameterized-queries.sql shows the parameter marker and binding boundary for PostgreSQL, MySQL/MariaDB, SQL Server, SQLite, and Oracle. Each section is an alternative. Do not run the file as one script or concatenate the marker with a value.
- schema-migrations.sql is a PostgreSQL-style staged migration outline. It demonstrates an expand and verify sequence, not a production-ready migration runner or universal DDL.
- dialect-notes.md summarizes common differences and links to the official references used when writing this material.

## Prerequisites for execution

To execute an adapted query, provide the schema in a disposable database, use a supported server version, and run it through the application's actual driver. Bind values with that driver's prepared statement API. Test the project's migrations and query behavior against its declared database versions. A local SQLite substitute is useful only for behavior its semantics actually share with the target.

No SQL engine, client, schema, fixtures, or formatter is included in this module. Do not point these examples at a production database.
