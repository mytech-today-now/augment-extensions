# Errors, Conditions, and Resource Cleanup

## Validate where trust changes

Reject malformed inputs close to the boundary that receives them. An error should identify the invalid field or expectation and avoid echoing secrets or full sensitive values. Use `stop()` for failures that prevent a valid result. Use `warning()` only when continuing is safe and the caller can act on the warning.

Do not silently substitute defaults for invalid input unless that behavior is part of the documented contract. Avoid returning a plausible but incomplete value after an unexpected failure. Validate file existence, permissions, sizes, and schema before expensive processing.

## Use R conditions deliberately

Base R errors, warnings, and messages are conditions. Use `tryCatch()` to handle a condition and return control, and `withCallingHandlers()` when a handler should observe or muffle a condition while execution continues. Keep handlers narrow so they do not turn programming errors into success-shaped values.

For a reusable package API, a custom condition can carry structured fields such as the invalid argument name. Provide a clear `conditionMessage()` result and retain the original cause when translating an error. Do not parse unstable error text when a typed condition or explicit return contract is available.

## Release resources on every exit

Use `on.exit()` immediately after acquiring a connection, device, temporary option, or other resource. Mark cleanup with `add = TRUE` when multiple cleanup actions are needed. Close only resources the function owns. Prefer base functions that manage their connection for a single call when that is sufficient.

Restore temporary state even when an error occurs. For example, save an option before changing it and restore it from `on.exit()`. Keep cleanup code small and ensure it cannot mask the original error.

## Keep boundaries testable

Separate validation and computation from I/O and reporting. Pass connections or paths explicitly, and test failure behavior with local fixtures. Do not hide an invalid state by catching every error and continuing. If a batch process can recover from one bad record, report which record failed without exposing private content and make the partial-success policy explicit.

## Practical checks

- Validate input at the boundary and include the field or operation in useful errors.
- Use typed conditions when callers need to handle a specific failure class.
- Register cleanup with `on.exit()` immediately after acquiring a resource.

```r
read_first_line <- function(text) {
  connection <- textConnection(text)
  on.exit(close(connection), add = TRUE)
  readLines(connection, n = 1L, warn = FALSE)
}
```

References: [R Core, The R Language Definition](https://cran.r-project.org/doc/manuals/r-release/R-lang.html) and [R Core, An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html).
