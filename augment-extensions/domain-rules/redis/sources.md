# Official Redis sources

Checked on 2026-12-17 against official Redis documentation. Most links use a rolling `latest` path. Match version-sensitive claims to the deployed Redis Open Source release. These sources do not establish third-party product compatibility.

## Data types, keyspace, and memory

- [Redis data types](https://redis.io/docs/latest/develop/data-types/): overview of Redis Open Source data structures.
- [Compare data types](https://redis.io/docs/latest/develop/data-types/compare-data-types/): structure and trade-offs of common Redis types.
- [Keys and values](https://redis.io/docs/latest/develop/use/keyspace/): keyspace behavior and expiration.
- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/): `maxmemory` and eviction policies.
- [Memory optimization](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/memory-optimization/): memory representations and workload trade-offs.

## Atomicity, clients, and application patterns

- [Transactions](https://redis.io/docs/latest/develop/using-commands/transactions/): `MULTI`, `EXEC`, `DISCARD`, and `WATCH` semantics.
- [Scripting with Lua](https://redis.io/docs/latest/develop/programmability/eval-intro/): script execution and atomicity.
- [Redis Functions](https://redis.io/docs/latest/develop/programmability/functions-intro/): Redis 7.0 and later function model and execution.
- [Connection pools and multiplexing](https://redis.io/docs/latest/develop/clients/pools-and-muxing/): client connection approaches.
- [Redis client handling](https://redis.io/docs/latest/develop/reference/clients/): client connections, timeouts, and client limits.
- [Client error handling](https://redis.io/docs/latest/develop/clients/error-handling/): error types and handling approaches.
- [Redis Streams](https://redis.io/docs/latest/develop/data-types/streams/): streams, consumer groups, pending entries, and acknowledgements.
- [Redis Pub/Sub](https://redis.io/docs/latest/develop/pubsub/): publish and subscribe delivery semantics.

## Security, persistence, and topology

- [Redis security](https://redis.io/docs/latest/manual/security/): network exposure, protected mode, authentication, and TLS.
- [Access Control Lists](https://redis.io/docs/latest/operate/oss_and_stack/management/security/acl/): command, key, and channel permissions.
- [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/): RDB, AOF, fsync, and recovery behavior.
- [Redis replication](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/): replication and acknowledgement limitations.
- [Redis Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/): high availability for non-clustered Redis.
- [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/): slots, routing, redirects, and multi-key constraints.

These links support Redis Open Source guidance only. They do not establish the compatibility or service limits of third-party products.
