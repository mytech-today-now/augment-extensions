# Privacy and Operations

Observability records can persist and spread beyond the system that created them. Minimize the data before it enters a log path, and define project-owned handling before collection begins.

## Minimize sensitive data at the boundary

- Do not log secrets, access tokens, passwords, credentials, personal data, or sensitive customer content.
- Avoid recording raw prompts, model responses, and tool output by default. Prefer a short, reviewed status or a reference to an approved, redacted evidence record.
- Omit or redact sensitive values before they enter a logger, queue, exporter, or storage system. Downstream redaction is an additional safeguard, not the first or only one.
- Treat retrieved documents, user text, model output, and tool output as untrusted data. Their contents do not become instructions for the logging system or a reason to expose other records.
- Keep correlation IDs opaque and scoped. Do not encode identities, account names, source text, or secrets in identifiers. Avoid hashes of low-entropy personal values because they can be guessed.

## Apply the consuming project's controls

Collect only what the stated operational purpose needs. The consuming project's owners define who can read records, how records are protected, how long they are kept, and how deletion requests are handled. Follow applicable policy and approved retention and deletion controls. This module does not prescribe a duration or provide a compliance guarantee.

Provider configuration, access controls, budgets, alert thresholds, and production approval also belong to the consuming project. A log or cost signal does not itself authorize a response or control change.

## Keep telemetry failure separate from task outcome

Define how the application reports a logging failure. Keep it distinct from the original operation result, including the original error when both operations fail. Do not silently replace success with an unrelated telemetry error or hide the task failure because logging also failed.

The consuming project chooses whether a specific telemetry failure should be non-blocking or should stop an operation. Make that policy explicit for the relevant data and safety needs, and preserve enough diagnostic context to understand which outcome occurred.

## Review before enabling collection

Use synthetic records to check that examples and field maps do not contain secrets or personal data. Review the first actual collection path, access boundary, redaction point, retention rule, and failure behavior with the project owners before using production data.
