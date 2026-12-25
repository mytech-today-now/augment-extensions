# Official source list

Checked on 2026-12-25. This list records the Elastic documentation used to prepare the module. The newest 9.x documentation pages under `www.elastic.co/docs` move as Elastic publishes releases. At the check date, Elastic Docs described the current reference line as the most recent 9.x line, and the Elasticsearch release notes included 9.6.0. These pages document a research snapshot, not compatibility with every consumer. Use the page version selector, the exact server's release notes, support matrix, and provider documentation before relying on a feature or default.

Elastic's versioning page says legacy Elasticsearch documentation for 8.19 and earlier is available under `www.elastic.co/guide`, and those pages are no longer updated. The 8.19 links below are pinned historical references for comparison only. They are not evidence that 8.19 remains supported or that its behavior matches 9.x.

## Version and product scope

- [Elastic Docs versioning and availability](https://www.elastic.co/docs/get-started/versioning-availability): how documentation versions and availability badges work, and where earlier documentation lives.
- [Elasticsearch release notes](https://www.elastic.co/docs/release-notes/elasticsearch): release-specific changes, deprecations, and known issues. See the 9.6.0 section for the release context checked here.
- [Elastic Support Matrix](https://www.elastic.co/support/matrix): current platform and software configurations eligible for support. This page changes over time.
- [Elastic Product End of Life Dates](https://www.elastic.co/support/eol): maintenance and support terms by product and release. Check the live table before making lifecycle decisions.
- [Elasticsearch 8.19 migration notes](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/migrating-8.19.html): pinned migration context for the final 8.x manual line. The page is marked no longer updated.

## Data modeling and index management

- [Mapping in Elasticsearch](https://www.elastic.co/docs/manage-data/data-store/mapping): explicit and dynamic mappings, field types, runtime fields, and mapping evolution.
- [Text field type](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/text): analyzed full-text fields, keyword alternatives, multi-fields, and fielddata trade-offs.
- [Analyzer parameter](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/analyzer): indexing and search analyzers and the need to test analyzers before use.
- [Index templates](https://www.elastic.co/docs/manage-data/data-store/templates): index and component templates applied when indices or data streams are created.
- [Data streams](https://www.elastic.co/docs/manage-data/data-store/data-streams): append-oriented time series data, backing indices, templates, and lifecycle options.
- [Index rollover](https://www.elastic.co/docs/manage-data/lifecycle/index-lifecycle-management/rollover): rollover with data streams and aliases.
- [Elasticsearch 8.19 data streams](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/data-streams.html): pinned older behavior and limitations, including append-oriented usage. The page is marked no longer updated.

## Search and indexing APIs

- [Elasticsearch Query DSL](https://www.elastic.co/docs/reference/query-languages/query-dsl): full text, term-level, compound, joining, and other query types.
- [Paginate search results](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results): shallow `from` and `size`, `search_after`, point in time, and scroll trade-offs.
- [Bulk API](https://www.elastic.co/docs/api/elasticsearch/operation/operation-bulk): NDJSON request format, action semantics, response item failures, and request limits.
- [Refresh parameter](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/refresh-parameter): visibility behavior for `refresh=false`, `wait_for`, and immediate refresh.
- [Optimistic concurrency control](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control): sequence numbers, primary terms, and conditional document writes.
- [Update aliases and delete indices atomically](https://www.elastic.co/docs/api/elasticsearch/operation/operation-indices-update-aliases): batched alias changes and index deletion semantics.
- [Reindex API](https://www.elastic.co/docs/api/elasticsearch/operation/operation-reindex): source and destination requirements, target setup, version conflicts, and reindex behavior.
- [Elasticsearch 8.19 Bulk API](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-bulk.html): pinned legacy API reference for comparison. The page is marked no longer updated.

## Security, clients, and operations

- [Elasticsearch security](https://www.elastic.co/docs/deploy-manage/security): authentication, authorization, TLS, API keys, and deployment differences.
- [Elasticsearch privileges](https://www.elastic.co/docs/reference/elasticsearch/security-privileges): cluster, index, run-as, and application privileges.
- [Elasticsearch API keys](https://www.elastic.co/docs/deploy-manage/api-keys/elasticsearch-api-keys): API-key creation, privilege scope, and deployment-specific behavior.
- [Elasticsearch clients](https://www.elastic.co/docs/reference/elasticsearch-clients): client releases, compatibility boundaries, timeouts, and retry considerations.
- [Upgrade Elasticsearch](https://www.elastic.co/docs/deploy-manage/upgrade/deployment-or-cluster/elasticsearch): self-managed upgrade planning, rolling upgrade limits, and the absence of an in-place downgrade path.
- [Snapshot and restore](https://www.elastic.co/docs/deploy-manage/tools/snapshot-and-restore): snapshot contents, exclusions, compatibility, and restore behavior.
- [Size your Elasticsearch shards](https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/size-shards): shard sizing guidance and the need to tailor shard strategy to workload and infrastructure.
- [Profile search requests](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile): diagnostic detail, output limits, and profiling overhead.
- [Slow query and index logging](https://www.elastic.co/docs/deploy-manage/monitor/logging-configuration/slow-logs): slow-log scope, privacy considerations, and diagnostic use.

## Optional vector and hybrid search

- [Dense vector field type](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector): vector mapping parameters, kNN behavior, and version-sensitive defaults.
- [RRF retriever](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever): reciprocal rank fusion of retrieval results, including lexical and kNN searches.
- [Hybrid search](https://www.elastic.co/docs/solutions/search/hybrid-search): supported approaches for combining full-text and vector retrieval.

Check feature badges, supported versions, licenses, model or inference requirements, and deployment-type availability for these pages before use. Vector and hybrid APIs are optional examples, not assumptions about every Elasticsearch release or distribution.
