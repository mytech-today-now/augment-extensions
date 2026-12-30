# Logging Hygiene

Treat logs and diagnostics as data stores. Use this rule for application logs, audit events, traces, metrics, exceptions, crash reports, command output, support bundles, and debug output.

## Select fields deliberately

- Prefer an allowlist of event type, outcome, operation, duration, and the minimum approved correlation or actor reference needed for diagnosis.
- Do not log passwords, credentials, access tokens, session identifiers, key material, recovery codes, private keys, or full secret-service responses.
- Do not log complete request or response bodies, database records, file contents, cookies, authorization headers, reset links, sensitive query strings, or unreviewed user input.
- Treat identifiers, IP addresses, object names, filenames, and error details according to the consuming project's classification and purpose. Pseudonymous or masked fields can still be sensitive.
- Keep log fields separate from the data required to perform the user's request. Do not log data solely because it is already in memory.

## Sanitize before emission

- Minimize or redact at the application boundary before data reaches a logging, tracing, metrics, crash-reporting, or diagnostic SDK. Downstream filtering is too late if an upstream collector already received the value.
- Use structured logging with explicit field names and bounded values. Avoid automatic serialization of entire objects, model `toString` output, raw exception objects, request objects, and untrusted headers.
- Sanitize error messages and stack context. Exceptions can embed queries, file paths, response bodies, secrets, or local values even when the main event is safe.
- Encode or normalize untrusted text so line breaks and control characters cannot forge extra events or corrupt downstream parsers.
- Review trace baggage, span attributes, metric labels, crash annotations, CI output, and local debug logs. Instrumentation and diagnostic SDKs can collect more than normal log calls.

## Protect the log system itself

Classify logs based on their fields and purpose. Restrict access to the minimum operators and services, retain for an approved period, protect storage and transport, and test deletion or expiry. Do not assume a separate logging account or vendor makes content non-sensitive. Avoid high-cardinality or personally identifying metric labels when a bounded event or approved aggregate is enough.

## Bound debugging and incident output

Debug modes should be disabled by default in production and scoped, time limited, authorized, and reviewed. Prefer synthetic fixtures for reproduction. If an incident or defect emits sensitive data, treat affected logs and exports as additional copies: restrict access, preserve necessary evidence under the incident process, follow the notification and remediation procedure, and do not remove evidence outside that process.

## Review evidence

Review allowlisted fields at every sink, redaction tests with synthetic sentinel values, access and retention configuration, exception handling, and trace or crash-report settings. Test that sentinel values do not appear in captured output. A downstream redaction rule or absence of a visible dashboard result does not prove that the value was never collected.

See the [OWASP Logging Cheat Sheet](../sources.md#logging) for additional application logging guidance.
