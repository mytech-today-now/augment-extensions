# 04 Errors and Resource Ownership

Kotlin does not require checked exception declarations. Make error ownership and resource lifetime visible at the boundary that can respond meaningfully.

## Choose the right failure contract

Use `require` for invalid arguments and `check` for invalid internal state when throwing an argument or state exception is the documented contract. Use typed results or domain errors when callers need to branch on expected failures. Do not use a generic exception for routine absence if the API can model that state directly.

Catch an exception only when the current layer can recover, add useful context, translate it into its public error contract, or report it safely. Preserve the cause when wrapping. Avoid catching `Throwable`, silently discarding errors, or logging the same failure at every layer. Never include secrets or untrusted multiline data in logs without an appropriate handling policy.

## Own resources deterministically

Close files, streams, cursors, sockets, and other closeable resources in the same scope that acquires them, or transfer ownership explicitly. Use the target's supported scoped resource helper, such as `use` for Kotlin/JVM closeable resources, or a `try`/`finally` pattern where required. Do not assume JVM resource APIs exist in common Kotlin code.

Keep cleanup in a `finally` path when it must run after success, ordinary failure, or cancellation. Avoid cleanup that masks the original failure. Verify close behavior in tests with a controllable local resource rather than depending on a live service.

## Keep exception translation at boundaries

Translate low-level exceptions when crossing a meaningful API boundary and retain the original cause for diagnosis. Do not catch and retry all exceptions. Retry only documented transient failures, with bounded attempts, cancellation support, and an idempotency contract.

For coroutine code, preserve `CancellationException` as cancellation. Do not convert it into an ordinary error result or success value. See [rule 05](05-concurrency-coroutines-and-flow.md) for cancellation ownership.

## Review checklist

- Select a failure representation that callers can act on.
- Close each acquired resource in the owning scope.
- Preserve the original cause and avoid logging secrets.

```kotlin
fun parsePort(raw: String): Int {
    val port = raw.toIntOrNull() ?: throw IllegalArgumentException("Port must be an integer")
    require(port in 1..65535) { "Port must be between 1 and 65535" }
    return port
}
```

The example makes both parsing failure and the accepted range explicit. Use the exception or result type that matches the surrounding API contract.
