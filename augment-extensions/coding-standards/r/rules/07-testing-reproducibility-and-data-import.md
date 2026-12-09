# Testing, Reproducibility, and Data Import

## Test behavior at useful boundaries

Test the observable contract: valid results, invalid inputs, missing values, empty data, duplicate keys, and important boundary sizes. Keep fixtures small and local. Avoid tests that depend on the user's files, network, current time, locale, global options, package search path, or the order of other tests.

For scripts, small base R assertions can be sufficient for simple checks. For packages, use the repository's selected framework and include tests in the package's test layout. `testthat` is a widely used optional package, not a base R requirement. Test both the oldest supported baseline and current R when the project can do so.

## Make randomness repeatable

Use a documented seed at the script or test boundary when reproducible random output is required. Avoid resetting the global random seed inside reusable functions because this changes the caller's random stream. If a package intentionally manages RNG state, document and test whether it restores the caller's state. Specialized helpers such as `withr::with_seed()` are optional package features.

Control other sources of variation when they matter: locale, time zone, filesystem ordering, timestamps, parallel scheduling, and floating-point tolerance. Do not compare floating-point results with exact equality unless the values are exactly representable and exact equality is intended.

## Import data with an explicit schema

Use an import function suited to the format. Specify column classes, separators, encodings, date and time rules, decimal marks, and missing-value tokens when they affect interpretation. Validate column names, types, lengths, ranges, and keys immediately after import.

Prefer stable, documented formats for interchange. R serialization is convenient for R objects but is not a self-describing cross-language schema. Treat serialized objects as untrusted input until provenance and structure are checked. Avoid loading arbitrary workspaces into a shared environment. For `load()`, capture and review the returned object names or use a fresh environment; `readRDS()` returns one object that still requires validation.

Use local fixtures for import tests and keep personally identifiable or confidential data out of examples and logs. Do not let a test read credentials or production data from a developer's machine.

## Practical checks

- Seed randomness at the script or test boundary when repeatability is required.
- Keep reusable functions from resetting the caller's random-number state.
- Specify import columns, separators, encoding, and missing-value tokens explicitly.

```r
set.seed(42)
selected_rows <- sample.int(100L, size = 5L)
```

References: [R Core, An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html), [R Core, R Data Import/Export](https://cran.r-project.org/doc/manuals/r-release/R-data.html), [R Core, R Internals](https://cran.r-project.org/doc/manuals/r-release/R-ints.html), and [R Core, Writing R Extensions](https://cran.r-project.org/doc/manuals/r-release/R-exts.html).
