# Clients, connections, and timeouts

Keep Redis client behavior bounded, version-aware, and compatible with the consuming library. This rule describes design questions, not a preferred client or configuration.

## Own the client lifecycle

- Create and close clients at an application lifecycle boundary, such as process startup and shutdown, rather than opening a new socket for every command.
- Use the client's documented pool or multiplexing model. These models differ: a pooled connection may be checked out exclusively, while a multiplexed connection can coordinate multiple concurrent requests.
- Size connection capacity from measured concurrency, server limits, worker count, and all application instances. A per-process pool limit multiplied across replicas can exceed the server's available connection budget.
- Define behavior for pool exhaustion and connection establishment failure. Bound waiting time and surface saturation instead of allowing unbounded request queues.
- Use dedicated connections for Pub/Sub or other modes that change the protocol state of a connection when the client library requires it. Do not issue ordinary commands on a subscription connection unless the client documents that behavior.
- Recreate or refresh connections after authentication, routing, failover, or network changes according to the client's documented lifecycle.

## Set end-to-end time budgets

Set connect, command, pool-acquisition, retry, and application request deadlines as a coherent budget. Account for queueing and backoff inside the caller's total deadline. A server idle timeout is not a substitute for client command timeouts, and some connection modes such as Pub/Sub have different idle behavior.

Avoid giant commands, unbounded blocking reads, or unbounded pipelines. Bound response size, batch size, blocking duration, and concurrency. Review the deployed server's client buffer and connection behavior before tuning server-side limits.

## Handle loss and recovery

Classify connection errors, timeouts, authentication failures, command errors, and resource errors separately. Reset broken connections as recommended by the client. Reconnect with bounded backoff and jitter, and avoid reconnect storms when many application instances lose service together.

After reconnect or failover, assume the prior in-flight write might have completed unless the protocol proves otherwise. Apply the retry rules in [atomicity, transactions, and retries](03-atomicity-transactions-and-retries.md). Preserve enough observability to distinguish Redis unavailability, client pool exhaustion, and server-side command rejection.

Consult the official [connection pool and multiplexing guide](https://redis.io/docs/latest/develop/clients/pools-and-muxing/), [client handling guide](https://redis.io/docs/latest/develop/reference/clients/), and [error handling guide](https://redis.io/docs/latest/develop/clients/error-handling/). Client-specific defaults and APIs are outside this project-agnostic module.

The lifecycle is intentionally shown as pseudocode. Use the selected client's documented API and configure concrete bounds from measured workload and caller deadlines.

```text
create_client_once_at_process_startup()
use_documented_pool_or_multiplexer_with_bounded_wait()
close_client_during_graceful_shutdown()
```
