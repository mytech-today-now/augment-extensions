# Security, Privacy, and Reliability

## Treat content as untrusted

Retrieved text can include prompt injection, malicious links, hidden instructions, or false claims. Delimit evidence and guide the model, but do not rely on prompt wording for security. Keep authorization, tool access, and side effects in trusted code. Validate model-proposed actions against schemas, permissions, allowlists, and confirmation rules.

Keep instructions, questions, and evidence distinct. Serialize identifiers safely. Never copy content into shell, SQL, template, or URL syntax. Validate citations against current results and recheck access before exposing sources.

## Minimize sensitive data

Classify source documents and queries. Limit collection and redact where appropriate. Define retention and deletion for files, chunks, embeddings, logs, caches, checkpoints, and backups. Embeddings can encode sensitive information, so apply suitable access and retention rules.

Enforce tenant and user permissions before retrieval and response delivery. Test filter bypass, stale replicas, cached answers, and revoked access. Do not log secrets, PII, restricted text, or private prompts by default. Set redaction, retention, sampling, and access controls before enabling traces.

## Review artifacts and dependencies

Verify model, dataset, adapter, tokenizer, and code terms for the exact use and distribution. Public listing or software license does not establish rights to all training data or outputs. Keep origin, revision, checksums where practical, and approvals.

Prefer safe tensor formats where supported. Treat pickle weights as code execution risks. Keep `trust_remote_code` off unless pinned code was reviewed and is required. Scanners, cards, checksums, and signatures are evidence, not proof of safety.

Pin and scan runtime dependencies. Isolate serving, limit network access, and store credentials in protected runtime configuration. Never commit keys to source, notebooks, cards, or CI output. Rotate exposed credentials.

## Fail safely and recover

Handle missing models, invalid vectors, store outages, timeouts, quotas, partial streams, and malformed output. Retry only bounded idempotent work. Never return unauthorized cached results or silently skip required retrieval. Use abstention or human escalation.

Version indexes and artifacts for rollback. Back up critical sources and metadata; rehearse restore and rebuild. Keep a known-good service while new models or indexes are evaluated. Alert on access, quality, safety, latency, and cost without exposing private content.
