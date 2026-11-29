# Concurrency and Isolation

Use these rules for async APIs, shared state, task ownership, and migration diagnostics.

## Read concurrency settings before changing code

- Distinguish compiler version, Swift language mode, strict-concurrency checking, enabled upcoming features, and default actor isolation per target. Swift 6 mode requires full checking; a Swift 6 compiler does not force every target into that mode. Follow the [migration guide](https://www.swift.org/migration/documentation/swift-6-concurrency-migration-guide/enabledataracesafety/) for the selected tools.
- Swift 6.2 implements [SE-0461](https://github.com/swiftlang/swift-evolution/blob/main/proposals/0461-async-function-isolation.md), including caller-isolation behavior under `NonisolatedNonsendingByDefault` and the explicit `@concurrent` option. It also implements [SE-0466](https://github.com/swiftlang/swift-evolution/blob/main/proposals/0466-control-default-actor-isolation.md), which lets a target choose default actor isolation. These are configured features, not universal assumptions about Swift code.
- Do not assume `async` means parallel or background execution. Do not infer the executor of an unannotated async function without checking its toolchain and settings. `await` marks a possible suspension, not a guaranteed context switch.
- Keep diagnostics visible. Treat `@unchecked Sendable`, `nonisolated(unsafe)`, `@preconcurrency`, and unsafe executor assumptions as narrowly reviewed migration/interoperability exceptions with a documented proof, owner, and removal plan. They are not routine fixes.

## Prefer structured work and explicit ownership

1. Use `async let` for a small known set of independent child operations and task groups for a dynamic set. Child lifetimes stay within the scope, and cancellation propagates through the task hierarchy.
2. Bound concurrency and buffered input. A task group does not impose a useful business limit simply because it is structured. Avoid one task per element for an unbounded input stream.
3. Use unstructured `Task` only where a synchronous boundary or independent lifetime needs it. Record who awaits or cancels its handle. Dropping a handle does not cancel the operation. Do not assume parent cancellation automatically governs an unstructured task.
4. Avoid `Task.detached` as a shortcut to fix isolation diagnostics or move CPU work off a UI executor. Detached work does not inherit actor isolation and task-local context in the same way, and needs explicit lifetime/cancellation policy.
5. Never block a cooperative executor with semaphores or synchronous waits for async results. Adapt callback APIs with checked continuations when suitable; resume exactly once and design cancellation races explicitly.

## Protect invariants, not just memory

- Isolate shared mutable state in an actor or a project-approved synchronization primitive. `Sendable` describes safe transfer/sharing across isolation boundaries; it is not a lock and does not make arbitrary mutable references safe.
- Prefer immutable, checked `Sendable` values at boundaries. A struct's stored references and generic constraints still matter. Let the compiler check declared conformances instead of adding `@unchecked` by habit.
- Actor methods can interleave at suspension points. Capture the information needed, await, then revalidate assumptions before committing. Keep a read-check-write invariant in one synchronous actor-isolated segment when possible. Actors do not guarantee FIFO request processing or transactional atomicity across `await`.
- Use global actors such as `@MainActor` when they express actual state ownership. Actor isolation is a correctness boundary, not a guarantee that expensive work becomes cheap or that all platforms have identical UI/thread behavior.

```swift
actor Counter {
    private var count = 0

    func increment() throws -> Int {
        try Task.checkCancellation()
        guard count < Int.max else { throw CounterError.full }
        count += 1
        return count
    }
}

enum CounterError: Error { case full }
```

The method has no suspension between checking and updating actor state. A caller outside the actor uses `try await counter.increment()` in an async context.

## Make cancellation part of the API contract

- Cancellation is cooperative. Check it before expensive work, between bounded batches, and before a cancellable commit. Propagate `CancellationError` unless the boundary intentionally translates it.
- A cancellation check cannot undo effects or guarantee that cancellation arriving immediately afterward prevents a commit. Specify commit semantics and use idempotency/reconciliation where external effects require them.
- Cancellation handlers can race with operation code. Keep their state synchronized; do not mutate actor state synchronously from an arbitrary cancellation handler. Check cancellation before registering work and handle cancellation before registration completes.
- For streams and continuations, end producers, unregister callbacks, and release resources when the consumer finishes. Tests should prove completion and cleanup rather than wait for arbitrary sleeps.

[Inventory.swift](../examples/Inventory.swift) demonstrates isolated reservations, structured children, and deterministic cancellation before mutation. Source facts: [Swift concurrency](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/). Memory safety does not prove freedom from deadlocks, stale decisions, ordering errors, or incorrect external effects.
