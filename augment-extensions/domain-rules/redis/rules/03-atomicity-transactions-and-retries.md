# Atomicity, transactions, scripts, and retries

Choose the narrowest Redis mechanism that gives the required atomic boundary, and keep retries safe when the client cannot know whether a command completed.

## State the atomic boundary

Many Redis commands perform one operation on one key atomically relative to other commands on the server. This does not imply that an arbitrary sequence of commands, a client-side read-modify-write, or a multi-key workflow is atomic.

- Use a single native command when it directly expresses the invariant, such as an increment, conditional string write, set membership update, or sorted-set operation.
- `MULTI` queues commands until `EXEC`, and Redis runs the transaction's commands sequentially without another client's command in the middle. It does not provide relational rollback for every runtime error. Review all replies because later commands may still run when a queued command fails during execution.
- Use `WATCH` only for a bounded optimistic read-check-write flow. An intervening watched-key modification can abort `EXEC`; retry the whole calculation only when it is safe. Check the target server version's expiration and eviction semantics.
- Use Lua scripts or Redis Functions only when server-side conditional logic is needed. Their atomic execution blocks other server activity for the duration, so scripts must be short, bounded, deterministic for their inputs, and reviewed for load and failure behavior.
- Functions are available starting with Redis 7.0. Their registration, deployment, and persistence are operational concerns. Eval script caching and deployment differ. Confirm the exact release behavior before choosing either mechanism.

## Respect topology boundaries

Redis Cluster requires multi-key commands, transactions, scripts, or functions to satisfy the target release's key and same-slot rules. Hash tags can place a deliberate group of keys in one slot, but can also create a hot slot. Design and test the entire atomic key set against the actual topology. Do not assume standalone multi-key behavior applies to a cluster or managed product.

## Make retry decisions from command semantics

A timeout or broken connection can occur after Redis applied a write but before the client received its reply. The outcome is then ambiguous. A reconnect and automatic retry may execute an operation twice.

1. Classify each operation as read-only, naturally idempotent, conditionally idempotent, or non-idempotent.
2. Retry only errors and operations for which repeating the request is safe. Use a bounded attempt count, backoff, jitter, and an overall deadline.
3. For non-idempotent effects, use an application-level idempotency token or deduplication record only if the protocol and its expiry are designed atomically with the effect.
4. When a retry would violate an invariant, reconcile by reading authoritative state or surface an unknown outcome for the caller to resolve.
5. Treat authentication, command, wrong-type, permission, and unsupported-command errors as configuration or application failures, not transient retries.

Test conflict, disconnect, timeout, command error, retry exhaustion, and duplicate delivery. The official [transactions guide](https://redis.io/docs/latest/develop/using-commands/transactions/), [Lua scripting guide](https://redis.io/docs/latest/develop/programmability/eval-intro/), [Redis Functions guide](https://redis.io/docs/latest/develop/programmability/functions-intro/), and [client error handling](https://redis.io/docs/latest/develop/clients/error-handling/) describe the relevant server behavior.

This fictional transaction mutates its counter when executed. It is teaching material, not a request to run against a live server.

```text
MULTI
INCR demo:counter:42
EXEC
```
