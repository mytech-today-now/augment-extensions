# Persistence, backups, and recovery

Define data-loss and recovery objectives before choosing Redis persistence, replication, backup, or failover settings. These mechanisms provide different guarantees.

## Decide whether the data must survive

First classify each dataset as disposable cache, rebuildable derived state, recoverable application state, or authoritative business data. Document acceptable loss, recovery time, retention, and who owns restoration. If losing the dataset is unacceptable, verify that Redis and its deployment are appropriate as part of the complete system design.

## Understand persistence choices

Redis Open Source supports RDB snapshots and append-only file (AOF) persistence, with release-specific behavior and configuration. RDB records a point-in-time dataset and can lose writes made after that snapshot. AOF records write operations and has durability behavior influenced by its fsync policy. With `appendfsync everysec`, the documented trade-off can include losing roughly the most recent second of writes after a failure. This is not a universal recovery guarantee.

For the target version and deployment:

- Confirm whether RDB, AOF, both, or neither is active and where the files are stored.
- Include disk capacity, write load, rewrite behavior, memory copy-on-write effects, startup time, and persistence errors in capacity planning.
- Verify how the product handles persistence configuration, storage durability, upgrades, and failure recovery.
- Monitor snapshot and AOF rewrite status, filesystem capacity, persistence failures, and restore duration.

Do not infer durability from a successful write reply, persistence enabled in a config file, or a healthy replica. Define the exact failure model and acknowledgement semantics required by the application.

## Back up and restore deliberately

Use supported backup procedures for the deployed Redis product. Keep recovery copies outside the failure domain where required, protect them with least privilege and encryption, and record retention and deletion policies. A copied file is not a validated backup until the team has restored it using the supported procedure and checked application invariants.

Test restoration to an isolated environment, including expected data age, key encoding compatibility, ACL and configuration dependencies, application startup, and time to service. Keep destructive restore procedures out of routine application commands and static examples.

## Do not equate replication with durable acknowledgement

Redis replication is normally asynchronous. Replicas can lag, and acknowledged writes can be lost during some failures or failovers. `WAIT` can request acknowledgements from replicas and reduce some loss windows, but Redis documentation explicitly states it does not make the system strongly consistent or guarantee that every acknowledged write survives failover.

Specify which replica a read may use and whether stale results are acceptable. Treat Sentinel and Cluster as availability and failover mechanisms with their own trade-offs, not as a substitute for persistence, backups, restore testing, or application-level recovery.

Use the official [persistence guide](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) and [replication guide](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/) for the target release and product.

This configuration fragment is illustrative and changes server persistence behavior if applied. Review it against the exact release, storage, and recovery objective first.

```text
appendonly yes
appendfsync everysec
```
