# Resource ownership and error handling

## Give every disposable resource an owner

- The creator normally owns IDisposable resources unless an API explicitly
  transfers ownership. Document whether a supplied stream/reader remains open.
- Use a using statement, or a C# 8 using declaration, to cover both successful
  work and exceptions. Keep the scope as short as the lifetime requires.
- Use IAsyncDisposable and await using when cleanup genuinely needs asynchronous
  operations and the language/target supports them. Do not wrap synchronous
  disposal in Task.Run merely to make the API awaitable.
- Do not dispose shared or borrowed services that their container/caller owns.
  Avoid finalizers unless directly owning an unmanaged resource; prefer an
  appropriate SafeHandle and the established dispose pattern.

This complete method owns the reader returned by its factory; it never owns a
reader supplied implicitly by an unrelated caller:

```csharp
public static async Task<string?> ReadFirstOwnedAsync(
    Func<TextReader> openReader, CancellationToken cancellationToken)
{
    ArgumentNullException.ThrowIfNull(openReader);
    cancellationToken.ThrowIfCancellationRequested();
    using TextReader reader = openReader();
    return await reader.ReadLineAsync(cancellationToken).ConfigureAwait(false);
}
```

This is a .NET 8 example with System, System.IO, System.Threading and
System.Threading.Tasks imports. ThrowIfNull requires .NET 6 or an alternative
guard; the cancellation-aware reader overload also needs target API support.
For older targets use available APIs and state any reduced cancellation ability.

## Separate expected rejection from exceptional failure

Use TryParse or a small result contract for expected invalid user data. Throw
for violated API preconditions or exceptional failures according to the project
policy. Do not invent a generic Result library for one boolean decision. Avoid
using exceptions as a tight-loop branching mechanism.

1. Catch exceptions only where recovery, translation or an application boundary
   requires it. Keep the try block narrow enough to identify the operation.
2. Use `throw;` to rethrow while preserving the original stack. When translating,
   preserve the original exception as InnerException and give useful context.
3. Never replace a failed read/write with an empty success result. Do not catch
   Exception and continue as if persistence or cleanup succeeded.
4. Treat OperationCanceledException as cancellation only when the relevant
   operation/token supports that interpretation. Do not classify unrelated
   failures as cancellation merely because a token was eventually cancelled.
5. At a process/UI boundary, report sanitized diagnostics and an accurate exit
   status. Exception messages can contain filenames or sensitive input.

Disposal can fail. Understand which exception reaches the caller if both the
body and cleanup fail, especially for transactional writes. Do not claim that
disposing a stream commits an application transaction. Resource release,
durability and rollback are separate contracts.

The examples verify disposal counts on success, invalid data, pre-cancellation
and cancellation during an awaited read. Failure-path cleanup is part of the
observable contract, not an assumption inferred from happy-path output.

Reference: [asynchronous disposal](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-disposeasync).
