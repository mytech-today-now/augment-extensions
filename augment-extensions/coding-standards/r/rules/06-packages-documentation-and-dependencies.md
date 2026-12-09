# Packages, Documentation, and Dependencies

## Keep package metadata truthful

For R packages, maintain a valid `DESCRIPTION`, `NAMESPACE`, source layout, license, and help documentation. Declare a minimum R version only when required by syntax or APIs. Use `Imports`, `Suggests`, and other dependency fields for their documented purposes. Do not add a dependency simply because it is installed in a developer's library.

Use `R CMD build` and `R CMD check` for package validation. Run checks on the package tarball when release quality requires the built artifact to be checked. A passing local check does not prove that every operating system, R version, or optional dependency combination is supported.

## Make namespace use explicit

Export only functions that form the supported user API. Keep helpers internal unless consumers need them. Use `package::function` for occasional calls or declare namespace imports according to the package's conventions. Avoid `:::` for package internals because they are not a stable public API.

Avoid attaching dependencies from within package functions. If an optional package is needed only for a feature, example, test, or vignette, declare it appropriately and handle its absence explicitly. Do not silently install dependencies at runtime.

## Document behavior and compatibility

Document arguments, return values, errors, side effects, units, missing-value behavior, and compatibility requirements. Examples should be small, deterministic, local, and safe to run. Keep examples consistent with the function's actual public contract.

R help files use Rd. `roxygen2` is a popular optional generator for Rd and namespace files; it is not part of base R. Follow the package's existing source-of-truth workflow so generated documentation does not drift from hand-edited files.

Treat exported functions, classes, data formats, and dependency versions as compatibility commitments. Deprecate behavior with a migration path before removing it. Record user-visible changes in the package's release notes.

## Scope CRAN-specific advice

CRAN submission requirements apply to packages intended for CRAN and can change. Consult the current CRAN submission checklist and `Writing R Extensions` before submission. Do not imply that every internal package or script collection must publish to CRAN.

## Practical checks

- Keep public exports deliberate and document arguments, results, and side effects.
- Declare imported functions instead of relying on the package search path.
- Run `R CMD check` against the package's supported R versions.

```r
summarize_column <- function(data, column) {
  if (!is.data.frame(data) || !column %in% names(data)) {
    stop("data must contain the requested column", call. = FALSE)
  }
  mean(data[[column]], na.rm = TRUE)
}
```

References: [R Core, Writing R Extensions](https://cran.r-project.org/doc/manuals/r-release/R-exts.html), [CRAN submission checklist](https://cran.r-project.org/web/packages/submission_checklist.html), and [CRAN manuals](https://cran.r-project.org/manuals.html).
