# 07. Backups, Recovery, and Migration

## Match backup method to recovery objectives

Define recovery point and recovery time objectives, retention, encryption, access separation, and regional failure assumptions. Confirm what data, users, roles, indexes, cluster metadata, and configuration a chosen backup captures. Sharded-cluster consistency needs a method designed for the topology.

For self-managed deployments, `mongodump` and `mongorestore` are useful for small deployments and logical transfer, but they do not provide continuous point-in-time recovery by themselves. Filesystem snapshots and managed backup tools have different consistency, scale, and operational constraints. Do not copy data files from a running deployment unless the documented backup procedure guarantees a consistent snapshot.

Atlas backup capabilities and retention depend on edition, tier, policy, and current service availability. Verify the Atlas feature page and actual cluster configuration. A backup option displayed in one tier is not a guarantee for every Atlas cluster or compatible product.

## Prove restoration, not just backup creation

Restore into a controlled isolated environment on a compatible version. Verify document counts, representative BSON types, indexes, validators, application access, and dependent services. Record the restore time, data point, validation results, missing configuration, and any manual steps. Schedule exercises that match the stated recovery objective. A successful backup job alone does not prove recoverability.

## Plan migrations and upgrades

Check version compatibility, FCV transitions, driver compatibility, feature deprecations, index behavior, and product-specific restrictions before a major upgrade or provider migration. Inventory query operators, validators, indexes, transaction patterns, change streams, authentication, sharding assumptions, and operational tools. Compare that inventory with the target product's compatibility matrix.

Use staging or an isolated fixture to rehearse data movement, application cutover, validation, and recovery. Keep reads and writes consistent during the migration, define an observable completion criterion, and document when rollback is no longer safe. Do not infer compatibility from a shared wire protocol or a successful connection.

References: [self-managed backup methods](../sources.md), [Database Tools](../sources.md), [Atlas backup and restore](../sources.md), [version upgrade paths](../sources.md), and [compatible-product documentation](../sources.md).
