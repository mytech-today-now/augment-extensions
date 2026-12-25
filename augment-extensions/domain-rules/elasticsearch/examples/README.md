# Elasticsearch example guide

These files are static teaching material. The repository CLI and `augx gui` display them as text; they do not execute requests or contact Elasticsearch. Reading or linking the module requires no server, client package, credentials, or endpoint.

## Format and prerequisites

The request snippets use Elasticsearch Console syntax: an HTTP method and path followed by a JSON body when the API needs one. They do not include a host, authentication header, or client-library code. Running them requires an independently configured Elasticsearch environment and, for Console syntax, a compatible Console interface such as Kibana Dev Tools. Kibana is separate from Elasticsearch and is not required to read the examples.

The examples follow the Elastic documentation context recorded in [sources.md](../sources.md), checked on 2026-12-25. That reference context was the 9.6 line. It is not a compatibility promise. Verify each API, feature, license, and deployment requirement against the exact target before use.

## Files

- [Mapping and query](mapping-and-query.md): creates a fictional index and document, then searches and aggregates them.
- [Bulk indexing](bulk-indexing.md): shows a two-action NDJSON create request and what response information to inspect.
- [Migration review checklist](migration-review-checklist.md): a static preflight and cutover checklist, not a migration script.
- [Optional vector and hybrid search](optional-vector-hybrid-search.md): an optional dense-vector and RRF request with non-semantic placeholder values.

## Safety

The mapping, indexing, bulk, and vector examples change cluster state if executed. Review the request and target before any use, and run state-changing examples only in an approved disposable environment. Do not paste them into a production cluster as a test. The migration checklist describes decisions and review evidence; it does not delete or modify data.
