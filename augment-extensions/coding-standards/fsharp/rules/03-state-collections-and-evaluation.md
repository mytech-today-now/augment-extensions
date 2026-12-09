# State, Collections, and Evaluation

## Prefer values that do not change

Use immutable `let` bindings, records, and collections by default. Express state changes as functions that return the next value so transitions can be inspected and tested. Use `mutable`, arrays, `ref`, or mutable .NET collections when profiling, interop, or a stateful protocol gives a concrete reason.

- Keep mutable values local and short-lived.
- Do not expose mutable implementation state when a read-only API is sufficient.
- Document ownership and synchronization for mutable values crossing threads or API boundaries.
- Avoid mutable module-level state that makes call order, tests, or concurrent use observable.

## Match a collection to its access pattern

- Use lists for immutable, linked data with convenient prepend and pattern matching.
- Use arrays for indexed, contiguous data and APIs that require arrays.
- Use `Map` and `Set` for immutable keyed lookup and membership with ordered keys.
- Use `Dictionary` or other mutable .NET collections when mutation or a specific interop type is required.
- Use sequences for deferred or streamed computation when the source and consumers benefit from lazy evaluation.

These are tradeoffs, not rules to convert every collection. Consider size, access pattern, ordering, allocation, and public API requirements. Measure representative workloads before replacing a clear implementation for performance.

## Treat sequences as deferred work

A sequence pipeline may run only when it is enumerated. Re-enumerating can repeat I/O, expensive work, or side effects, and can observe different source state. Keep sequence transformations pure. Materialize with `Seq.toArray`, `Seq.toList`, or another appropriate collection when you need a stable snapshot or repeated access.

```fsharp
let selectedNames (items: seq<string * int>) =
    items
    |> Seq.filter (fun (_, count) -> count > 0)
    |> Seq.map fst
    |> Seq.toArray
```

Do not hide side effects in `Seq.map`, `Seq.filter`, or other lazy transformations. Avoid converting to an array or list without a need, since materialization allocates and consumes the source.

## Optimize after measurement

Check algorithmic complexity and allocation first. Use benchmarks representative of the supported runtime, input sizes, and concurrency. Keep optimizations isolated and verify they preserve ordering, error behavior, and numeric results. Do not infer performance from collection names or microbenchmarks alone.
