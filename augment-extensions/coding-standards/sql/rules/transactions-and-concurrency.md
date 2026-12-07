# Transactions and Concurrency

Use transactions to make related changes atomic, and keep them only as long as necessary. Isolation defaults, lock acquisition, DDL behavior, savepoints, and retryable errors differ across engines and configurations. Consult the target vendor documentation before relying on a particular guarantee.

## Define the transaction boundary

- Include all statements required for one invariant in the same transaction when supported. Keep network calls, user interaction, and slow application work outside the open transaction.
- Choose the weakest isolation level that preserves the required invariant, then test concurrent executions. Do not assume READ COMMITTED, REPEATABLE READ, or SERIALIZABLE have identical semantics across products.
- Avoid assuming that a read followed by a write is protected from races. Use a conditional UPDATE, uniqueness constraint, version column, or dialect-specific locking strategy appropriate to the invariant.
- Use explicit row or table locks only when needed. Locks can block work, increase deadlock risk, and be released only at transaction completion. Lock syntax and modes are not universally portable.

## Reduce contention

Acquire multiple resources in a consistent order, update narrow row sets, and commit promptly. Add a selective predicate and verify the rows affected. Avoid locking a large result just to protect one row. Use SKIP LOCKED, NOWAIT, lock hints, or advisory locks only when their target-specific semantics are understood.

Handle deadlocks and serialization failures using the database's documented error identifiers. If a retry is appropriate, retry the complete transaction with bounded backoff and a limit. The transaction must be safe to repeat, or use an idempotency key or another deduplication boundary. Do not retry every database exception.

## Migrations and retries

A migration runner should record completion atomically when possible and make partial failure detectable. Some engines restrict transactional DDL or commit implicitly. For such a migration, use explicit preconditions, postconditions, and recovery instructions instead of assuming rollback restored the schema.

Design data migrations to resume safely: use deterministic keys, bounded batches, and progress that can be checked. Avoid relying on a non-transactional sequence or identity value rolling back. Verify the migration's behavior with concurrent application writes if both can occur during deployment.

## Example shape

```sql
BEGIN;

UPDATE inventory
SET available_quantity = available_quantity - :quantity
WHERE product_id = :product_id
  AND available_quantity >= :quantity;

-- The application checks that exactly one row changed before recording the order.
COMMIT;
```

The bind markers and affected-row result are driver-specific. Roll back if the conditional update did not satisfy the business invariant. Test the exact transaction and row-count behavior on the selected dialect.

References: [SQLite transaction modes](https://www.sqlite.org/lang_transaction.html), [Oracle manual locking](https://docs.oracle.com/en/database/oracle/oracle-database/18/sqlrf/Manual-Data-Locking.html), and the target engine's isolation-level reference.
