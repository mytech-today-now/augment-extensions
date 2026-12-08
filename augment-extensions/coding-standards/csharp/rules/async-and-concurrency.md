# Async, cancellation and concurrency

## Keep asynchronous work observable

- Return Task or Task<T> for ordinary async APIs. Callers need a completion and
  exception channel. Avoid async void except required event-handler contracts.
- An async void event handler must handle/report exceptions at that event
  boundary; callers cannot await it or reliably catch its asynchronous failures.
- Await tasks or explicitly transfer supervision to a bounded lifetime owner.
  Fire-and-forget calls can outlive dependencies and lose exceptions.
- Avoid .Result, Wait and GetAwaiter().GetResult() on asynchronous I/O paths.
  Blocking can deadlock a captured context and consume thread-pool capacity.
- Task.Run is for justified CPU-bound offloading, not a wrapper around every
  asynchronous I/O call. Respect UI scheduling and request-host lifetime rules.

Use ValueTask only when a measured allocation benefit justifies its more
restrictive consumption contract. In general consume a returned ValueTask once;
do not cache it or repeatedly await it as if it were always a reusable Task.
Prefer Task for a new API unless the underlying contract gives a clear reason.

## Propagate cancellation through the owned operation

Accept CancellationToken at a natural public operation boundary and pass it to
every cancellable child operation. Check it in long CPU loops at useful bounds.
Dispose owned CancellationTokenSource objects. Preserve the caller's token when
reporting cancellation. Timeouts, explicit cancellation and ordinary faults may
need distinct user-facing outcomes.

```csharp
public static async Task<int> ReadCountAsync(
    TextReader reader, CancellationToken cancellationToken)
{
    int count = 0;
    while (await reader.ReadLineAsync(cancellationToken).ConfigureAwait(false)
        is string line)
    {
        cancellationToken.ThrowIfCancellationRequested();
        if (line.Length > 0) count = checked(count + 1);
    }
    return count;
}
```

This uses cancellation-aware reader APIs available since .NET 8 and borrows its
reader. The owner disposes it. Cancellation is cooperative, not thread
termination or automatic transaction rollback. Check cancellation before
opening expensive resources if pre-cancelled input should have no acquisition
side effects. Test cancellation after acquisition as well.

## Context and shared state

ConfigureAwait(false) is suitable in general-purpose library code that does not
need a caller's synchronization context. Application code that updates UI state
may need that context. Do not mandate ConfigureAwait(false) across all code or
claim it makes operations run in parallel. Apply the repository's library versus
application policy and inspect callbacks that may rely on context.

- Protect a whole shared invariant, not just an individual field. Choose a lock,
  SemaphoreSlim for an async critical section, immutable snapshots, channels or
  concurrent collections from actual ownership and throughput requirements.
- Do not await inside a synchronous lock. Release an acquired semaphore in
  finally, and do not release it if acquisition was cancelled or failed.
- ConcurrentDictionary makes its operations safe; delegate factories can still
  run multiple times. Avoid irreversible work in a factory without coordination.
- Bound parallelism and input queues. Task.WhenAll does not impose a concurrency
  limit. Observe all task failures according to the application's error policy.
- Avoid sleeps as synchronization in tests. Use completion signals to establish
  that work started, then request cancellation and await the complete shutdown.

References: [async return types](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types),
[ConfigureAwait guidance](https://devblogs.microsoft.com/dotnet/configureawait-faq/).
