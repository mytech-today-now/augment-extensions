# Functions, Scoping, and Side Effects

## Define a useful contract

Give each function a focused responsibility, descriptive name, explicit arguments, and a predictable return value. Validate inputs where they enter the function, especially when they come from files, users, APIs, or other packages. Check scalar requirements, lengths, allowed values, types, and missingness before doing work.

Use defaults that are safe and inexpensive. R evaluates arguments lazily, so avoid defaults whose side effects or repeated evaluation surprise callers. Use `missing()` only when omission has documented meaning. Use `...` when the function intentionally forwards or accepts additional named arguments; validate forwarded arguments when possible and avoid swallowing misspellings silently.

Prefer named arguments at public call sites when positional meaning is not obvious. Do not change argument meaning or return shape casually in a public package API. Document whether a function preserves names, order, attributes, classes, and input state.

## Understand lexical scope

R functions are closures containing formals, a body, and an enclosing environment. Name lookup follows lexical scope. Avoid depending on mutable objects in `.GlobalEnv`, attached package order, or a caller's working directory. Use explicit arguments and package namespaces so behavior does not depend on an interactive session.

Use environments when reference semantics or a deliberate stateful abstraction is needed. Keep such state private and document its lifecycle. The `<<-` operator searches parent environments and can change distant state; reserve it for tightly scoped closures with tests. Prefer returning updated values when that makes data flow clearer.

## Make effects visible

Keep ordinary functions deterministic and free from hidden file, network, process, option, random-number, and global-state changes. Separate computation from I/O. Accept file paths, connections, clocks, or other effectful services as arguments when doing so improves testing and control.

Do not call `setwd()` inside reusable code to make relative paths work. Resolve paths at the application boundary and pass them to functions. Avoid attaching packages from package code. Use explicit namespaces such as `utils::read.csv` when clarity or collision avoidance helps.

## Return values, not incidental output

Return data rather than printing it unless the function is explicitly a command-line reporting function. Use invisible returns only when they improve a documented interactive workflow. Use `NULL` intentionally and consistently. Do not use `stopifnot()` as the only validation for a public API when a useful error message would help a caller fix their input.

Example pattern: validate a positive finite scalar, calculate from it, and return the result. Keep warning or error behavior separate from normal return values, and document side effects when they are part of the contract.

## Practical checks

- Validate arguments before indexing or transforming them.
- Return values from ordinary functions and report at the application boundary.
- Make closure state private, intentional, and covered by tests.

```r
add_offset <- function(values, offset = 0) {
  if (!is.numeric(values) || anyNA(values) || length(offset) != 1L || is.na(offset)) {
    stop("values and offset must be numeric and complete", call. = FALSE)
  }
  values + offset
}
```

References: [R Core, The R Language Definition](https://cran.r-project.org/doc/manuals/r-release/R-lang.html) and [R Core, Writing R Extensions](https://cran.r-project.org/doc/manuals/r-release/R-exts.html).
