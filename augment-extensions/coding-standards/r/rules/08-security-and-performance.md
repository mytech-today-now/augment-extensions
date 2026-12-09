# Security and Performance

## Treat external input as untrusted

Validate external text, file paths, serialized objects, and package inputs before using them. Normalize paths against an explicitly selected root and reject paths that escape it. Apply size and resource limits before parsing large files. Avoid using `eval(parse())` on external strings.

Do not `source()` code from an untrusted location. Treat `.RData`, `.rda`, `.rds`, `serialize()`, and `unserialize()` inputs as serialized R objects, not plain text. Verify provenance, integrity, size, and expected structure; prefer a schema-explicit interchange format when sharing data across trust boundaries. `load()` places multiple named objects into an environment, so use an isolated environment when loading a trusted workspace and inspect the names it returns.

Use `system2()` with a fixed executable and separately supplied arguments when a subprocess is required. Do not build shell commands by pasting together untrusted input. Check exit status and avoid printing credentials or sensitive paths. Read secrets from the environment or a dedicated secret provider selected by the deployment; never place them in source files, examples, or logs.

For packages, avoid unexpected installation, network access, or changes to user state during load. Keep namespace initialization minimal. Review compiled code and external interfaces as separate security boundaries.

## Measure before optimizing

Profile representative workloads with base tools such as `Rprof()` or measure a focused operation with `system.time()`. Validate the same outputs before and after a performance change. Consider allocations, copies, and peak memory in addition to elapsed time. Do not choose a complex algorithm based only on a synthetic benchmark.

Vectorization can improve clarity and speed, but large intermediate objects may use more memory than a simple loop. Choose the implementation that fits the actual data size, resource limit, and readability needs. Optional profiling tools such as `profvis` and benchmarking tools such as `bench` require separate dependencies.

## Protect sensitive data

Use least-privilege file access. Avoid writing to shared locations by default, and make output paths explicit. Keep temporary artifacts scoped and clean them up when the function owns them. Redact sensitive values from conditions, warnings, debug output, and reports.

## Practical checks

- Resolve file inputs under an explicit root and reject paths that escape it.
- Pass subprocess arguments separately from a fixed executable when one is required.
- Compare representative outputs and resource use before and after an optimization.

```r
measurement <- system.time(mean(seq_len(10000L)))
elapsed_seconds <- unname(measurement[["elapsed"]])
```

References: [R Core, Writing R Extensions](https://cran.r-project.org/doc/manuals/r-release/R-exts.html), [R Core, R Data Import/Export](https://cran.r-project.org/doc/manuals/r-release/R-data.html), and [R Core, R Internals](https://cran.r-project.org/doc/manuals/r-release/R-ints.html).
