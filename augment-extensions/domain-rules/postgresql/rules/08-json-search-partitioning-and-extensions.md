# JSON, Search, Partitioning, and Extensions

These features are useful when they fit the data and workload. They are not prerequisites for a PostgreSQL application. Check availability and behavior in the project's supported server versions and deployment environment.

## Use JSONB for bounded flexible data

- Use relational columns for fields that define identity, relationships, constraints, or frequent filter and sort behavior. Keep JSON documents focused on attributes whose shape genuinely varies.
- `jsonb` supports indexing and efficient operators but normalizes input and does not preserve whitespace, key order, or duplicate object keys. Use `json` only when retaining the input representation matters.
- Choose a GIN operator class from the query operators the application uses. Indexes consume storage and add write work. Measure the query plan with representative data before and after adding one.
- Validate document shape at the appropriate boundary. A JSON type guarantees valid JSON syntax, not the application's required keys, types, or business invariants.

## Choose search and partitioning deliberately

- PostgreSQL full-text search uses `tsvector`, `tsquery`, configurations, dictionaries, and indexes. Define language, tokenization, ranking, update, and index behavior as product requirements. It is not identical to substring search or an external search service.
- Partition only when measured query, retention, or bulk-maintenance patterns justify the additional schema and operational work. Define partition bounds, default handling, retention, creation schedule, and monitoring before deploying a partitioned table.
- Check uniqueness constraints against the partition key. PostgreSQL uniqueness on a partitioned table has restrictions that can require the partition key to be included; verify the rule for every partitioning level and supported version.
- Test query pruning, inserts near partition boundaries, missing partitions, maintenance, and retention cleanup with realistic data. Partitioning is not a substitute for appropriate indexes or a general performance switch.

## Govern extensions as installed server capabilities

- Treat each extension as a server-side dependency. Confirm that the extension is packaged, allowed, compatible with the target major version, installed in the intended database, and covered by backup, upgrade, replication, and recovery procedures.
- Review the privileges and object ownership needed to install or upgrade it. Do not run `CREATE EXTENSION` with elevated access merely because an example names an extension.
- Pin and test the extension version through the deployment process where the environment permits. Have a rollback or restore strategy for extension updates that change types, indexes, functions, or stored data.
- Keep core PostgreSQL behavior separate from optional extensions and provider-supplied modules.

```sql
-- Static query shape only. It assumes an application table with a jsonb column.
SELECT id
FROM app.event_records
WHERE details @> '{"kind": "shipment"}'::jsonb;
```

The query is illustrative and has no implied index or performance result. See [JSON types](../sources.md#version-policy-schemas-and-data-types), [partitioning](../sources.md#version-policy-schemas-and-data-types), [full-text search](../sources.md#postgresql-features-and-operations), and [CREATE EXTENSION](../sources.md#postgresql-features-and-operations).
