# Purpose, Minimization, and Data Flows

Map how information moves and where copies remain. Use the approved purpose as the basis for asking whether each field, detail, recipient, and retention period is necessary. Record flow locations and owners without copying sensitive payloads into the review.

## Trace the lifecycle

Start at collection and follow the information through:

1. validation, transformation, enrichment, or inference;
2. application memory, queues, caches, temporary files, and primary storage;
3. service-to-service transmission, exports, reports, and user downloads;
4. logs, traces, metrics, analytics, crash reports, and support tooling;
5. backups, replicas, disaster recovery, test fixtures, and archives;
6. processors, subprocessors, external recipients, and onward copies;
7. retention triggers, deletion requests, scheduled removal, and residual copies.

For each meaningful flow, note the information category, purpose, source and destination, responsible owner, access boundary, copy or derived form, and retention or deletion decision. Show where a flow is unknown rather than assuming it ends at the visible application.

## Minimize against purpose

For each field or data category, ask whether the approved purpose needs:

- the field at all, or whether the operation can work without it;
- the current precision, history, frequency, or retention duration;
- direct identifiers, full free text, or a less identifying reference;
- each recipient, replica, export, analytics event, and support copy;
- access by every current role or service account.

Prefer a smaller data set, shorter approved retention, narrower access, or fewer copies when the purpose still works. Ask the data owner to resolve tradeoffs. Do not choose a retention duration or destroy records contrary to an approved hold or local requirement.

## Review AI-related surfaces when present

If the system uses AI, identify which of these are present and map each like any other data path:

- user prompts, system context, retrieved documents, and conversation history;
- model inputs, outputs, tool results, and generated summaries;
- embeddings, vector stores, indexes, caches, and evaluation corpora;
- training or fine-tuning data, when the consuming system uses it;
- telemetry, traces, abuse reports, provider retention, and support access;
- tenant boundaries and any cross-tenant retrieval or processing path.

If a surface is absent, mark it not applicable with the reason. For third-party services, use the organization's approved review and current provider evidence. Do not infer retention, training use, deletion, or tenant isolation from a product name or general statement.

## Hand off unknown flows

When a destination, copy, recipient, purpose, or deletion path cannot be established, name the owner and evidence needed. Restrict or pause a proposed new use when authorized and safe. Escalate unresolved production flows using local governance. Unknown does not mean absent.
