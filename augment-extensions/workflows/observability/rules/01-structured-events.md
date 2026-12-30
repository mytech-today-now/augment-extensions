# Structured Events

Record enough context to reconstruct a run's important transitions without turning every internal detail into a permanent log.

## Name events and define fields

- Use stable event names such as `run.started`, `stage.completed`, `model.call.failed`, `decision.recorded`, and `run.cancelled`. Document what each event means and when it is emitted.
- Use consistent field names and types within the consuming project. A JSON object or JSON Lines stream can be convenient for text records, but no particular encoding or library is required.
- Include an explicit timestamp and timezone, such as an RFC 3339 timestamp with `Z` or a numeric offset. Do not imply that a local clock is synchronized unless that is known.
- Where they help interpretation, include severity, component or stage, run correlation ID, outcome, and duration with a documented unit.
- Add a request or attempt ID when a run contains multiple calls. Prefer opaque, scoped identifiers that do not encode a person, account, prompt, or other sensitive value.
- Keep field meanings stable. Version a schema when consumers need to distinguish incompatible changes, and document how unknown fields are handled.

## Cover important transitions

Consider start, progress checkpoints, retries, completion, failure, cancellation, and timeout events. Record a transition once at the boundary that knows it occurred. A retry record should identify the attempt and its relation to the run without copying a full request or response.

Avoid duplicated context that can drift. Repeat a small correlation field on each independent record only when records may be viewed or transported separately. Keep large or sensitive context out of routine events.

## Bound detail and verbosity

- Keep attributes small, useful, and drawn from bounded sets where practical. Do not use user content, arbitrary URLs, or unbounded error text as metric labels.
- Avoid recording values already available from a referenced run record unless repetition improves stand-alone diagnosis.
- Choose verbosity and sampling based on the diagnostic question and data risk. If sampling, document what is omitted and retain enough approved context for relevant failures, cancellations, timeouts, retries, and material decisions.
- Preserve error type and safe context. Store a short, reviewed error summary rather than raw stack data or arbitrary provider payloads by default.

## Represent value state honestly

Define how the project represents absent, unknown, unavailable, estimated, and measured values. Omit an optional field or label its state explicitly. Do not turn missing duration, usage, or cost into zero. Include units and provenance where a number could otherwise be ambiguous.

## Illustrative shape

The following fields are optional examples, not a required schema:

```json
{
  "event": "stage.completed",
  "timestamp": "2030-03-14T12:30:05Z",
  "severity": "info",
  "component": "planner",
  "stage": "outline",
  "run_id": "run-demo-0042",
  "outcome": "completed",
  "duration_ms": 820
}
```

Every value above is synthetic. A consuming project must define its own field names, accepted values, identifier policy, and timestamps.
