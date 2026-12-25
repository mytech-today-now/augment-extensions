# Bulk indexing example

**Format:** Elasticsearch Console request syntax with a newline-delimited JSON body.

**State change:** This request creates two fictional documents in an existing `catalog-example` index. Run it only in an approved disposable environment. The example does not create the index or its mapping.

Each action line is followed by a source line. The body must be newline-delimited JSON and end with a newline. `create` avoids replacing an existing document with the same ID. A conflict is a result to handle, not a reason to retry blindly.

```http
POST catalog-example/_bulk
{ "create": { "_id": "item-1002" } }
{ "tenant_id": "tenant-demo", "title": "Rain shell", "summary": "A fictional lightweight jacket.", "status": "available", "published_at": "2026-06-02T09:30:00Z", "price": 42.00, "labels": ["clothing", "outdoors"] }
{ "create": { "_id": "item-1003" } }
{ "tenant_id": "tenant-demo", "title": "Field notebook", "summary": "A fictional weather-resistant notebook.", "status": "limited", "published_at": "2026-06-04T14:00:00Z", "price": 7.50, "labels": ["paper", "outdoors"] }
```

Inspect the response's `errors` value and every item result. A successful HTTP response can still contain failed actions. Send only failed actions to the appropriate correction or retry path. A retry must account for the conflict behavior and whether the operation is safe to replay. Do not treat this illustrative batch as a recommendation for production batch size or concurrency.
