# Synthetic Example: Logging Review

> Fictional event names and identifiers only. No credentials, personal data, production records, or real tokens are included.

## Unsafe event shape

Do not serialize an entire request, model, or exception because it is convenient. The fields below name possible exposures without including their values:

```text
debug("export request", request, authorization, cookies, exception)
```

Depending on the framework, this can emit the request body, access credentials, session identifiers, query text, file paths, or values embedded in an exception. Redacting a dashboard after collection does not protect earlier logging or tracing collectors.

## Minimized structured event

When the project approves these fields for the event purpose, emit a bounded record such as:

```json
{
  "event": "export.completed",
  "request_id": "req-demo-17",
  "actor_ref": "actor-demo-04",
  "result": "accepted",
  "duration_ms": 128
}
```

The names and values are synthetic. The project still needs to decide whether the actor reference and request identifier are appropriate, how long they are retained, and which operators can read them.

## Check every diagnostic path

- Apply the same field allowlist to application logs, trace spans, metric labels, exception handlers, crash reporters, command output, and support bundles.
- Sanitize before passing data to the first SDK or collector. Avoid raw object serialization and unreviewed exception messages.
- Test with harmless synthetic sentinel values such as `SYNTHETIC_VALUE_NEVER_LOG` and assert they are absent from every captured sink.
- Use bounded event names and attributes. Do not attach arbitrary user input as metric labels.
- If a defect has already emitted sensitive content, follow the incident process and treat existing log copies as part of the data inventory.
