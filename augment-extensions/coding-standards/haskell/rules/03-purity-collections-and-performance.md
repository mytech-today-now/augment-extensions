# Purity, Collections, and Performance

## Keep transformations pure where practical

- Express domain logic as pure functions and pass inputs explicitly. Pure code is easier to test, reuse, reason about, and evaluate independently from files, clocks, environment variables, and network state.
- Put effects at clear boundaries. Read external input once, validate it into domain values, transform those values with pure functions, and perform output through a small effectful layer.
- Avoid `unsafePerformIO` in application code. It breaks the visible effect boundary and can make evaluation order, sharing, and tests surprising.
- Do not confuse purity with simplicity. Keep a direct imperative IO flow when it is easier to understand than an abstraction built only to avoid `IO`.

## Choose collection semantics deliberately

- Use lists for ordered sequences, incremental traversal, and interfaces that naturally consume elements one at a time. Remember that repeatedly appending to the end of a list can become quadratic.
- Choose arrays, maps, sets, sequences, vectors, or other containers according to ordering, lookup, update, strictness, and dependency requirements. `base` does not include every common collection library.
- Use folds that communicate the desired traversal. Check whether a fold retains an unevaluated accumulator when processing large input. A strict fold may control accumulator buildup, but it can also change evaluation behavior, so measure the real workload.
- Avoid converting between collections repeatedly without evidence that the conversion is needed.
- Keep laziness when it improves composition or streaming. Do not make every value strict by default.

## Diagnose space and time behavior

- Start with a clear implementation and representative measurements. Profile CPU and heap behavior on realistic inputs before changing evaluation strategy or adding parallelism.
- A space leak often comes from retaining a thunk or a reference to data that is no longer needed. Inspect heap profiles and retained closures instead of assuming that lazy evaluation is the cause of every memory problem.
- Use strict fields, `seq`, bang patterns, strict folds, or strict containers only for a measured reason and in the smallest scope that addresses it. Strictness can increase allocation, force work earlier, and alter termination behavior.
- Benchmark optimized builds with documented inputs and environments. A microbenchmark should isolate the operation being compared and should not replace end-to-end profiling.
- Re-run correctness tests after performance changes. For floating-point or concurrent code, account for changed evaluation and ordering behavior.

## Handle unbounded or streaming input consciously

- Consider memory use and backpressure when reading large files, parsing records, or processing network streams. Lazy IO can keep handles and file content reachable in surprising ways; prefer a project-approved streaming API where explicit resource scope and incremental consumption matter.
- Check whether downstream consumers retain each value before assuming a producer is memory bounded.
- Document buffering and ordering assumptions in APIs that expose streams or lazy values.

## References

See [sources.md](../sources.md) for the version-matched GHC User's Guide and profiling reference. Collection choice and strictness depend on the project's selected libraries and measured behavior.
