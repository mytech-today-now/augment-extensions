# Optional vector and hybrid search example

**Format:** Elasticsearch Console request syntax following the documentation context in [sources.md](../sources.md).

**Availability:** Optional and version, product, license, and deployment dependent. The example follows the current 9.6 documentation context checked on 2026-12-25. Confirm the `dense_vector` mapping, kNN request, and RRF retriever against the target release before use.

**State change:** The first request creates a fictional index and the second writes a fictional document. Run only in an approved disposable environment. The vector numbers below are placeholders and do not represent a meaningful embedding. The search request will not provide useful semantic results unless documents and queries use vectors produced by the same compatible model and preprocessing.

```http
PUT guide-fragments-example
{
  "mappings": {
    "properties": {
      "title": { "type": "text" },
      "body": { "type": "text" },
      "embedding": {
        "type": "dense_vector",
        "dims": 3,
        "index": true,
        "similarity": "cosine"
      }
    }
  }
}

PUT guide-fragments-example/_doc/fragment-1
{
  "title": "Trail safety",
  "body": "A fictional note about preparing for a short hike.",
  "embedding": [0.15, 0.65, 0.74]
}

GET guide-fragments-example/_search
{
  "retriever": {
    "rrf": {
      "retrievers": [
        {
          "standard": {
            "query": {
              "match": { "body": "prepare for an outdoor walk" }
            }
          }
        },
        {
          "knn": {
            "field": "embedding",
            "query_vector": [0.15, 0.65, 0.74],
            "k": 5,
            "num_candidates": 20
          }
        }
      ]
    }
  }
}
```

RRF combines rankings by rank position. It does not guarantee relevant results. Evaluate lexical and vector retrieval, filters, access boundaries, recall, latency, resource use, and ranking quality against representative judgments. Check model requirements, feature availability, and any data sent to an inference service before designing the production workflow.
