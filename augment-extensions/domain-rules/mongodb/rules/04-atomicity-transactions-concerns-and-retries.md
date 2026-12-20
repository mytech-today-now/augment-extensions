# 04. Atomicity, Transactions, Concerns, and Retries

## Use the narrowest correct atomic boundary

An update to one document is atomic, including changes to multiple fields in that document. Put concurrency preconditions in the update filter, such as an expected status or version, and check the matched or modified result. This can implement a compare-and-set operation without a read-then-write race.

A multi-document write operation does not make the whole set of changes atomic. Other operations can interleave between document updates. Use a transaction only when a multi-document invariant needs an all-or-nothing boundary and the deployed topology supports it. Prefer a document shape and conditional write when that safely meets the invariant.

## Treat transactions as a bounded resource

MongoDB multi-document transactions require a replica set or sharded cluster, a supported Server and FCV, and a compatible driver. They are not available on a standalone deployment. Keep a transaction short, limit the documents and work it touches, and account for contention, retries, cache pressure, and topology behavior. Do not perform network calls, send messages, or make other irreversible external changes inside a callback that can be retried.

Driver transaction helpers can retry the whole transaction after transient errors and retry commit after an unknown commit result. A transaction callback may therefore run more than once. If using a lower-level API, follow that driver's documented labels and retry rules. Do not implement a blanket retry for every error or assume a client timeout means the transaction did not commit.

## Choose read and write guarantees intentionally

Read concern controls the consistency of a read; write concern controls the acknowledgment requested for a write. Read preference chooses eligible members and can trade freshness for distribution. These are different settings and do not create the same guarantee. Defaults vary by operation, deployment, and configuration. Read the effective defaults for the actual Server or managed product before relying on them.

`majority` describes acknowledgment or visibility relative to a majority of voting members, subject to topology and journal configuration. `local` reads can observe data that is later rolled back. Secondary reads can be stale. Stronger read concerns and wider acknowledgment can affect latency and availability. Select concerns from the data-loss and consistency requirement, then test elections and partial failures.

## Make retries safe

Retryable reads and writes cover specific operations and conditions. They do not guarantee exactly-once business effects across application retries, process restarts, user resubmission, or timeouts with an unknown outcome. Use idempotency keys, unique constraints, conditional updates, or durable operation records where duplicate business effects are unacceptable. Keep retry limits and total deadlines bounded.

References: [atomicity](../sources.md), [transactions](../sources.md), [transaction deployment limits](../sources.md), [transaction retry behavior](../sources.md), [read concern](../sources.md), [write concern](../sources.md), [retryable writes](../sources.md), and [retryable reads](../sources.md).
