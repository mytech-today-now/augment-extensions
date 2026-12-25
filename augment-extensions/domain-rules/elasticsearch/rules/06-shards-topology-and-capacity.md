# Shards, topology, and capacity

## Size the index design for a measured workload

Each index has primary shards, and replicas add shard copies for availability and search capacity. Shard layout affects routing, parallelism, heap and file-handle overhead, disk use, recovery time, and query fan-out. Estimate data volume, document size, ingest rate, retention, query patterns, availability needs, and growth before creating an index. There is no universal shard count or size suitable for every cluster.

Primary shard count is part of index design. Review supported split, shrink, clone, and reindex options for the exact version before assuming a shard change can be made in place. For a major change to the data layout, a new index plus a controlled reindex or rebuild may be the safer migration boundary.

Replicas are not backups. Replication can improve resilience to some node failures and may add search capacity, but it does not protect against application deletion, bad updates, or operator error. Back up and restore through a tested snapshot process.

## Make routing and allocation deliberate

Custom routing can reduce the shards touched by a request when the routing value is known and well distributed. It can also create hot shards, skew storage, complicate recovery, and make documents unavailable if a query omits the required routing. Measure the distribution and review every read and write path before enabling custom routing.

Use allocation awareness, roles, and tiers only when the topology and product support them and the operational owner can monitor the effect. Check shard allocation explanations and cluster health when placement is unexpected. Do not treat index or backing-index name patterns as an allocation policy.

## Measure capacity with representative traffic

Track storage and disk watermarks, shard counts and distribution, heap and filesystem cache pressure, indexing and search queues, rejections, merge and refresh activity, query fan-out, and recovery time. Compare these signals with application latency and throughput. Add capacity or change index design based on measured bottlenecks rather than a single shard-size target.

Test index creation, rollover, recovery, rebalance, and failure conditions in a representative non-production environment. A healthy cluster status at one point does not show that the system will meet recovery objectives during a node or availability-zone failure.
