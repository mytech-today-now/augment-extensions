# Data Loading and Chunking

Treat ingestion as a versioned pipeline: source discovery, access checks, parsing, normalization, chunking, metadata enrichment, embedding, indexing, and publication. Keep stages observable and reprocessing idempotent.

## Preserve provenance

For each source, retain the minimum facts needed to reproduce the index, enforce access, and cite results: stable ID and URI, content version or digest, title, page or section, language, access labels, parser and chunker versions, embedding revision, and ingestion time. Keep the original source separately.

Use source-specific parsers for HTML, PDF, office files, code, tables, and structured records. Remove boilerplate only when meaning is preserved. Keep headings and nearby context. Normalize whitespace consistently, but do not rewrite code, identifiers, tables, or language-specific text when meaning could change.

## Choose and test boundaries

Prefer semantic boundaries such as sections, paragraphs, records, and declarations, within embedding and generation context limits. Use the target model tokenizer when possible. Character and whitespace-word limits are rough estimates because tokenization varies by model and language.

Measure chunk size and overlap on representative queries. Small chunks can lose context; large chunks can dilute matches, exceed the prompt budget, and repeat tokens. Overlap preserves some boundary context but grows storage and duplicate results. No size or ratio is universal.

Give chunks deterministic IDs based on source version and chunking scheme, plus source offsets when available. Deduplicate repeated material where appropriate. An unchanged source should not create records on each ingest. Replace old chunks as a controlled operation when a source changes.

## Maintain and recover

Treat changes to normalization, chunking, tokenizer, embedding model, revision, dimension, or normalization as index-version changes. Do not mix incompatible vectors without an explicit evaluated design. For deletion or revoked access, remove derived text, vectors, caches, replicas, and snapshots under policy.

Bound file size, archive expansion, page count, parse time, and retries. Quarantine malformed documents and report source ID and failed stage without sensitive body text. Never turn parse failure into an empty successful record. Retrieved files are data, not permission to run macros, scripts, or embedded instructions.
