# 06. Replication, Sharding, and Topology

## Understand the deployment shape

Identify whether the target is a standalone server, replica set, or sharded cluster, and record member roles, read preference, write concern, FCV, and service-managed behavior. A replica set provides replicated data and elections; it is not a substitute for an independently tested backup. A sharded cluster adds routing, shard-key, balancing, and multi-shard transaction concerns.

On a replica set, the primary normally accepts writes and secondaries replicate asynchronously. Elections can interrupt writes and extend request latency. Secondary reads can be stale, and retrying after failover still requires application-level idempotency. Voting members, journaling configuration, network placement, and failure domains affect availability and durability.

## Design sharding from query and growth patterns

Choose a shard key using cardinality, distribution, write concentration, growth, and the queries that should target a subset of shards. A monotonic or low-cardinality key can create hot spots or poor distribution. Queries without useful shard-key bounds can scatter across shards. Analyze chunk movement, resharding support, uniqueness rules, and application routing before deployment.

Sharding is not a generic performance switch. It introduces operational and query complexity, and changes how indexes, unique constraints, transactions, backups, and monitoring work. Validate the exact key and topology with representative data and query load.

## Plan topology changes as migrations

For upgrades, replica-set changes, shard additions, resharding, or failover policy changes, check the supported version path and product-specific process. Test rollback or recovery limits before beginning. Measure replication lag and user-visible errors during representative failure scenarios. On Atlas, follow its current cluster-version and topology controls; do not assume every Server command or option is available.

References: [replication fundamentals](../sources.md), [replica-set members](../sources.md), [sharding](../sources.md), [transactions](../sources.md), and [MongoDB versions in Atlas](../sources.md).
