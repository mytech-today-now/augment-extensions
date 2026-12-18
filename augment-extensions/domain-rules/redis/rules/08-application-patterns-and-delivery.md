# Application patterns and delivery guarantees

Pick a Redis pattern from its delivery, retention, expiry, and failure guarantees. Similar command names do not make a cache, queue, stream, or broadcast channel equivalent.

## Cache-aside

Keep the authoritative value outside Redis when the cache is disposable. Define how a miss loads data, how writes invalidate or refresh entries, how concurrent misses are bounded, and how stale data is handled. Use explicit TTL and invalidation policy. Treat Redis unavailability, eviction, and out-of-memory errors as expected paths with a product-appropriate fallback.

## Sessions and short-lived state

Scope keys to the application and session identity, avoid embedding credentials in key names, and apply a TTL consistent with the application lifecycle. Expiration does not replace authorization checks, explicit logout or revocation, or data-retention requirements. Consider what happens if Redis becomes unavailable or a session key is evicted before its TTL.

## Rate limiting

Choose the time window, identity key, allowed burst, clock boundary, and behavior during Redis failure. A sequence such as increment followed by expiry can race when sent as separate commands. Use a supported atomic primitive or a short script when the invariant requires it, and make all required keys compatible with the topology. Define whether the limiter fails open, fails closed, or uses a bounded local fallback. Test boundary times and retries.

## Lists, Streams, and Pub/Sub

- Lists can represent a sequence or simple work queue, but the application must design claiming, acknowledgement, crash recovery, ordering, and deduplication where required.
- Streams provide an append-oriented structure. Consumer groups track pending entries, and an application acknowledges processed entries. Reclaiming or replay can deliver work more than once, so processing should be idempotent. Define retention and trimming with pending entries and all consumer groups in mind.
- Pub/Sub provides live broadcast to current subscribers with at-most-once delivery. A disconnected subscriber can miss a message permanently. Use Streams or another durable mechanism when replay or at-least-once processing is required.

Do not describe a Redis data structure as a durable message queue without specifying persistence, replication, acknowledgement, retention, duplicate handling, and recovery behavior for the target topology.

The official [Streams guide](https://redis.io/docs/latest/develop/data-types/streams/) and [Pub/Sub guide](https://redis.io/docs/latest/develop/pubsub/) explain their respective delivery models.

Pub/Sub sends a live message to currently connected subscribers. This fictional `PUBLISH` can trigger subscriber behavior and is not a durable queue write.

```text
PUBLISH demo:notifications "sample event"
```
