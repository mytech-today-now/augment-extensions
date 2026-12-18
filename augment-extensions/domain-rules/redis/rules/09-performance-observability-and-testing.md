# Performance, observability, and testing

Measure the workload and the deployment before changing Redis data structures, client settings, server limits, or topology.

## Measure representative behavior

- Track command latency distributions, timeouts, throughput, connection and pool saturation, rejected commands, eviction, cache hit rate, keyspace size, memory use, replication lag, persistence state, and failover events where supported.
- Correlate Redis measurements with application deadlines, queue depth, retries, source-of-truth latency, and request outcomes.
- Use bounded diagnostic commands and product-supported dashboards. Avoid full-keyspace commands or unbounded payload retrieval on a busy production service.
- Measure realistic key counts, key lengths, payload sizes, cardinality, expiration churn, and concurrent clients. Include allocator and client buffer overhead, not just serialized value size.
- Benchmark command shape and pipeline sizes under representative latency. Pipelining reduces round trips but increases outstanding work and response buffering; use explicit bounds.
- Review slow command and latency diagnostics using the target version's supported facilities and access controls. Treat diagnostics as potentially sensitive.

Avoid tuning isolated configuration values from generic benchmarks. Confirm the workload, server release, topology, deployment limits, and rollback path first.

## Test each layer honestly

1. **Unit tests:** Verify application key construction, serialization, expiry choices, error mapping, retry classification, and idempotency logic. A mock does not prove Redis command or topology semantics.
2. **Integration tests:** Use an approved disposable Redis environment at the minimum and current supported server versions. Test real commands, TTL behavior, ACL permissions, transaction conflicts, serialization migration, and client error handling.
3. **Topology tests:** When the project deploys Sentinel or Cluster, test routing, stale reads, failover, redirects, cross-slot errors, and recovery against a disposable topology that represents supported behavior.
4. **Recovery tests:** Restore an approved backup to isolation and verify data age, application compatibility, recovery objectives, and operational steps.
5. **Production verification:** Observe only through approved read-only diagnostics and change processes. Do not infer production safety from local mocks or a single-node development server.

Keep test fixtures synthetic. Do not point integration tests at production or shared developer Redis instances. Record exact server and client versions, topology, commands tested, and any behavior not verified.

The [Redis client error guide](https://redis.io/docs/latest/develop/clients/error-handling/), [memory optimization guide](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/memory-optimization/), and [client handling guide](https://redis.io/docs/latest/develop/reference/clients/) provide release-specific operational details.

These read-only commands are examples for an approved diagnostic identity. Confirm command permissions and output sensitivity before using them.

```text
INFO memory
SLOWLOG GET 5
```
