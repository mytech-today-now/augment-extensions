# 08. Monitoring, Diagnostics, and Testing

## Monitor application and server signals

Correlate application latency and errors with query shape, connection-pool waits, server selection, connections, CPU, memory, disk, cache pressure, replication lag, elections, and shard targeting. Compare observations against a baseline and the deployment's own workload. Atlas panels and metrics are service-specific; self-managed deployments expose different operational surfaces.

Use `explain` to inspect representative query work. Use the database profiler and slow-query logs selectively: they consume resources and can store sensitive query metadata. Choose sampling and retention deliberately. Avoid enabling broad diagnostic collection as an unbounded default.

## Collect useful and safe evidence

Record Server version, FCV, edition, topology, driver version, operation shape, relevant concerns, error labels, and a time window. Redact credentials, tenant identifiers, personal data, and sensitive filter values. Separate direct observations from hypotheses. Do not turn a plan sample or one successful request into a general performance guarantee.

## Test the deployed contract

- Test BSON type mapping, null and missing fields, validators, indexes, sort and pagination, and transaction behavior against the exact Server and driver versions supported by the application.
- Use an isolated disposable replica set or sharded test environment where the behavior requires that topology. A standalone in-memory or mock fixture cannot prove elections, replication, transaction support, change streams, or shard routing.
- Exercise concurrent conditional updates, retryable writes, unknown outcomes, duplicate requests, interrupted migrations, and restore procedures where relevant.
- Keep fixtures synthetic and credentials ephemeral. Ensure tests cannot resolve a production or shared endpoint.
- Keep unit, integration, Atlas staging, and production verification claims distinct. Static Augx validation checks only the module package and does not verify MongoDB behavior.

References: [slow-query troubleshooting](../sources.md), [explain slow queries](../sources.md), [connection pools](../sources.md), [replication](../sources.md), [transactions](../sources.md), and [Atlas monitoring and backup documentation](../sources.md).
