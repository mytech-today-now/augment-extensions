# Safe Execution and Control Flow

Keep one auditable path from proposal to outcome. Do not let control flow skip validation, authorization, or result handling because a model response looks plausible.

## Maintain distinct states

Use explicit states appropriate to the system, for example:

`requested -> validated -> authorized -> dispatched -> result_received -> verified`

Terminal alternatives may include `invalid`, `denied`, `unavailable`, `failed`, `timed_out`, `cancelled`, or `uncertain`. A request is not execution. Dispatch is not completion. A response is not independent verification.

```text
requested -> validated -> authorized -> dispatched -> result_received
                                                  -> failed | uncertain
result_received -> verified only after an independent check when required
```

Before dispatch, resolve the registered handler, validate current arguments, authorize the current principal and target, and apply configured budgets. Record the decision. After execution, normalize the response, handle untrusted output, reconcile side effects if needed, and report only the state supported by evidence.

## Bound resources in the consuming system

Set limits for calls per task, total and per-call time, retries, concurrency, response size, and relevant provider or downstream budgets. Configure them from the consuming system's needs and current provider or service documentation. This module does not prescribe universal numbers.

Enforce limits in the trusted dispatcher or service boundary, not only in the prompt. Bound parsing and serialization too. Reject or safely truncate output only when truncation preserves the documented result contract and is clearly reported. Never silently discard fields required to interpret a result.

## Handle cancellation, timeout, and repetition

- Propagate cancellation to supported handlers and stop scheduling new work. A cancellation request does not prove that an in-flight external action stopped.
- Apply a deadline to the complete operation. If the deadline expires after dispatch and the external system cannot establish its state, report an uncertain side effect and reconcile before retrying.
- Treat repeated proposals as possible duplicates. Use a trusted idempotency key bound to the action, principal, and target when the service supports it. Do not accept a model-supplied key as proof of uniqueness.
- Retry only when the error is transient and repeating the operation is safe under the service contract. Respect consuming-system limits, backoff policy, and any `Retry-After` behavior documented by the dependency.
- Keep concurrent work within the caller's policy and downstream capacity. Do not assume model-generated parallel calls are independent or authorized together.

## Control partial effects

Prefer read-only operations or transactional APIs where they fit. For multi-step writes, define which steps may have committed before dispatch and how to detect, compensate, or resume partial progress. Persist a durable operation identifier if recovery across process failure is required. Report each independently observable effect.

Exactly-once execution is not a general property of retries. Use a service-supported idempotency contract or reconcile current external state. If the outcome is uncertain, preserve that uncertainty and avoid claiming success or replaying a potentially harmful request blindly.

## Keep retrieved content inside its trust boundary

Tool results can include prompt injection, malicious markup, or data that changes model behavior. Treat returned content as untrusted input on the next model turn. Label its source, limit the fields and size that are passed onward, remove unnecessary secrets, and keep system instructions and authority decisions separate from retrieved text. Filtering or quoting text does not replace application-side authorization.
