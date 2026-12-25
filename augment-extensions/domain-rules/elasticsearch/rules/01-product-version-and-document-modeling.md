# Product, version, and document modeling

## Establish the product and version boundary

Before relying on behavior, identify the exact Elasticsearch server version and build, distribution, deployment type, configured features, license, and client. Check the server or deployment inventory and compare it with the matching Elastic release notes, version selector, support matrix, and provider guidance. A client version does not prove that the server has a feature, and a product page for Kibana, Logstash, Beats, Elastic Agent, or a managed deployment does not define Elasticsearch behavior in every deployment.

This module describes Elasticsearch. OpenSearch is a separate project. Elastic Cloud Hosted, Elastic Cloud Serverless, Elastic Cloud Enterprise, Elastic Cloud on Kubernetes, and self-managed clusters can differ in available features, defaults, responsibilities, and upgrade procedures. Treat each as a separate compatibility question.

## Model documents around access patterns

- Choose a stable document `_id` when the application needs deterministic replacement, deduplication, or lookup. Keep a business identifier in a mapped field as well when queries, sorting, or aggregation need it.
- Use `text` for analyzed human language and `keyword` for exact values such as identifiers, states, tags, and values used for exact matching or bucket aggregation. A multi-field can provide both forms when both uses are real.
- Select numeric, date, boolean, IP, and geographic types from the meaning and range of each value. Decide time zone, units, precision, and accepted input formats before indexing.
- Use `object` for ordinary object structures. Use `nested` only when queries must preserve relationships among properties in each array element; nested indexing and querying have additional costs and semantics.
- Consider `flattened` or a deliberate dynamic-field policy for objects with unpredictable keys. Do not allow uncontrolled user-provided keys to grow the mapping without a limit and owner.
- Keep large raw content, binary payloads, and duplicate fields only when retrieval and retention needs justify their indexing and storage costs. Decide whether `_source` must remain available for reindexing, auditing, or application reads.

## Make mappings an explicit data contract

Define fields with known meaning in index templates or at index creation. Dynamic mapping is useful for exploration, but inference can choose a type that is wrong for later documents or intended queries. Use dynamic templates when new fields are expected but their mapping should follow a controlled naming or type rule. Consider `dynamic: strict` when unexpected fields should fail ingestion, or `dynamic: false` when source values should be retained without creating searchable mappings. Verify the behavior and error handling for the exact version.

Review field names, cardinality, type conflicts, total field growth, multi-fields, and index-time options with representative documents. Do not enable `fielddata` on a `text` field as a shortcut for sorting or aggregation without measuring its memory cost. Prefer a keyword subfield when exact-value aggregation or sorting is intended.

Keep mapping changes in version control and test them with sample data from each producer. A mapping is part of the data contract between ingestion, search, analytics, retention, and reindex workflows. Coordinate changes with all writers and readers before rollout.
