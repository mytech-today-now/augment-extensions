# Snapshots, monitoring, and testing

## Define recovery objectives and verify snapshots

Choose recovery point and recovery time objectives from the workload and business requirements. Configure a supported snapshot repository outside the cluster failure domain where the deployment permits it. Understand which indices, data streams, aliases, cluster state, and feature states are included. Snapshots do not replace node configuration backups, repository registration records, or other deployment configuration.

A snapshot is not a perfect, single-instant copy of every cluster setting and every external product. Restore compatibility depends on snapshot, index, cluster, and feature versions. Review the official compatibility rules, required feature states and permissions, and name conflicts before restore. Restore to a disposable compatible environment and exercise application reads and writes before declaring recovery proven.

Record snapshot age, completion status, failures, repository health, retention, and restore-drill results. A green cluster or a successful snapshot task does not prove that an application can recover within its objective.

## Monitor Elasticsearch and the application together

Observe cluster health, unassigned shards, pending tasks, disk and watermarks, heap, filesystem cache, indexing and search latency, queues and rejections, refresh and merge behavior, bulk item failures, and snapshot or restore progress. Correlate Elasticsearch measurements with client latency, request volume, application errors, and data freshness. Use APIs and monitoring facilities that are supported by the exact deployment.

Use slow logs and request logging selectively. Query bodies, document fields, index names, and tenant values may contain sensitive data. Restrict access and retention, redact data before sharing, and raise thresholds only for a specific investigation. The Profile API adds significant overhead and does not measure all network, queue, and coordinating-node time; use it to inspect relative query work rather than as a production latency benchmark.

## Test the behavior that the consumer deploys

Validate mappings and templates before indexing real data. Test producer payloads, query semantics, sort stability, pagination under concurrent writes, partial bulk failure, retry ambiguity, permission boundaries, mapping evolution, and restore compatibility. Use the same server version, distribution, client, license, and deployment type as the supported consumer where possible.

Separate static request review from integration behavior, and separate disposable integration tests from production evidence. A mocked client or a valid JSON body does not prove server compatibility, authorization, query relevance, performance, or recoverability. Use synthetic data in isolated environments and do not place secrets or production data in fixtures.
