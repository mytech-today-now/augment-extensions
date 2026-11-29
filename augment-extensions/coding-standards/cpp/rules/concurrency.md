# Concurrency and deterministic lifetime

Prefer avoiding shared mutable state. For shared state, define which mutex or atomic protocol protects each invariant and how workers terminate. A passing stress test does not prove the absence of data races. `volatile` is not a synchronization mechanism.

1. Keep a thread's referenced state alive until that thread has finished. Join normal application workers instead of detaching them. Handle thread-creation failure and exceptions during subsequent setup.
2. Use scoped lock ownership: `lock_guard` for a simple critical section, `unique_lock` when waiting or explicitly releasing is needed, and `scoped_lock` (C++17) for acquiring multiple mutexes without ad hoc ordering.
3. Keep critical sections short. Avoid invoking unknown callbacks, blocking I/O, or destructors with unknown locking behavior while holding a lock. Document a lock order when several locks participate.
4. Wait on a predicate protected by the same mutex as its state. Spurious wakeups and notifications before waiting are allowed. Set state under the lock, then notify; never depend on a sleep to make another thread ready.
5. Make shutdown wake blocked waiters and define whether pending work drains or is cancelled. Bound queues and work when input is untrusted.

```cpp
// C++11: fragment inside a class; all accesses to ready use this mutex.
// std::unique_lock<std::mutex> lock(mutex);
// condition.wait(lock, [&] { return ready || stopping; });
// if (stopping && !ready) return;
```

The complete [concurrency example](../examples/concurrency.cpp) starts one worker, communicates with a predicate, transports application exceptions through `exception_ptr`, and joins before releasing state. The stop guard is constructed after the join guard so exceptional unwinding requests shutdown before joining. Its regression checks use observable results and bounded CTest timeouts, not scheduling delays.

## Thread wrappers and cancellation

Destroying a joinable `std::thread` terminates the process. In C++17, use a well-scoped join guard or an existing tested worker abstraction and ensure every exit path joins. A guard that joins can block forever if shutdown cannot reach the worker, so inspect both lifetime and protocol.

In C++20, `jthread` provides stop request and join behavior on destruction when joinable. Stop requests are cooperative; code must observe them. A token does not interrupt arbitrary blocking I/O or a plain condition-variable wait. Use an appropriate stop-aware operation, explicit notification, or bounded external operation. Do not mechanically replace `thread` with `jthread` and claim cancellation is solved.

## Atomics have a narrow contract

Use a mutex for multi-field invariants unless a justified atomic design is simpler and reviewed. Atomic access to a flag does not automatically make unrelated non-atomic data safe. Default sequential consistency is a useful starting point; weaker orderings require an explicit happens-before argument and lifetime/reclamation plan. Lock-free operations are not necessarily wait-free or faster.

Avoid handwritten double-checked locking. Use function-local static initialization (thread-safe since C++11) or `call_once` where those semantics fit. Shared pointer reference counts protect ownership bookkeeping, not concurrent reads and writes of the same managed object.

References: [Core Guidelines concurrency rules](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-concurrency), [condition-variable wait](https://eel.is/c++draft/thread.condition.condvar), [jthread](https://eel.is/c++draft/thread.jthread.class), and [ThreadSanitizer limitations](https://clang.llvm.org/docs/ThreadSanitizer.html).
