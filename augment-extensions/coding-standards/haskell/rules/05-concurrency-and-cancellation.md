# Concurrency and Cancellation

## Add concurrency for a stated need

- Keep sequential code until independent work, responsiveness, or measured throughput justifies concurrency or parallelism.
- Identify whether the problem needs concurrency, where tasks make progress independently, or parallelism, where work executes simultaneously to reduce elapsed time. These are related but distinct concerns.
- Record ordering, shared-state, retry, timeout, and failure semantics before choosing threads or a library.
- Prefer the application's existing concurrency abstraction. GHC provides threads and STM, while packages such as `async` are separate dependencies and are not part of every Haskell environment.

## Give child work an owner

- Keep track of every spawned thread or asynchronous task. Define how it is joined, cancelled, supervised, and reported when its parent exits.
- Propagate cancellation and failures to the scope that owns the task. Do not detach background work unless the process intentionally owns its full lifecycle.
- Use timeouts as an explicit policy with a documented result. A timeout is not proof that the underlying operation was cancelled safely.
- Keep blocking calls from starving a runtime capability. Use the documented blocking APIs and test the behavior under the actual runtime and target.
- Avoid timing-based tests that depend on `threadDelay` to guess when work is complete. Coordinate with synchronization primitives or expose a deterministic completion signal.

## Protect shared state with a clear invariant

- Prefer immutable values passed between tasks. When state must be shared, choose one synchronization mechanism and document the invariant protected by it.
- Use `MVar`, atomic references, or STM according to the coordination needed. STM transactions should describe state changes and retries without performing IO inside the transaction.
- Keep STM transactions small and retry conditions understandable. A retry should depend on state that can change; otherwise the operation can block indefinitely.
- Avoid a mixture of locks and STM for the same state unless the locking protocol and lock order are explicit and reviewed.

## Treat asynchronous exceptions as control flow

- Understand that asynchronous exceptions can arrive between ordinary operations. Use bracketed resource management and the project's cancellation-safe abstractions.
- If masking is required to protect a short invariant, mask only the smallest region and restore interruptibility around blocking work where appropriate.
- Do not swallow asynchronous exceptions with a broad handler or convert cancellation into success.
- Add tests for task failure, cancellation, timeout, and cleanup on each concurrency path the application relies on.

## References

See [sources.md](../sources.md) for the GHC 9.14.2 User's Guide sections on concurrent Haskell, STM, runtime options, and exceptions. Verify the matching guide and package documentation for the project's compiler and concurrency libraries.
