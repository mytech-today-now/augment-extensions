# Observability and Privacy

Record enough to understand which proposal reached which decision and outcome, without making sensitive prompts, arguments, or results the default telemetry payload.

## Emit correlated structured events

Use the consuming system's logging and audit facilities. A concise event may include:

- A correlation ID and trusted operation ID, plus the timestamp and duration.
- Registered tool ID and schema version, not an arbitrary model-provided handler name.
- A pseudonymous or policy-approved principal reference, decision source, and policy version where useful.
- State, outcome category, retry count, cancellation or timeout state, and whether the result was independently verified.
- A bounded reason code for validation, denial, or failure without copying sensitive input.

Correlate proposal, validation, authorization, dispatch, result, retry, and verification events. Keep audit records distinct from performance telemetry when they serve different access and retention purposes. Protect log integrity and access under the consuming system's policies.

```json
{
  "call_id": "call_fixture_01",
  "tool_id": "lookup_record",
  "schema_version": "1",
  "state": "denied",
  "reason_code": "target_not_permitted",
  "arguments_recorded": false
}
```

## Minimize and sanitize data

Do not log hidden model reasoning. Do not log raw prompt transcripts, secrets, credentials, authorization headers, full tool arguments, or full results by default. Prefer field-presence, type, byte-count, and redacted summaries. If an operational or legal requirement calls for recording content, document the purpose, access, retention, and redaction behavior first.

Treat tool-provided strings as untrusted log fields. Use a structured logger that encodes values, limits field size, and prevents control characters from forging extra events. Redaction must apply before data is exported to secondary telemetry systems, not only in a local display.

Metadata can itself be sensitive. Assess whether identifiers, file paths, hostnames, tenant references, timing, or error text reveal private or internal information. Use stable correlation only when permitted, and avoid logging values that are not needed for detection or recovery.

## Report observable states accurately

Distinguish `requested`, `validated`, `authorized`, `denied`, `dispatched`, `executed`, `failed`, `timed_out`, `cancelled`, `uncertain`, and `verified` as relevant to the application. Do not infer a state transition from the model's narration. Mark `verified` only when an independent check provides evidence for the intended condition.

For every success report, identify what evidence was checked and its limits. If a provider response is the only evidence available, report that response as received and leave external completion unverified when the action requires independent confirmation.
