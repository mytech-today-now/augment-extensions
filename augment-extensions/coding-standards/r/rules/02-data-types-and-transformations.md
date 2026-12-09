# Data Types and Transformations

## Respect R's object model

R works with objects, commonly atomic vectors, lists, matrices, arrays, data frames, and classed objects. Most basic operations are vectorized. Check types, lengths, dimensions, names, and classes at boundaries instead of relying on implicit coercion.

Use explicit constructors and conversions when the intended type matters. `as.numeric()` can convert character strings and logical values; it is not a general validator. Confirm conversion results and report invalid input rather than silently replacing it. Keep identifiers as character data even when they contain only digits.

## Handle lengths and recycling deliberately

Many arithmetic and comparison operations recycle shorter vectors. Use that behavior only when scalar recycling or another exact length relationship is intended. Before combining parallel columns or results, assert matching lengths. Avoid relying on partial recycling to align records.

Remember that `if` expects one non-missing logical value. Use `&&` and `||` for scalar short-circuit decisions and `&` and `|` for elementwise conditions. Reduce a vector condition explicitly with `any()` or `all()` when a scalar decision is required.

## Treat missing and exceptional values distinctly

Use `is.na(x)` to test missing values. `NA` is not equal to itself, and its default type is logical. Do not write `x == NA`. Distinguish `NA`, `NaN`, `Inf`, `NULL`, and an omitted function argument because they represent different states. Use `missing(arg)` only when the API must distinguish an omitted argument from an explicit value.

Decide whether missing data is allowed at each boundary. For summaries, specify `na.rm` deliberately and document what removing observations means. Do not let missing values silently turn a logical condition into `NA` or alter row selection.

## Preserve table meaning

Validate that a data frame has required columns and expected types before transforming it. Keep identifiers, units, time zones, and missing-value conventions explicit. Avoid accidentally converting columns through matrix coercion or factor codes. When working with factors, use their labels and levels rather than treating the underlying integer codes as measurements.

Prefer transformations that state which columns, rows, and grouping keys are used. Preserve input order when it carries meaning. Check for duplicate keys and empty data explicitly. A data frame is a list of columns and columns can have different lengths only within the rules enforced by its constructor; do not assume every imported table has the schema your analysis expects.

## Use ecosystem tools only by choice

Base R offers `transform`, `subset`, `merge`, `aggregate`, `split`, and indexing. Use them when they make the operation clear. `dplyr`, `tidyr`, and other tidyverse packages provide separate transformation APIs; `data.table` has its own reference-semantics and syntax. If a project selects one, document it and do not mix assumptions about mutation or evaluation across APIs without care.

## Practical checks

- Confirm required columns and compatible lengths before combining vectors.
- Use explicit missing-value tests and preserve identifiers as character data.
- Check result types and row order after each transformation boundary.

```r
measurements <- data.frame(id = c("a", "b"), value = c(2, NA_real_))
complete <- measurements[!is.na(measurements$value), , drop = FALSE]
```

References: [R Core, The R Language Definition](https://cran.r-project.org/doc/manuals/r-release/R-lang.html) and [R Core, An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html).
