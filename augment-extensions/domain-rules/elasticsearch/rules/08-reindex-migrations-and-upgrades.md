# Reindexing, migrations, and upgrades

## Treat a cluster upgrade as an irreversible operational change

Check the official upgrade path, source and target versions, compatibility requirements, known issues, deprecated APIs, plugins, clients, and platform matrix. Review the cluster and index states before beginning. Take and validate an appropriate snapshot, test the procedure in a representative environment, and confirm that operators can complete the planned upgrade window.

Elasticsearch does not support an in-place downgrade. A mixed-version cluster is a temporary upgrade state, not a steady operating mode. Provider-managed deployments may use a separate automated procedure. Follow the procedure for the actual deployment and do not substitute this module for an approved change plan.

## Reindex into a prepared destination

Reindex when a mapping, analyzer, document transformation, or index layout requires documents to be indexed again. Create the destination index or data stream and configure its mappings, settings, templates, and lifecycle first. The Reindex API copies documents; it does not copy the source index's settings or associated template. The source must retain `_source` for the operation.

Start with a filtered or representative test set when practical. Check source selection, destination permissions, routing, ingest pipelines, version conflicts, task status, failures, and expected document counts. Treat a partial reindex as incomplete until every failure is explained and reconciled. Avoid overwriting a populated destination without an explicit conflict and recovery policy.

## Coordinate cutover and rollback

Use stable aliases or another documented indirection so readers and writers can move to the destination in a controlled way. Decide how writes arriving during reindex are captured: pause writes, dual-write with reconciliation, replay from an authoritative log, or use another tested method. A copied document count alone does not prove that the new index contains the latest updates.

Before cutover, validate representative documents, mappings, searches, aggregations, permissions, freshness, and performance. Define the atomic alias change and the verification steps. Keep the old index until the acceptance checks pass and the rollback window closes. A rollback plan must account for writes made after cutover; switching an alias back without reconciling those writes can lose data.

Do not delete the source index as part of a sample or an unreviewed migration request. Confirm ownership, retention requirements, snapshot status, and the recovery procedure before any destructive cleanup.
