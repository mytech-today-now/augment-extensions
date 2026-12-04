# Concurrency and async

## Choose a model that fits the project

- Start with the project's current runtime, thread model, and dependencies. Rust does not require one async runtime for every application.
- Use standard threads, scoped threads, channels, atomics, or synchronization primitives when they match the task and existing architecture. Introduce a third-party async runtime only when the project needs its I/O model, scheduler, or ecosystem.
- Use message passing to transfer ownership when shared mutable state would complicate invariants. For shared access, use the synchronization primitive that matches the actual sharing and mutation pattern.
- Make lock ownership, lock order, and poisoning behavior explicit. Keep critical sections short, and do not hold a blocking mutex across an `.await` unless the runtime and design explicitly support that use.

## Respect `Send`, `Sync`, and task ownership

- Add `Send` or `Sync` bounds only when values cross the relevant thread or task boundary. Let the compiler derive auto traits from safe field types.
- Do not implement `Send` or `Sync` unsafely to silence a compiler error. A manual implementation must prove the documented thread-safety invariants for every safe caller.
- Keep handles to spawned work when the parent must observe completion, failure, or cancellation. Avoid detached work with an unclear owner or shutdown path.
- Prefer structured lifetimes for child work. Define who joins tasks, closes channels, releases resources, and reports child failures.

## Treat async as cooperative and cancellable

- Keep blocking file, network, and CPU-heavy operations off an async executor thread using the project's documented mechanism.
- Review state at each `.await`. A future may be dropped while waiting, so partial work must not leave a resource locked, an operation half-applied, or data consumed without a recovery contract.
- Propagate cancellation and shutdown through owned task handles or the runtime's established signal mechanism. Decide whether cancellation rolls back, checkpoints, or leaves an idempotent partial result.
- Await child tasks when their completion matters and inspect their error or join result. Keep runtime-specific APIs within the project's chosen runtime boundary.

Consult the Rust Book chapters on [concurrency](https://doc.rust-lang.org/book/ch16-00-concurrency.html), the standard library documentation, and the [Async Book cancellation guidance](https://rust-lang.github.io/async-book/part-guide/more-async-await.html). Verify runtime-specific behavior against the runtime version configured by the project.
