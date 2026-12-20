# MongoDB Official Sources

Checked on 2026-12-19. The MongoDB Server Manual lists the 9.0 series as the current stable series and 9.0.10, dated 2026-12-16, as the latest patch in that series. Core Server guidance below uses the current 9.0 documentation unless a page gives a specific version boundary. Consult the version selector and release notes for the deployed Server version and FCV before applying version-sensitive behavior.

Atlas is documented separately. Feature, backup, and version availability can depend on Atlas edition, cluster tier, region, and release option. Atlas behavior is not an assumption about self-managed Server. Amazon DocumentDB and Azure Cosmos DB for MongoDB are examples of separately implemented products with their own MongoDB API compatibility limits. Their vendor documentation is included to demonstrate the compatibility boundary, not to recommend a provider.

## MongoDB Server

- [MongoDB Server release notes](https://www.mongodb.com/docs/manual/release-notes/): current stable series and links to version-specific release notes.
- [MongoDB 9.0 release notes](https://www.mongodb.com/docs/manual/release-notes/9.0/): 9.0 patch history and version-specific changes.
- [MongoDB versions and upgrade paths](https://www.mongodb.com/docs/mongodb-versions/): release numbering, compatibility, and upgrade paths.
- [BSON types](https://www.mongodb.com/docs/manual/reference/bson-types/): supported BSON types and their semantics.
- [MongoDB limits and thresholds](https://www.mongodb.com/docs/manual/reference/limits/): document size, nesting, and other server limits.
- [Designing your schema](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/): workload-first schema design.
- [Embedded data](https://www.mongodb.com/docs/manual/data-modeling/embedding/): embedding, read patterns, and atomic updates.
- [Referenced data](https://www.mongodb.com/docs/manual/data-modeling/referencing/): relationships that benefit from references.
- [Schema validation](https://www.mongodb.com/docs/manual/core/schema-validation/): JSON Schema validators, validation actions, and behavior.
- [Validation levels](https://www.mongodb.com/docs/manual/core/schema-validation/specify-validation-level/): `strict`, `moderate`, and the 9.0 `constraint` level.
- [Query documents](https://www.mongodb.com/docs/manual/tutorial/query-documents/): query filters and matching behavior.
- [Aggregation pipeline optimization](https://www.mongodb.com/docs/manual/core/aggregation-pipeline-optimization/): pipeline optimization, which can vary by release.
- [Index types](https://www.mongodb.com/docs/manual/core/indexes/index-types/): index types and capabilities.
- [Compound indexes](https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/): prefix support, field order, and compound-index behavior.
- [Explain slow queries](https://www.mongodb.com/docs/manual/tutorial/explain-slow-queries/): query plans, execution statistics, and profiler cautions.
- [Explain results](https://www.mongodb.com/docs/manual/reference/explain-results/): explain output and execution metrics.
- [Atomicity and transactions](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/): single-document atomicity and multi-document transactions.
- [Transactions](https://www.mongodb.com/docs/manual/core/transactions/): transaction semantics, read and write concerns, and topology.
- [Transaction production considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/): runtime, resource, and compatibility limits.
- [Transactions in applications](https://www.mongodb.com/docs/manual/core/transactions-in-applications/): transaction retry behavior and driver API guidance.
- [Read concern](https://www.mongodb.com/docs/manual/reference/read-concern/): read consistency levels and requirements.
- [Write concern](https://www.mongodb.com/docs/manual/reference/write-concern/): write acknowledgment and durability semantics.
- [Retryable writes](https://www.mongodb.com/docs/manual/core/retryable-writes/): retryable operations and version or topology requirements.
- [Retryable reads](https://www.mongodb.com/docs/manual/core/retryable-reads/): driver retry behavior and limits.
- [Security checklist for self-managed deployments](https://www.mongodb.com/docs/manual/administration/security-checklist/): authentication, authorization, network boundaries, TLS, and data protection.
- [Authentication](https://www.mongodb.com/docs/manual/core/authentication/): authentication mechanisms and version notes.
- [Connection pool overview](https://www.mongodb.com/docs/manual/administration/connection-pool-overview/): driver pools, timeouts, and connection behavior.
- [Replication fundamentals](https://www.mongodb.com/docs/manual/replication/): replica-set behavior and availability.
- [Sharding](https://www.mongodb.com/docs/manual/sharding/): sharded-cluster concepts, routing, and operational constraints.
- [Self-managed backup methods](https://www.mongodb.com/docs/manual/core/backups/): backup and restore trade-offs for self-managed deployments.
- [MongoDB Database Tools backup and restore](https://www.mongodb.com/docs/manual/tutorial/backup-and-restore-tools/): dump and restore tool behavior and limits.
- [Slow-query troubleshooting](https://www.mongodb.com/docs/manual/troubleshooting/slow-queries-in-production/): diagnostics and evidence for performance issues.

## MongoDB Atlas

- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/): Atlas service and its separately managed capabilities.
- [MongoDB versions in Atlas](https://www.mongodb.com/docs/atlas/atlas-versions/): version selection, automatic upgrades, and cluster availability.
- [Atlas backup and restore](https://www.mongodb.com/docs/atlas/backup-restore-cluster/): backup features and tier-specific availability.
- [Atlas Search](https://www.mongodb.com/docs/atlas/atlas-search/): Atlas Search feature scope and operation.

## Examples of other compatible products

- [Amazon DocumentDB compatibility with MongoDB](https://docs.aws.amazon.com/documentdb/latest/devguide/compatibility.html): AWS compatibility matrix and functional differences.
- [Amazon DocumentDB supported MongoDB APIs](https://docs.aws.amazon.com/documentdb/latest/devguide/mongo-apis.html): AWS-supported API operations and types.
- [Azure Cosmos DB for MongoDB limits](https://learn.microsoft.com/azure/cosmos-db/concepts-limits): Microsoft product-specific MongoDB feature and service limits.
- [Compare Azure Cosmos DB for MongoDB with MongoDB Atlas](https://learn.microsoft.com/azure/cosmos-db/mongodb/compare-mongodb-atlas): Microsoft-published feature comparison.
