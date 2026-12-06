# Project Organization, Testing, and Observability

## Keep boundaries visible

Separate source adapters, parsing and chunking, embedding clients, stores, prompt construction, generation, authorization, evaluation, and service interfaces. Use small SDK adapters when they improve replacement, testing, or secret handling. Avoid orchestration layers without a clear use.

A project might group code under `src/ingestion`, `src/retrieval`, `src/generation`, `src/security`, and `src/evaluation`, with tests, versioned evaluation data, deployment settings, and runbooks. Keep secrets, downloads, caches, indexes, user data, and checkpoints out of source control. Use the repository runtime and lockfile.

Separate local, CI, staging, and production settings. Validate endpoints, model revisions, index names, dimensions, and limits at startup. Make provider and network access explicit so deterministic checks can run offline.

## Test observable behavior

Test parsing, normalization, chunk boundaries, stable IDs, metadata, dimensions, ranking, filters, prompt formatting, citations, refusals, and errors. Include empty, oversized, malformed, duplicate, stale, unauthorized, and cross-tenant inputs.

Use fixtures or a disposable store for insert, update, delete, filtering, persistence, restart, migrations, and rollback. Keep a small deterministic evaluation set. Mock external provider boundaries, while testing real application validation and fallback behavior.

CI can run formatting, lint, types, unit and local integration tests, dependency and secret checks, and a no-network smoke evaluation. Do not require a large model or paid key by default. Separate GPU, provider, and model-quality jobs with explicit prerequisites.

## Observe without leaking

Record request ID, model and index revisions, prompt version, retrieval count, filter outcome, stage latency, tokens, retries, status, and cost signals. Avoid raw queries and full passages by default.

Monitor empty retrieval, stale sources, citation failures, abstentions, feedback, safety events, tail latency, queue depth, token use, spend, and dependency health. Use workload-specific baselines. Pair telemetry with evaluation and incident procedures; traces alone do not prove safety.
