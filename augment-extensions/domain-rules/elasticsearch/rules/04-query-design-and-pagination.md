# Query design and pagination

## Match query type to field type and intent

- Use full-text queries such as `match` against analyzed text fields. Use exact term-level queries against keyword, numeric, date, boolean, or other structured fields with the matching mapping.
- Put non-scoring constraints such as tenant, status, and time bounds in filter context when they are not meant to affect relevance. Use the scoring query for the text or signal that should rank results.
- Define what a missing field means. Test empty arrays, nulls, multi-valued fields, and malformed producer data instead of relying on one sample document.
- Use aggregations on fields mapped for aggregation. Bucket counts can grow with high-cardinality input, so set and review limits and use a pagination strategy for exhaustive bucket enumeration.
- Make sorting explicit and stable. Ensure selected sort fields support the requested sort and add a deterministic tie-breaker when pagination requires one.

## Construct requests safely

Build Query DSL as structured JSON using a maintained client or safe JSON encoder. Put user values in JSON values and validate them against the expected types and size. Do not concatenate user text into JSON, query-string syntax, scripts, index expressions, or field names. Allowlist user-selectable field names, sort keys, and query features because those are part of the request structure, not ordinary search values.

Bound request size, result size, wildcard or regular-expression use, aggregation breadth, script use, and execution time according to the product's supported controls and the application's workload. Avoid broad searches across all indices when a narrower authorized target is possible. Enforce tenant access through authorization controls; an application filter alone is not a security boundary.

## Evaluate relevance and query cost

Maintain a representative evaluation set with query intent, expected relevant documents, and unacceptable matches. Measure ranking changes when analyzers, boosts, synonyms, filters, or combined queries change. Do not assume a syntactically valid query is relevant or inexpensive.

Use `_explain` for a specific document when the reason for its score matters. Use the Profile API as a focused diagnostic in a test or controlled environment. Profiling adds significant overhead and does not measure network delay, queue wait, or all coordination costs. Compare normal request metrics and representative load tests before deciding that a query is faster.

## Page without unbounded shard work

Use `from` and `size` for shallow pages within the configured result window. Deep offsets cause each shard to retain hits for skipped pages and can consume substantial memory and CPU. Do not raise the window solely to make a large offset work.

For deep pagination or a consistent export, use `search_after` with a stable sort and a point in time when the target release supports the required API. Reuse the same query and sort for each page, pass the last hit's sort values, and close or allow the point in time to expire as documented. Without a stable view, concurrent indexing can change page boundaries. Scroll remains a specialized option for supported bulk extraction patterns, not a default interactive pagination mechanism.
