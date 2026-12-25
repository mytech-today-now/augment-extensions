# Indexing, bulk operations, and concurrency

## Design writes for replay and partial failure

Choose between `create`, `index`, and `update` according to the intended conflict behavior. A deterministic document ID can make replacement and reconciliation easier, but reapplying a script or increment is not automatically idempotent. Define how duplicate events, stale events, retries, and out-of-order delivery are handled.

Use the Bulk API to amortize request overhead when the workload benefits. Send valid newline-delimited JSON with one action line and a source line where required. Tune batch size and concurrency through measurements of request bytes, latency, rejections, memory, and recovery behavior. Do not assume one batch size or number of concurrent writers fits every cluster.

Inspect the top-level bulk response and every item result. A bulk request can partially succeed. Route permanent mapping or validation failures for correction or quarantine; retry only the failed actions that are safe to repeat. Keep enough context to reconcile a partial batch without logging secrets or unnecessary source data.

## Handle retries and ambiguous outcomes

Classify failures. A `429` or a known transient server condition may justify a bounded retry with exponential backoff and jitter. A mapping error or authorization failure requires correction, not retry. Cap retry attempts and total waiting time so overload does not create a retry storm.

A client timeout or connection loss does not prove that Elasticsearch did not process the request. Before retrying, consider whether the write can be repeated safely, whether it can create duplicates or overwrite newer data, and how the application will discover the result. Use deterministic IDs, operation keys, reconciliation reads, or an explicit idempotency design where appropriate. Do not blindly retry non-idempotent updates.

## Protect concurrent updates

When a write must apply only to the version that was read, use optimistic concurrency control with the returned sequence number and primary term, where enabled by the index. Handle a version conflict as a decision point: reload and merge, reject the edit, or apply a documented conflict policy. Do not treat a conflict as a transport error.

`retry_on_conflict` may be appropriate for a narrowly defined scripted update, but it reruns update work and does not make arbitrary scripts idempotent. Test the exact operation and concurrent-write semantics before choosing it.

## Understand search visibility

Index, update, delete, and bulk operations are not necessarily visible to search when the write response returns. Use the default refresh behavior unless immediate visibility is a requirement. `refresh=wait_for` waits for a refresh without forcing one at the start; `refresh=true` forces a refresh and can reduce indexing and search efficiency. Batch writes rather than refreshing each document.

Choose a visibility requirement explicitly for read-after-write workflows and verify it for the target deployment. Elastic Stack and Serverless refresh defaults can differ. Avoid copying a default interval or refresh policy between deployment types without checking current documentation.
