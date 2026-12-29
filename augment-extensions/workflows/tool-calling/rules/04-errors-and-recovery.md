# Errors and Recovery

Return a stable, bounded result that identifies what happened and what safe next step is available. Preserve the difference between a rejected proposal and a dispatched operation whose outcome is unknown.

## Normalize error categories

Use categories that fit the application contract. A useful starting set is:

| Category | Meaning | Safe recovery direction |
|---|---|---|
| `invalid_input` | Parsing, schema, or application constraint failed before dispatch. | Correct the named field or request a fresh proposal. |
| `denied` | Trusted policy refused the action or target. | Do not retry unchanged. Ask for an allowed action only when policy permits. |
| `unavailable` | The tool is missing, disabled, stale, or not supported in this context. | Select from the current registry or stop. |
| `dependency_transient` | A dependency reported a failure that may clear. | Retry only when the operation is safe and policy permits. |
| `timeout` | A configured deadline expired. | Determine whether dispatch occurred and whether side effects are known. |
| `cancelled` | Cancellation was requested or acknowledged. | Report the observed cancellation state; reconcile an in-flight effect if necessary. |
| `uncertain_side_effect` | Dispatch may have changed state, but the outcome cannot be established. | Reconcile through a trusted read or operator workflow before retrying. |
| `internal_error` | An unexpected failure occurred. | Stop automatic recovery unless an explicit safe policy handles it. |

```json
{
  "ok": false,
  "error": {
    "code": "uncertain_side_effect",
    "message": "The operation may have started; check its status before retrying.",
    "retryable": false
  }
}
```

Do not expose raw provider exceptions as the public contract. Keep internal diagnostic detail in access-controlled, redacted telemetry only when the consuming system's policy allows it.

## Make errors useful and bounded

Return a stable code, concise message, whether dispatch occurred when known, and a safe retry or recovery hint. Identify a correctable field without echoing an entire secret-bearing value. Bound text, arrays, nested detail, and serialized bytes before returning data to the model or caller.

Never include credentials, access tokens, hidden model reasoning, stack traces, unnecessary file paths, internal hostnames, raw request headers, or unrestricted downstream responses. Keep machine-readable categories separate from user-facing wording so adapters can change without changing policy.

## Retry only after classifying safety

Before a retry, answer all of the following:

1. Did the call reach the side-effecting boundary?
2. Is this error classified as transient by the dependency contract?
3. Is the operation read-only, transactional, or protected by a valid idempotency mechanism?
4. Is the original outcome known, or must it first be reconciled?
5. Do the consuming system's attempt, deadline, concurrency, and rate limits allow another call?

If any answer is unknown for a side-effecting call, do not retry automatically. Use backoff and jitter only as configured for the dependency and task. Avoid retry loops that transform denial, invalid input, or permanent errors into repeated load.

## Preserve partial and uncertain outcomes

Do not convert timeout, cancellation, partial failure, or an empty response into success. Preserve operation IDs and completed-step evidence needed for recovery while redacting sensitive values. When reconciliation cannot establish the result, say that the outcome is unknown and identify the safe owner-defined next step.
