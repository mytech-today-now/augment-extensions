# Indices, aliases, and lifecycle

## Choose the storage resource by write and retention behavior

An index is a general-purpose collection of documents with one mapping. A data stream is designed for timestamped, mostly append-only data such as events, logs, or metrics. A data stream requires a matching index template and a timestamp field with an appropriate date mapping. Its backing indices are implementation details. Do not build application behavior around generated backing-index names.

If records need frequent replacement by stable ID, consider a regular index or a write alias instead of assuming a data stream has ordinary update semantics. Confirm the permitted write operations and deletion path for the chosen resource and server release.

## Keep application names stable with aliases

Point applications at a read or write alias when the underlying index may change during reindexing, rollover, or migration. If an alias covers multiple indices, define and verify its write-index behavior. Review alias filters and routing because they change which documents are visible or where writes go.

Elasticsearch supports applying multiple alias actions in a single update request. Use that supported operation for a planned cutover, but first confirm the old and new targets, write alias, read path, permissions, and rollback steps. An atomic alias update does not reconcile writes that an application sent to the wrong target before or after the switch.

## Make templates and lifecycle policy intentional

Create index templates before the indices that need them. Review every matching template, its priority, component-template order, settings, mappings, aliases, and data-stream declaration. Avoid overlapping patterns that apply incompatible mappings or unexpected settings. A template controls future index creation; it does not rewrite already-created indices.

Choose rollover and retention based on measured ingest rate, query horizon, recovery needs, legal requirements, cost, and operator ownership. Avoid universal age, size, shard, or retention values. Distinguish index lifecycle management from data stream lifecycle and confirm which policy is available for the target deployment. Elastic Cloud Serverless and self-managed Stack features can differ.

Treat delete, shrink, downsample, and searchable-snapshot actions as state changes with version, license, and deployment conditions. Review what data is removed, how the policy is attached, when it runs, and how to recover before enabling an action. Test lifecycle transitions with disposable data and confirm their observed state through the supported APIs.

For data streams, ensure the template and lifecycle policy are ready before creation or rollover. Use the stream name for normal search and ingestion. Access backing indices directly only for a documented maintenance task with an explicit recovery and compatibility plan.
