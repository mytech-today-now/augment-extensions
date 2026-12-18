# Transactions, MVCC, and Locking

## Design for PostgreSQL transaction semantics

- PostgreSQL uses multiversion concurrency control (MVCC). A query normally reads a snapshot while concurrent transactions create newer row versions. Long-running transactions can retain old versions and interfere with cleanup, so keep application transactions short.
- Confirm the isolation level rather than assuming that separate statements share one snapshot. Under `READ COMMITTED`, each statement gets a new snapshot. Stronger isolation changes visibility and may cause a transaction to fail for retry.
- Put invariants in database constraints where practical. An application check followed by a separate write can race with another transaction.
- Avoid holding a transaction open while waiting for a user, network service, or lengthy computation. Acquire locks late, touch only the needed rows, and commit promptly.
- Lock related rows in a consistent order across code paths. A consistent order reduces deadlocks but does not remove the need to handle deadlock errors.
- Use `SELECT ... FOR UPDATE` only when the transaction must protect a selected row before a dependent write. `SKIP LOCKED` is suitable for some queue-claiming workflows, not for general reads that must return a complete result.
- Treat advisory locks as cooperative application-level coordination. They do not replace constraints or protect code paths that do not acquire the same lock.

## Retry only complete, safe units of work

- Handle serialization failures (`40001`) and deadlocks (`40P01`) by rolling back and retrying the complete transaction, not only the last statement. Use a bounded retry count, backoff, and telemetry.
- Make retried work idempotent or protect it with a durable idempotency key. Do not repeat external side effects inside a database retry loop unless those effects have their own deduplication strategy.
- A network failure around commit can leave the client uncertain whether the transaction committed. Resolve the outcome with an idempotency record or a read of durable state before retrying.
- Do not convert every database error into a retry. Constraint violations, authorization failures, malformed SQL, and other permanent errors need a different response.
- Record SQLSTATE and operation context for diagnosis. Do not log credentials, bound sensitive values, or full customer records.

```text
Retry boundary:
1. Begin a fresh transaction.
2. Re-read the data needed for the decision.
3. Reapply the complete database operation.
4. Commit, or roll back and retry only an explicitly transient SQLSTATE.
5. Emit external side effects after commit or through a durable outbox.
```

The exact behavior depends on isolation level, constraints, and the target major version. See [transaction isolation](../sources.md#queries-concurrency-and-maintenance) and [explicit locking](../sources.md#queries-concurrency-and-maintenance).
