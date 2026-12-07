# SQL Security

Keep SQL syntax under application control and data values in bound parameters. Treat web inputs, queue messages, files, other services, stored values, and administrative tools as untrusted when they influence a query.

## Bind values

- Use the database driver's prepared or parameterized API for every data value. Bind values even when they were validated or converted to a numeric type.
- Never build a query by concatenating user-controlled text, and do not rely on hand-written escaping. Escaping behavior can depend on dialect and server mode.
- A parameter marker represents a value. It cannot stand for a table, column, operator, sort direction, keyword, or arbitrary SQL fragment.
- For a dynamic structural choice, map a validated input to a small fixed set of application-owned identifiers or complete query fragments. Reject unknown choices. Quote an approved identifier with a dialect-aware API when needed; quoting alone does not authorize access to that object.
- Parameterize SQL constructed inside stored procedures and functions too. A safe call to a procedure does not make its internally concatenated SQL safe.

```text
Unsafe:  "SELECT ... WHERE account_id = " + requestValue
Safe:    SELECT ... WHERE account_id = <driver-bound parameter>
```

The placeholder spelling is driver-specific. See [parameterized-queries.sql](../examples/parameterized-queries.sql) for examples that must not be mixed into one script.

## Privileges and data scope

Give each application identity only the required database and object permissions. Separate read-only and write workloads when practical. Do not run ordinary application traffic as schema owner, superuser, DBA, or server administrator. Restrict migration credentials separately from runtime credentials.

Enforce tenant and ownership scope in the query and authorization design. A correctly bound tenant ID still needs to be derived from trusted authorization state, not accepted as proof from the request. Use views, row-level security, or stored procedures only when their exact engine semantics are understood and tested.

## Secrets and data exposure

Keep credentials in the approved secret manager or deployment secret facility. Do not put credentials in SQL files, migration history, source control, query comments, logs, or test snapshots. Use synthetic values in examples and fixtures.

Return only columns needed by the caller. Avoid sending credentials, tokens, private personal data, or full result sets to logs. Configure redaction, retention, and access controls for database audit and tracing systems.

## Review checklist

Search changed code for string-built SQL, unsafe identifier selection, broad privileges, missing row ownership filters, and raw parameter logging. Review query-building helpers and stored routines, not just the final prepared call. Parameterization prevents values from changing SQL syntax; it does not enforce authorization or prevent an overprivileged query.

References: [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html), [SQL Server dynamic SQL](https://learn.microsoft.com/en-us/sql/connect/ado-net/sql/writing-secure-dynamic-sql), and [SQLite parameter expressions](https://www.sqlite.org/lang_expr.html).
