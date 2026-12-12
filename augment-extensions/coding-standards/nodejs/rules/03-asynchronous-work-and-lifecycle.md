# 3. Asynchronous work and lifecycle

## Make asynchronous ownership visible

- Return or await promises so the caller can observe completion and failure. Do not start background work by discarding its promise unless an explicit owner handles rejection and shutdown.
- Keep each operation's success, failure, cancellation, and timeout behavior explicit. Use `Promise.all` when all tasks must succeed, and use settled results when partial outcomes are valid.
- Pass cancellation through the work that owns it. Stop timers, listeners, streams, requests, and subprocesses when their caller ends or a newer operation replaces them.
- Avoid fire-and-forget work in request handlers and commands. If a task must outlive the request, give it a durable owner, bounded queue, retry policy, and shutdown behavior.

```js
async function loadRecord(loadFromStore, recordId) {
  return loadFromStore(recordId);
}

const record = await loadRecord(loadFromStore, recordId);
```

Returning the promise lets the caller observe completion or rejection and decide how it fits the caller's lifecycle.

## Understand the event loop

Node.js runs JavaScript callbacks on an event loop. An `async` function does not make synchronous CPU work non-blocking. Keep request callbacks and event listeners bounded; large parsing, compression, regular-expression work, or loops can delay unrelated I/O.

- Bound input size and per-callback work. Process large data incrementally or use a stream with backpressure.
- Move genuinely CPU-bound work to worker threads or a separate process only after measuring its cost and defining cancellation, result, and resource limits.
- Do not depend on incidental ordering among timers, promise jobs, I/O callbacks, `process.nextTick()`, and `setImmediate()` unless the contract and target runtime explicitly require it.
- Treat timers as scheduling requests, not precise deadlines. Enforce business deadlines using explicit time checks and cancellation.

## Use events with explicit error handling

- Assign each `EventEmitter` and listener a clear owner. Remove listeners when that owner is disposed.
- Handle an emitter's `error` event when the emitter can produce one. An unhandled `error` event may terminate the process.
- An event emitter does not wait for an async listener's returned promise. Catch its rejection inside the listener or route the work through an explicit async queue.
- Avoid duplicate listeners and global process listeners. If a process-level listener is necessary, install it once and remove it when a test or worker scope ends.
- Prefer async iteration or `pipeline()` for stream consumption where it makes completion and errors easier to reason about.

## Respect stream backpressure

- Prefer streams for large or unbounded input. Read the stream contract and preserve backpressure rather than accumulating every chunk in memory.
- Use `pipeline()` or the promise-based pipeline where supported by the project baseline so errors and teardown propagate across the chain.
- Set size limits and an explicit encoding at text boundaries. Buffers contain bytes, not characters; decode incrementally when multibyte input may cross chunk boundaries.
- Close or destroy streams through their owning lifecycle. Do not add independent `data`, `end`, and `error` handlers that can disagree about completion.

## Review checklist

- Is every promise awaited, returned, or explicitly observed?
- Can cancellation or shutdown release each resource?
- Is CPU and memory use bounded for large or adversarial input?
- Are event-emitter errors and async listener rejections handled?
- Does a stream pipeline preserve backpressure and close on failure?
