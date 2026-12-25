# Optional vector and hybrid search

Vector and hybrid search are optional Elasticsearch capabilities. Field types, query forms, retrievers, index options, inference workflows, license requirements, and deployment availability can change by server release and product. Check the matching versioned documentation, feature badges, support matrix, license, and provider before adopting any example. Do not assume Elastic Cloud Serverless, a default Stack distribution, OpenSearch, or a third-party client provides the same behavior.

## Keep embedding and document contracts aligned

For dense-vector search, record the embedding model, model version, preprocessing, dimensions, similarity metric, and source text version used for each indexed corpus. Generate query vectors with a compatible model and preprocessing. A dimension match alone does not establish semantic compatibility. Re-embedding or changing chunking is a data migration that can require new mappings and a reindex or rebuild.

For sparse vectors, `semantic_text`, or inference-backed workflows, identify where inference runs, what data is sent, which endpoint or model is required, what it costs, and how failures are handled. Confirm that network and privacy policies permit sending the source text to that service. Review field limits and model behavior for the exact release.

## Evaluate retrieval and combined ranking

Approximate nearest-neighbor search trades search cost against recall and can have version- and mapping-specific tuning. Measure recall, latency, memory, storage, indexing cost, and filter behavior with representative queries and documents. Test empty or malformed vectors, changed model versions, missing embeddings, and updates. Do not use a placeholder vector as a meaningful relevance result.

Hybrid retrieval combines signals whose raw score scales may not be comparable. Reciprocal rank fusion can combine rankings by position, but it does not guarantee useful relevance. Compare it with a labeled evaluation set and validate filters, access boundaries, result diversity, and ranking stability. Do not add raw text and vector scores without an evaluated normalization or weighting design.

Model updates, vector index-option changes, quantization, and chunking can affect recall and resource use. Check which settings are mutable and whether existing vectors must be rebuilt. Keep a tested rollback path and do not infer a production performance benefit from a small sample or a Profile API trace.
