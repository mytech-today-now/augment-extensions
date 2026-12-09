# Asynchrony and concurrency

## Model asynchronous work with Futures and Streams

Use `Future<T>` for one eventual result and `Stream<T>` for zero or more asynchronous events. Prefer `async` and `await` when sequential control flow, error handling, or cleanup matters. Return a future from the method that owns the operation so callers can await and handle it. Do not create an unobserved future for work whose failure matters.

Start independent operations together only when they do not depend on each other's results or ordering. Use `Future.wait` when the combined completion and error behavior matches the requirement. Add a timeout only as a caller-facing deadline; a timeout does not automatically stop the underlying operation.

```dart
Future<int> sum(Stream<int> values) async {
  var total = 0;
  await for (final value in values) {
    total += value;
  }
  return total;
}
```

## Give errors an owner

Catch asynchronous errors at a layer that can recover, translate, or report them. Preserve the original error and stack trace when rethrowing or wrapping. Do not convert a failed future into a successful default value unless that fallback is part of the API contract.

For streams, define how listeners receive errors and completion. Avoid broadcast streams unless multiple independent listeners are required and the event-loss semantics are understood. A single-subscription stream can make ownership and delivery easier to reason about.

## Close stream subscriptions

Retain a `StreamSubscription` when code controls a long-lived listener. Cancel it when the owner finishes or is disposed, and await the cancellation future when cleanup completion matters. Prefer `await for` for sequential consumption; breaking or leaving the loop cancels its subscription.

## Use isolates for CPU work that needs parallel execution

Futures and streams organize asynchronous work on an isolate's event loop; they do not make synchronous CPU work parallel. Consider an isolate for expensive computation that would block other work. Measure the transfer, startup, and memory cost before adding a worker for small tasks.

Isolates have separate memory and communicate by messages. Send only supported or deliberately transferable values, keep worker inputs and outputs explicit, and handle worker errors and shutdown. Platform support varies; check the target runtime before depending on isolate APIs.

## State cancellation limits plainly

A Dart `Future` does not have universal built-in cancellation. A timeout or a caller no longer awaiting the result does not guarantee that the source operation stopped. Use cancellation facilities offered by the specific API, cancel stream subscriptions, close owned controllers, or design an explicit cancellation signal for work you own.

## Review checklist

- Are asynchronous failures observed by the layer that owns recovery or reporting?
- Can listeners, controllers, timers, and workers outlive their owner?
- Does a timeout only bound waiting, or does the underlying API support real cancellation?
- Is isolate work large enough to justify message transfer and lifecycle complexity?
