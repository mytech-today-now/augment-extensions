# SQL dialect notes

SQL syntax, defaults, transaction behavior, and driver parameters vary. These notes describe common current forms, not a promise of portability. Verify the engine version, SQL mode or compatibility setting, and driver before use.

| Engine | Identifier quoting | Common parameter form | Common row limit form | Plan and transaction note |
| --- | --- | --- | --- | --- |
| PostgreSQL | Prefer simple lowercase unquoted names. Double quotes delimit identifiers and make their case significant. | Native prepared statements use $1, $2. Drivers may expose other placeholder APIs. | LIMIT count OFFSET count. Use a total ORDER BY for stable pages. | EXPLAIN shows a plan; EXPLAIN ANALYZE executes the statement. Check transaction isolation and DDL behavior for the selected release. |
| MySQL and MariaDB | Backticks are the default identifier delimiter. ANSI_QUOTES changes double-quote meaning. | Prepared APIs commonly use ? markers. | LIMIT count OFFSET count. | Use EXPLAIN and engine-specific plan tooling. DDL implicit commit rules vary by statement and product; check the exact operation. |
| SQL Server / T-SQL | Brackets work for delimited identifiers. Double quotes depend on QUOTED_IDENTIFIER. | Named @parameters are common; pass them through the client API or sp_executesql. | ORDER BY key OFFSET count ROWS FETCH NEXT count ROWS ONLY, or TOP (count) for a bounded result. | Actual execution plans execute the query. OFFSET/FETCH needs ORDER BY; use a unique tie-breaker for stable pages. |
| SQLite | Prefer ordinary names. Double quotes delimit identifiers; avoid legacy quoting quirks. | ?NNN, :name, @name, and $name are available. Bind values through sqlite3_bind or the selected client. | LIMIT count OFFSET count. | EXPLAIN QUERY PLAN shows the chosen plan. BEGIN defaults to DEFERRED; IMMEDIATE and EXCLUSIVE change when write access is acquired. |
| Oracle Database | Prefer ordinary names. Double quotes delimit identifiers and preserve the quoted spelling. | Clients commonly bind :name variables. | Current releases support OFFSET and FETCH FIRST row limiting. Check the minimum server release. | EXPLAIN PLAN and runtime tools have different effects. SELECT FOR UPDATE locks rows; Oracle DDL and transaction boundaries need explicit review. |

MySQL and MariaDB share substantial syntax but have distinct releases, defaults, and feature support. Treat each one as a separately tested target. Likewise, a client library can add a parameter placeholder style that is not the database's native PREPARE syntax.

## Official references

Sources checked on 2026-12-06. The links describe vendor behavior; examples and naming recommendations remain subject to the consuming project's policy.

- PostgreSQL: [lexical structure and identifiers](https://www.postgresql.org/docs/current/sql-syntax-lexical.html), [PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html), [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html), and [transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html).
- MySQL 8.4: [identifiers](https://dev.mysql.com/doc/refman/8.4/en/identifiers.html), [prepared statements](https://dev.mysql.com/doc/refman/8.4/en/sql-prepared-statements.html), and [EXPLAIN](https://dev.mysql.com/doc/refman/8.4/en/explain.html).
- SQL Server: [database identifiers](https://learn.microsoft.com/en-us/sql/relational-databases/databases/database-identifiers?view=sql-server-ver17), [sp_executesql](https://learn.microsoft.com/en-us/sql/relational-databases/system-stored-procedures/sp-executesql-transact-sql?view=sql-server-ver17), and [ORDER BY with OFFSET and FETCH](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql?view=sql-server-ver17).
- SQLite: [expression parameters](https://www.sqlite.org/lang_expr.html), [query planner](https://www.sqlite.org/queryplanner.html), and [transactions](https://www.sqlite.org/lang_transaction.html).
- Oracle: [SELECT and row limiting](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html), [manual data locking](https://docs.oracle.com/en/database/oracle/oracle-database/18/sqlrf/Manual-Data-Locking.html), and [bind variable guidance](https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/database-development-guide.html).
- Security: [OWASP SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html).

Documentation versions change. Confirm syntax against the deployed server version and its official manual.
