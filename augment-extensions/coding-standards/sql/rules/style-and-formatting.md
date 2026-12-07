# SQL Style and Formatting

Readable layout makes query review, plan comparison, and security review easier. Follow the repository's formatter configuration when one exists. If the project has no convention, adopt a consistent style and apply it to complete statements instead of reformatting only the changed line.

## Format statements for review

- Put one logical clause on each line. Indent nested expressions and CTE bodies by two or four spaces consistently.
- Put commas at the end of select-list lines. Align related predicates by indentation, not by inserting long runs of spaces.
- Use one statement per line in migration files and terminate statements with semicolons. Respect the migration runner's delimiter rules for procedure bodies and scripts.
- Break long column lists, function arguments, CASE branches, and boolean conditions across lines. Aim for about 100 to 120 columns, but preserve readable clauses when identifiers or expressions cannot fit.
- Use blank lines to separate CTEs, major clauses, and distinct migration phases. Do not split a keyword from its identifier or operator.

```sql
SELECT
    o.order_id,
    o.ordered_at,
    SUM(ol.quantity * ol.unit_price) AS subtotal
FROM sales_order AS o
JOIN order_line AS ol
    ON ol.order_id = o.order_id
WHERE o.status = 'paid'
GROUP BY o.order_id, o.ordered_at;
```

## Casing and naming

Choose a casing policy for SQL keywords and keep it consistent. Uppercase keywords are a practical default because they visually separate syntax from identifiers. Use lowercase snake_case for newly created unquoted tables, columns, constraints, and aliases unless an established project convention requires another form. Use descriptive aliases such as customer or order_line, not single letters when a query has several joins.

Use explicit AS for table and column aliases where accepted by the target dialect. Avoid aliases that shadow reserved words, output columns with duplicate names, and names that depend on case-sensitive quoting.

## Quoting and comments

Prefer simple identifiers that need no quoting. Do not assume a quoting character is portable: double quotes, backticks, and square brackets have dialect and configuration rules described in the dialect-awareness rule. Quoting is for syntax and identity, not a substitute for an allow-list or authorization check.

Use line comments for brief explanations and block comments for longer rationale. Put comments beside the clause or migration phase they describe. Explain why a non-obvious predicate, hint, lock, or workaround is needed and name its engine/version scope. Remove stale comments and avoid restating SQL that is already clear.

Do not use comments to carry secrets, customer data, or untrusted values. Keep generated SQL comments stable and low-cardinality so they do not create needless query-text variants in logs or monitoring.

## Tooling

Configure formatters and linters for the project's actual dialect. A formatter can make layout consistent, but it cannot establish correctness, safety, or portability. Review its diff and preserve intentional dialect syntax.
