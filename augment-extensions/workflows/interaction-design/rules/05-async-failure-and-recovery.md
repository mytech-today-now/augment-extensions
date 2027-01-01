# Async Failure and Recovery

## Model time as part of the interaction

When an action waits for work, define its pending feedback, expected completion condition, and safe next actions. Consider slow or failed requests, stale responses, duplicate activation, invalid input, relevant connectivity loss, and concurrent changes. Apply only the cases that fit the product.

Keep these concepts distinct:

- **Pending** means work has started and no final result is known.
- **Success** means the authoritative outcome is confirmed.
- **Failure** means the attempt did not produce the requested outcome.
- **Stale** means a result no longer applies to the current user intent or data version.
- **Cancelled** means the product confirms that further work was stopped or can no longer affect the result.

Do not present timeout, local cancellation, or loss of a connection as proof that a remote side effect did not occur.

## Prevent duplicate and contradictory work

For each write action, state what repeat activation does. Disable, coalesce, deduplicate, or safely repeat the action according to the operation and product contract. Use an idempotency or request identity mechanism when the system provides one. Do not silently send duplicate non-idempotent writes.

When requests overlap, define which result is authoritative. Tie a response to the intent or data version that produced it. Ignore or reconcile stale results so an older response cannot overwrite newer input or show feedback for a different action. When a remote update conflicts with a concurrent change, preserve both the user's draft and the authoritative server state until the project defines a safe resolution.

## Preserve input and offer recovery

On validation or request failure, retain user input unless the project gives a clear reason it cannot be retained. Associate validation feedback with the affected field and explain how to correct it. For recoverable errors, say whether retry is safe, whether the action will repeat a side effect, and what data will be resubmitted.

If connectivity is relevant, distinguish an offline state from a failed request and document what can still be done. Do not queue or replay writes without a product-defined rule. If an action can be cancelled, describe the cancellation point and whether already committed work needs a separate undo or compensation.

## Close every path

For delay, failure, stale response, cancellation, and concurrent update paths, verify that:

- Feedback describes the current authoritative state.
- The next safe action is visible, enabled, or clearly unavailable.
- User-entered data is retained or its loss is explained before it occurs.
- Repeated activation cannot create an unintended duplicate side effect.
- Leaving and returning to the interaction does not imply a result that was never confirmed.

If the product has no safe recovery behavior, record the limitation and ask the owner to decide before implementing a misleading success or recovery path.
