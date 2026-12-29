# Tool Calling Rules Index

Use these rules to keep a model's proposed tool call separate from the application's trusted decision and execution path.

## Lifecycle

1. **Select** a tool from a current, trusted registry. Reject unknown or stale definitions.
2. **Parse and validate** the complete proposal against the registered schema and application constraints.
3. **Authorize** the specific caller, action, and target using trusted identity and current policy.
4. **Bound and execute** the operation under consuming-system limits, cancellation behavior, and side-effect controls.
5. **Handle the result** as untrusted data, normalize failures, and record a privacy-safe event.
6. **Verify when required** using independent evidence, then report the observed state without upgrading a request or response into proof.

Each step may terminate with a distinct outcome. Record requested, denied, failed, timed out, cancelled, uncertain, executed, and verified states accurately.

```text
proposed -> validated -> authorized -> dispatched -> result_received -> verified
invalid | denied | unavailable | failed | timed_out | cancelled | uncertain
```

## Rule map

- [01 Contracts and Selection](01-contracts-and-selection.md) covers names, descriptions, input/output schemas, failure contracts, registry selection, and provider adapters.
- [02 Validation and Authorization](02-validation-and-authorization.md) covers strict parsing, application constraints, trusted permissions, least privilege, and human review.
- [03 Execution and Control Flow](03-execution-and-control-flow.md) covers limits, concurrency, timeouts, cancellation, repeated calls, idempotency, partial effects, and injection boundaries.
- [04 Errors and Recovery](04-errors-and-recovery.md) covers typed failures, bounded responses, retry safety, backoff, and uncertain outcomes.
- [05 Observability and Privacy](05-observability-and-privacy.md) covers correlated events, safe metadata, redaction, and state reporting.
- [06 Testing and Evaluation](06-testing-and-evaluation.md) covers contract, policy, boundary, fault, privacy, and evidence testing.

## Boundary checklist

- The model proposes a tool name and arguments. Trusted application code owns the registry, identity, capability set, policy, limits, and dispatcher.
- Schema validity is not authorization. Authorization is checked for the current action and target at the execution boundary.
- Tool output may contain hostile instructions or sensitive data. Treat it as untrusted content and limit what enters later prompts, logs, or tools.
- A transport acknowledgement, tool response, or generated claim is not independent verification of an external state change.
- Numeric limits, approval conditions, retention periods, provider behavior, and deployment guarantees come from the consuming system, not this module.
