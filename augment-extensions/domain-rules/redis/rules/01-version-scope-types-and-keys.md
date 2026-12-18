# Version scope, data types, and key design

Use this rule to choose Redis structures and names that match an application's access patterns without assuming that every Redis product or release exposes identical behavior.

## Establish the compatibility boundary

1. Record the server product, exact version or supported range, enabled modules, topology, and client library version.
2. Use the matching Redis Open Source documentation for every command or behavior that affects the design. The official links in [sources.md](../sources.md) were checked on 2026-12-17 and may point to rolling documentation.
3. Treat Redis Open Source, Redis Software, Redis Cloud, Valkey, and provider-managed services as distinct compatibility targets. Verify commands, protocols, ACL behavior, limits, persistence, clustering, and failure semantics against the product that will run them.
4. Do not infer server compatibility from a client library's support for a protocol or command name.

## Select the smallest useful data type

Redis strings store bytes and support values, counters, bit operations, and compact serialized payloads. Hashes store field-value pairs; sets store unique members; sorted sets associate each unique member with a score; lists represent ordered string sequences; and Streams represent append-oriented entries with IDs and consumer-group facilities. Specialized types and modules have separate availability and operational characteristics.

Choose a type from required operations, ordering, uniqueness, cardinality, query pattern, expiry behavior, memory cost, and concurrency needs. Do not store a serialized document as an opaque string when the application needs server-side field operations, and do not choose hashes or sorted sets solely from assumed memory savings. Benchmark representative data and access patterns against the target release.

Redis types do not make a general relational schema. Define application-level field names, value encodings, missing-value semantics, numeric limits, and schema versions. Validate decoded data because values may have been written by older application versions or another client.

## Design keys as a public data contract

- Use a stable namespace with a clear owner and purpose, such as `demo:catalog:item:42` or `demo:session:sample-42`.
- Define separators, tenant or account scope, case rules, identifiers, environment scope, and maximum lengths. Avoid putting passwords, bearer tokens, personal data, or unbounded user input into key names.
- Use one key per independently expiring, invalidated, or authorized value unless the type and access pattern clearly justify grouping fields.
- Define the key's Redis type, encoding, TTL policy, owning service, and cleanup strategy. Redis commands can fail with `WRONGTYPE` when different writers reuse a key with incompatible types.
- Treat serialized payload formats and key names as versioned interfaces when multiple application versions can overlap during rollout.
- In Redis Cluster, only use hash tags when related keys must participate in one same-slot operation. A broad tag can concentrate traffic and memory in one slot.

Avoid key scans as an application query model. Use a deliberate index structure when the application must find records by attributes, and account for the maintenance and consistency behavior of that index.

## Illustrative structure

This fictional example changes a Redis hash. Check that the required commands and key design fit the target product and version before adapting it.

```text
HSET demo:catalog:item:42 name "sample item" schema 1
HGET demo:catalog:item:42 name
```

## Review before adopting a feature

For each data type or command, answer:

1. Is it available in the minimum supported server version and product?
2. What are its time and memory costs at expected cardinality and payload size?
3. Does the command support the needed key count and cluster slot arrangement?
4. Can keys expire, be evicted, be restored, or be observed by replicas differently than the caller expects?
5. How will the application migrate encodings while old and new versions are running?

See the official [Redis data type overview](https://redis.io/docs/latest/develop/data-types/), [data type comparison](https://redis.io/docs/latest/develop/data-types/compare-data-types/), and [keyspace and key expiration guide](https://redis.io/docs/latest/develop/use/keyspace/).
