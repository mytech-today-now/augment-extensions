# Testing and Tooling

SQL behavior depends on an engine, schema, driver, and transaction configuration. Test important behavior against the same database family and supported version used by the consuming application. A test that passes on SQLite does not prove equivalent behavior on PostgreSQL, MySQL/MariaDB, SQL Server, or Oracle.

## Test data and query behavior

- Use small deterministic fixtures with explicit cleanup. Include NULLs, duplicate candidates, empty sets, boundary values, and data that exercises join cardinality.
- Assert returned columns and values, affected-row counts, constraints, ordering where promised, and error classification. A test that only asserts no exception can miss incorrect results.
- Use a real database integration test for dialect syntax, generated values, collations, locks, isolation, migrations, JSON, full-text, and query plans.
- Use transaction rollback for fixture isolation only when the tested operations participate in the same transaction. DDL, sequences, external effects, or migration tools may not roll back as expected. Prefer disposable databases or schemas where practical.
- Test migrations from the previous supported schema, including existing rows and partial failure recovery. Check both the upgraded schema and application behavior across deployment stages.
- Keep unit tests around query selection and parameter mapping, but do not mistake mocks for database semantics.

## Security tests

Use adversarial strings as bound values and verify that they are treated as data. Test allowed and rejected sort or identifier choices. Check that authorization scope is still enforced when values are validly parameterized. Use synthetic fixtures and never connect a security test to production.

```sql
-- Disposable PostgreSQL fixture: verify a known result, then roll back.
BEGIN;
INSERT INTO customer (customer_id, display_name, status)
VALUES (9001, 'Fixture Customer', 'active');
SELECT customer_id, display_name
FROM customer
WHERE customer_id = 9001;
ROLLBACK;
```

## Linters and formatters

Use sqlfluff or another linter only after configuring the intended dialect and project rules. Use pgFormatter for PostgreSQL formatting when it matches the repository's style. These tools can catch layout and selected static issues, but they do not prove query correctness, index effectiveness, safe authorization, or runtime compatibility.

Pin tool versions in the repository's normal tool-management mechanism. Review autofix diffs, especially around templated SQL, migration delimiters, stored procedure bodies, and comments that include formatter directives. Run the configured checks in CI and keep an explicit exception documented when generated or vendor-specific SQL cannot pass.

## Example boundary

The files in examples/ are static illustrations and do not connect to a server. Before adapting them, confirm dialect and version, supply schema and fixture setup in the consuming project, bind values through its actual driver, and execute the relevant integration tests.
