# Mapping and query example

**Format:** Elasticsearch Console request snippets following the documentation context in [sources.md](../sources.md).

**State change:** The first request creates an index. The second writes a fictional document and waits for a refresh. Run only after review in an approved disposable environment. The final request reads and aggregates data.

The mapping distinguishes analyzed text from exact values and constrains unexpected fields. Adapt field types and dynamic behavior to the application's data contract.

```http
PUT catalog-example
{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "tenant_id": { "type": "keyword" },
      "title": {
        "type": "text",
        "fields": { "raw": { "type": "keyword" } }
      },
      "summary": { "type": "text" },
      "status": { "type": "keyword" },
      "published_at": { "type": "date" },
      "price": { "type": "scaled_float", "scaling_factor": 100 },
      "labels": { "type": "keyword" }
    }
  }
}

PUT catalog-example/_doc/item-1001?refresh=wait_for
{
  "tenant_id": "tenant-demo",
  "title": "Trail compass",
  "summary": "A small fictional navigation tool for day hikes.",
  "status": "available",
  "published_at": "2026-05-10T12:00:00Z",
  "price": 18.75,
  "labels": ["navigation", "outdoors"]
}

GET catalog-example/_search
{
  "size": 10,
  "query": {
    "bool": {
      "must": [
        { "match": { "title": "trail compass" } }
      ],
      "filter": [
        { "term": { "tenant_id": "tenant-demo" } },
        { "term": { "status": "available" } },
        { "range": { "published_at": { "gte": "2026-01-01" } } }
      ]
    }
  },
  "aggs": {
    "statuses": { "terms": { "field": "status" } }
  },
  "sort": [
    { "published_at": "desc" },
    { "title.raw": "asc" }
  ]
}
```

The tenant filter in this example is for query illustration only. It is not an authorization boundary. Use a supported access-control design for tenant isolation. The request sorts only on mapped fields and avoids putting user-provided text into Query DSL structure.
