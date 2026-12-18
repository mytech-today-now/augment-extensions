# Data lifecycle review checklist

Use this checklist during design review. It contains no server commands.

## Data contract

- [ ] Identify the owning service, Redis product, server version, client version, and topology.
- [ ] Name the Redis key type, key prefix, value encoding, schema version, and maximum payload size.
- [ ] State whether the data is disposable cache, derived state, coordination state, stream work, or authoritative state.
- [ ] Identify which values may contain sensitive data and where logs, diagnostics, replicas, and backups may expose them.

## Lifecycle and failure

- [ ] Record TTL and freshness policy, invalidation path, eviction consequences, and behavior when Redis is unavailable.
- [ ] Classify write operations for retry safety and define ambiguous timeout behavior.
- [ ] Document required persistence, backup, restore, replication, failover, and data-loss objectives.
- [ ] Identify cluster slot requirements, stale-read tolerance, and client redirect support where relevant.

## Verification

- [ ] Test command and version compatibility with disposable fixtures.
- [ ] Test expiry, eviction or memory errors, duplicate delivery, reconnect, and recovery paths that apply.
- [ ] Record which behavior was tested, on which product and version, and which operational behavior remains unverified.
