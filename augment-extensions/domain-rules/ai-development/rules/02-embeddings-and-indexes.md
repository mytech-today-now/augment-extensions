# Embeddings and Indexes

## Establish an embedding contract

Choose a model for language, domain, query style, data sensitivity, latency, cost, license, and deployment boundary. Compare candidates on fixed queries and passages, including hard negatives and representative short, long, and multilingual inputs where required.

Record model ID and immutable revision, tokenizer, preprocessing, truncation, pooling, normalization, dimension, and package versions. Apply compatible transformations to queries and documents. A model or dimension change requires an index migration. Batch within model limits and make retries idempotent.

Validate vectors for dimension and finite values before insertion. Track failures by stable source ID. Cache only when policy permits. A deterministic test double is useful for contracts, but does not establish semantic quality.

## Match metric, index, and workload

Cosine compares direction and is commonly used with normalized vectors. Dot product and Euclidean distance have different assumptions and score ranges. Follow the model and store contracts, then test known positive and negative pairs. Similarity scores are not probabilities and should not be compared across models or stores.

Choose exact or approximate search using measured corpus size, updates, filtering, recall, latency, availability, isolation, backups, deployment, and cost. FAISS, Chroma, Qdrant, Pinecone, Weaviate, and LanceDB are examples, not a required stack. A lexical index or relational vector extension may fit better.

Compare approximate search to an exact baseline. Record index parameters and rebuild steps. Test insert, update, delete, filters, backup, restore, and migration in a disposable collection before live use.

## Apply metadata and access rules

Validate metadata types and allowed fields at ingestion. Keep only provenance and fields needed for citations, filters, and authorization. Apply tenant, user, status, language, and time filters in trusted code. Caller or model filters are not access controls. Check authorization before search and again before returning text.

Test revoked access against stale caches, replicas, lexical indexes, and answer caches. Never use similarity scores to enforce permissions. Treat deletion and access changes as index lifecycle events.

## Combine retrieval methods when useful

Dense search can help semantic matches; BM25 or lexical search can help exact names, codes, and rare terms. Fuse rankings explicitly, deduplicate by source and chunk, and evaluate the result. Measure Recall@k, MRR, or nDCG at the stage that answers the product question. Inspect false positives and missed sources.
