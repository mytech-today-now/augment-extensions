# Query Construction

Write queries that make the returned rows, join conditions, and null behavior visible. Use set-based SQL for data transformations that naturally operate on groups of rows, while keeping domain workflows and complex policy decisions in the application when that improves clarity, testability, or portability.

## SELECT and JOIN

- Name the columns the caller needs. Avoid SELECT * in application queries, views, and persisted interfaces because schema changes can silently change result shape and expose extra data.
- Qualify columns with table aliases when multiple sources or nested scopes make ownership unclear.
- Use explicit JOIN syntax and put relationship predicates in ON. Use WHERE for filters on the resulting rows. Avoid comma joins and join conditions hidden among unrelated predicates.
- Choose INNER, LEFT, or another supported join based on the required row-preservation semantics. A filter on the nullable side of a LEFT JOIN in WHERE can remove unmatched rows; decide whether it belongs in ON.
- Preserve intended row cardinality. Join to a unique key when one row is expected, and use aggregation or EXISTS when a relationship is only a membership check.
- Name output expressions. Avoid duplicate result column names that clients or ORMs may resolve ambiguously.

```sql
SELECT c.customer_id, c.display_name
FROM customer AS c
WHERE EXISTS (
    SELECT 1
    FROM sales_order AS o
    WHERE o.customer_id = c.customer_id
      AND o.status = 'paid'
)
ORDER BY c.customer_id;
```

## CTEs, subqueries, and windows

Use a CTE to name a meaningful intermediate result or to make a multi-step query easier to review. Do not assume a CTE is always materialized or always inlined; optimizer behavior differs by engine and version. Use a derived table or CTE when it clarifies scope, then inspect the plan for a performance-sensitive query.

Use EXISTS when only the presence of a related row matters. Prefer NOT EXISTS over nullable NOT IN subqueries unless null handling is explicitly controlled. Write correlated predicates so reviewers can see which outer row is being tested.

Use window functions for ranking, running totals, and row-wise comparisons that must retain detail rows. Define PARTITION BY and a complete ORDER BY, including a stable tie-breaker when selecting a single row. A window's order does not order the final result; add an outer ORDER BY when result ordering is part of the contract.

## Ordering and pagination

No query result order is guaranteed without an outer ORDER BY. For pagination, use an order with a unique final key. Offset paging may become more expensive at deep offsets and can shift when rows change between requests. Prefer keyset pagination for sequential traversal over a stable indexed key when the product permits it. Select LIMIT, FETCH, TOP, or a row-limiting clause only for the target dialect.

## Set-based work and application boundaries

Prefer one set-based INSERT, UPDATE, DELETE, or aggregation over issuing one statement per row. Do not move large data sets to application memory merely to repeat relational operations there. Do move complex business policy, external calls, and code that needs a richer domain model out of opaque stored logic when application code is easier to reason about.

Before merging several operations into one query, preserve authorization, transaction, error, and audit boundaries. Test query results for empty input, duplicates, NULL values, and boundary dates.
