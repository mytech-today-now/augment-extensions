# Control Flow, Iteration, and Performance

## Choose control flow for clarity

Use `if` and `else` for one scalar decision. Validate the condition before branching. Use `switch()` or a named lookup when a stable set of alternatives is clearer than nested conditionals. Keep early returns explicit when they simplify the main path.

Use `seq_along(x)` when iterating over positions and `seq_len(n)` when `n` may be zero. Avoid `1:length(x)`, which produces an unintended sequence for a zero-length vector. Check loop bounds and index types at the boundary.

## Prefer clear vector operations

R's vectorized functions are often concise and efficient. Prefer a direct operation such as `rowSums`, `pmax`, or a clear arithmetic expression when it communicates the transformation. Use `vapply()` when a typed simplification is useful; use `lapply()` when the result is naturally a list. Remember that `apply()` may coerce a data frame or mixed matrix to a common type.

Loops are appropriate when they make a sequential algorithm, early exit, state transition, or resource lifecycle easier to understand. Avoid replacing a clear loop with a dense expression solely to appear idiomatic. Avoid building a result by repeatedly growing a vector in a loop; preallocate when the required size is known or collect pieces in a list and combine once.

## Measure the real workload

Do not guess at bottlenecks. First use representative inputs and `system.time()` or the base profiling tools such as `Rprof()` to locate cost. Consider allocation and memory as well as elapsed time. A microbenchmark of a tiny synthetic input may not predict the application's actual workload.

Change the measured hotspot, then rerun representative correctness checks and measurements. Keep a readable implementation when the measured benefit is small. Optional packages such as `bench` or `profvis` can add specialized tooling, but are not part of base R.

## Avoid accidental complexity

Do not use `eval(parse(...))` to implement ordinary branching or lookup. Avoid global assignments, deep recursion for large inputs, and clever non-standard evaluation when a direct function interface will do. If an ecosystem API uses non-standard evaluation, clearly distinguish that behavior from base R and test the captured expressions.

## Practical checks

- Use `seq_along()` for vector positions and `seq_len()` for possibly empty ranges.
- Preallocate output when its size is known, then fill each position once.
- Measure representative inputs before changing a clear implementation.

```r
absolute_values <- numeric(length(values))
for (index in seq_along(values)) {
  absolute_values[[index]] <- abs(values[[index]])
}
```

References: [R Core, An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html), [R Core, The R Language Definition](https://cran.r-project.org/doc/manuals/r-release/R-lang.html), and the optional [Tidyverse style guide](https://style.tidyverse.org/).
