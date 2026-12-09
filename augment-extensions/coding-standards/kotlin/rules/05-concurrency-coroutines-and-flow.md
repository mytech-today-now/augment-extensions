# 05 Concurrency, Coroutines, and Flow

Kotlin language support for suspension is separate from the higher-level coroutine builders, scopes, dispatchers, and Flow APIs supplied by `kotlinx.coroutines` or another library. Add and use such a library only when the consuming project selects it.

Structured concurrency means the owning scope defines child coroutine lifetime and how child completion or failure affects the parent operation.

## Give each coroutine an owner

Launch related child work inside a scope whose lifetime matches the operation or owning component. Prefer `coroutineScope` for a function that must wait for its children. Avoid `GlobalScope`, detached jobs, and scopes created only to escape a caller's lifetime. A longer-lived scope must have an explicit owner and cancellation path.

Use `async` only when independent results are needed concurrently and consume each `Deferred` with `await`. Use `launch` for scoped work whose result is not returned. Keep synchronous work synchronous unless the project has a reason to introduce an asynchronous boundary.

## Preserve cancellation and failures

Cancellation is cooperative. Ensure long-running loops and blocking boundaries can observe or respond to cancellation. Do not swallow `CancellationException`; perform cleanup and rethrow it. A child failure may cancel its parent and siblings under the selected scope policy, so test the behavior that the operation promises.

Use a dispatcher appropriate to the target and workload. Do not assume an Android main dispatcher, JVM IO dispatcher, or thread pool is available to common source code. Prefer the existing project's dispatcher ownership policy rather than switching context in every repository method.

## Use Flow according to its contract

Treat a `Flow` built with `flow {}` as cold: collection can run its upstream work again. Select a hot or state-sharing type only when the required replay, buffering, lifetime, and subscriber behavior are explicit. Keep Flow collection within the owning scope and handle completion, failure, and cancellation at the appropriate layer.

Respect Flow context preservation. Use `flowOn` to move upstream work where supported instead of emitting from an unrelated context inside a flow builder. Avoid collecting the same cold flow repeatedly when that would duplicate expensive or side-effecting work.

## Keep optional dependencies explicit

The examples' structured aggregation file imports `kotlinx.coroutines`. Use the version already selected by the consuming project and verify its platform support. Do not copy this dependency into a common source set unless the project's targets and dependency configuration support it.

## Review checklist

- Keep child work inside the operation or lifecycle that owns it.
- Await every `Deferred` whose result is part of the operation.
- Preserve cancellation and use a dispatcher supported by the target.

```kotlin
suspend fun loadPair(): Pair<String, String> = coroutineScope {
    val left = async { "left" }
    val right = async { "right" }
    left.await() to right.await()
}
```

This snippet requires the selected coroutine library and imports `async` and `coroutineScope` from that library. It uses no detached scope or IO.
