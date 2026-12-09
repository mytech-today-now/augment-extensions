# Concurrency, performance, and observability

## Make concurrency an explicit design choice

Start with synchronous code unless overlapping work or parallel execution is a measured requirement. State which execution model the application uses: threads, fibers, Ractors, an async library, multiple processes, or a combination. Their scheduling, cancellation, and sharing behavior are not interchangeable.

Ruby Thread instances share ordinary process memory. Protect shared mutable state with a small critical section and a Mutex, or pass work through a thread-safe Queue. Prefer message passing to several threads mutating the same collection. Do not assume a particular thread scheduling order.

```ruby
require "thread"

results = Thread::Queue.new
worker = Thread.new { results << "finished" }
result = results.pop
worker.value
```

This small example uses a queue to transfer a result and retrieves the worker outcome. Real work also needs an explicit shutdown, cancellation, and timeout policy.

Join or retrieve the result of every worker whose completion matters. Thread#value propagates an unhandled worker exception to the caller. Decide how the program shuts workers down, reports failures, and responds to cancellation. Avoid Thread.kill, Thread#raise, asynchronous interruption, and sleep-based coordination unless the design specifically requires and tests them.

The Global VM Lock behavior described for CRuby is implementation-specific and has changed over time. Do not rely on it for correctness or assume that a thread will provide CPU parallelism on every implementation. Use threads for concurrency when the workload and runtime benefit, and benchmark the real system.

Ractors use object isolation and message passing, but have stricter sharing and transfer rules than threads. Their APIs and maturity are version-sensitive. Use them only when the target Ruby version and dependencies support the design, and test their isolation boundaries. Threads inside one Ractor still need normal synchronization when they share mutable state.

## Define ownership, cancellation, and timeouts

For concurrent work, identify who owns each mutable object and resource. Decide what happens when a worker fails, the caller stops waiting, or a request is cancelled. Make joins and waits bounded when the surrounding system requires a deadline. Ensure file handles, locks, subprocesses, and temporary data are released on every path.

Do not hold a mutex while performing unrelated network or disk work. Keep the protected region narrow and avoid calling unknown callbacks while holding a lock. Document lock ordering if more than one lock is needed.

## Measure before optimizing

Establish a representative workload and profile before changing an algorithm or adding a cache. Measure end-to-end latency, allocations, memory, and throughput as appropriate. Compare the same workload and runtime before and after the change.

Prefer clear algorithms, bounded work, and data structures that fit the access pattern. Avoid repeated full scans or unbounded accumulation in hot paths. Do not introduce memoization, object pooling, or custom concurrency because it sounds faster; include invalidation, memory, and operational costs in the review.

Record useful performance assumptions and validate them after Ruby or dependency upgrades. Microbenchmarks can guide investigation but do not replace production-like measurement.

## Make diagnostics useful and private

Log structured event names, safe identifiers, duration, and outcome when the application supports them. Use the repository's logger and tracing conventions. Avoid logging raw secrets, authorization headers, cookies, complete request bodies, sensitive file contents, or user-provided strings without a clear privacy review.

Keep metrics bounded in cardinality. Do not use arbitrary user values as metric labels. Make errors and retry behavior observable without logging the same failure at every layer. A caller or operator should be able to distinguish a permanent validation error from a retryable dependency failure.

## Review checklist

- Is the concurrency model needed and supported on every target runtime?
- Is mutable state synchronized or owned by one worker?
- Are worker errors, shutdown, cancellation, and resource cleanup explicit?
- Is optimization supported by a reproducible measurement?
- Do logs and metrics help diagnose failures without exposing sensitive data?
