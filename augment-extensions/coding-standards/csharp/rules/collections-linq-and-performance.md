# Collections, LINQ and measured performance

## Choose semantics before syntax

- Use arrays or List<T> for ordered indexed data, Dictionary<TKey,TValue> for
  keyed lookup, and HashSet<T> for membership when those contracts fit.
- Specify the comparer for textual keys. Protocol names often need Ordinal or
  OrdinalIgnoreCase; user-facing sorting may need an explicit culture instead.
- Return the narrow collection contract callers need. Do not promise a frozen
  snapshot by returning a mutable object through a read-only interface.
- Know the complexity and mutation behavior. Avoid removing List elements
  during foreach or assuming enumeration is stable under concurrent mutation.

## Treat IEnumerable as a computation boundary

LINQ pipelines are often deferred. The source can change, perform I/O, have side
effects or fail when enumerated. A pipeline is not automatically a cached result.
Before calling Count and then iterating, consider whether that enumerates an
expensive or single-use source twice. Use collection Count/Length when available,
Any for an existence question, or materialize once when a stable snapshot is
actually required. Do not add ToList to every query as a universal performance fix.

```csharp
public static int SumLargeQuantities(IEnumerable<Quantity> quantities)
{
    ArgumentNullException.ThrowIfNull(quantities);
    int total = 0;
    foreach (Quantity quantity in quantities.Where(item => item.Value >= 2))
        total = checked(total + quantity.Value);
    return total;
}
```

This .NET 8 excerpt imports System.Collections.Generic and System.Linq. It
enumerates once and fails explicitly on arithmetic overflow. For a provider-backed
IQueryable, inspect translation and query count; ordinary LINQ-to-objects advice
does not prove database performance. EF Core is relevant only if already in use.

## Optimize a measured bottleneck

1. State the workload, input size, latency/allocation budget and baseline.
2. Profile an appropriate Release build; distinguish cold start, warm throughput
   and I/O delays. Keep benchmark setup and generated input outside timed work.
3. Choose the smallest change that improves the measured requirement.
4. Check error paths, readability and cross-platform behavior after the change.

Avoid repeated string concatenation in substantial loops; consider StringBuilder
when measurements and output size justify it. Do not replace clear short string
interpolation mechanically. Prefer streaming bounded data when retaining the
entire input is unnecessary, and materialize when the caller requires stable
repeatable results. Count allocations only under a reproducible workload.

Span<T>/ReadOnlySpan<T> require compatible compiler and library support, carry
strict lifetime restrictions, and cannot simply replace every array or string.
Check the selected language version's restrictions around ref structs and async
boundaries. Pooling adds ownership: return rented buffers in finally, avoid use
after return, track the logical length and clear sensitive data where required.
Never expose a rented array to a caller after returning it to the pool.

Reference: [multiple enumeration analysis](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1851).
