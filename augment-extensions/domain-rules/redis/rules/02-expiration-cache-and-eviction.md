# Expiration, cache behavior, and eviction

Use expiration and eviction as explicit data-lifecycle policies. A key's TTL, cache freshness, and memory pressure are related but separate concerns.

## Define expiration semantics

- State whether a key is permanent, time-limited, or refreshed by specific reads or writes. Redis expiration is attached to keys; field-level expiration is version-specific and must be checked against the deployed release.
- Prefer a write that sets the value and its TTL together, such as the documented `SET` expiry options, so a crash between separate commands cannot leave an unintended permanent key.
- Verify how each replacement or mutation command affects an existing TTL. Do not assume that updating a value preserves or resets its expiry. Use explicit options only when supported by the target version.
- Use expiration APIs at the precision and boundary required by the application. Treat expiration as asynchronous lifecycle behavior with finite resolution, not a precise scheduler.
- Distinguish an absent key from an empty value and define what the application does when a TTL expires between related reads.

Redis stores expiration information with keys and the remaining time passes while the server is stopped. Expiration is not equivalent to a durable job scheduler, lease protocol, or exact deadline. For correctness-critical ownership or authorization, define clock, renewal, fencing, and failure behavior explicitly.

## Treat cache consistency as an application contract

Document the source of truth, cache key, maximum acceptable staleness, invalidation trigger, refresh strategy, and behavior when Redis is unavailable. A TTL bounds how long a value remains if it is not otherwise removed. It does not prove that a value was fresh when read or that an update invalidated every related key.

For cache-aside reads, define whether a miss loads from the source, whether concurrent misses may duplicate work, and what happens if the source or Redis write fails. Use versioned or scoped keys where that simplifies invalidation, while bounding stale entries and memory. Never make a critical business record exist only in an evictable cache unless that loss is an explicit product decision.

## Configure memory and eviction for the data's role

- Measure realistic key counts, value sizes, allocator overhead, replication buffers, persistence buffers, client buffers, and peak load before selecting a memory limit.
- Choose an eviction policy that matches the value being lost. `allkeys-*` candidates include keys regardless of TTL; `volatile-*` candidates require an expiry; `noeviction` rejects writes when memory cannot be reclaimed. Exact policies and version additions vary by release.
- Do not assume a `volatile-*` policy can reclaim memory when no eligible expiring keys exist.
- If Redis is shared by cache and non-cache workloads, isolate policies and capacity where practical. A cache eviction rule can otherwise remove state another workflow treats as durable.
- Leave operational headroom for buffers and process memory. `maxmemory` is not a promise that every byte of process or host memory is capped at exactly that value.
- Define the application response to eviction and out-of-memory errors. Decide whether to fail, degrade, reload from an authoritative source, or reject work.

Use the official [key expiration guide](https://redis.io/docs/latest/develop/use/keyspace/), [eviction policies](https://redis.io/docs/latest/develop/reference/eviction/), and [memory optimization guide](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/memory-optimization/) for version-specific details.

For an existing fictional cache key, these inspection commands do not change its value:

```text
GET demo:catalog:item:42
TTL demo:catalog:item:42
```
