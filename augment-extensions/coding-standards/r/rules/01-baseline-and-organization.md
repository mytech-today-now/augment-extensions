# Project Baseline and Organization

## Select the baseline from the project

Declare the R versions, operating systems, and package versions that the project actually supports. Check scripts and package code against the declared baseline. Do not copy the module's latest-release snapshot into a minimum-version claim. The R project configuration and deployment environment remain authoritative.

For a package, express a real minimum R version in `DESCRIPTION` only when the code needs it. Test the oldest supported R version and a current release when the project can provide both. A script collection can record its R version and external package assumptions in its README or project configuration.

Use base R as the common foundation. R includes base packages such as `stats`, `utils`, `graphics`, and `grDevices`; other CRAN, Bioconductor, and Git-hosted packages remain separate dependencies. A project can choose Posit tools, tidyverse packages, data.table, Shiny, or other ecosystems, but those choices are not required by R itself.

## Organize source for readers

Keep each script or package component focused. Give scripts names that describe their purpose and place reusable functions in package source files or small sourced files with clear ownership. Avoid code that depends on the user's current working directory, search path, startup files, or objects left in the global environment.

For packages, follow the package layout and metadata required by R. Keep user-facing functions separate from internal helpers. Avoid source-time actions that write files, change options, attach packages, modify the working directory, or contact services.

## Use a consistent style

Choose one formatting convention and apply it consistently. Make nested calls and control blocks easy to scan. Use meaningful object and function names. Many R conventions use `snake_case`; projects may choose another consistent style. Name constants clearly and avoid single-letter names outside short mathematical contexts.

Use a formatter or linter only when the project has selected and configured one. `styler` and `lintr` are optional packages. The tidyverse style guide is a useful optional convention for tidyverse projects, not a base R specification.

## Keep tooling claims precise

The R distribution provides help, package development, and checking tools. `R CMD check` and `R CMD build` apply to package workflows. External editors, IDEs, formatters, linters, and test frameworks are additional tools. Document their versions and invocation in the project rather than assuming they are installed everywhere.

## Practical checks

- Record the supported R baseline where contributors and automation can find it.
- Keep reusable functions separate from scripts that perform import or reporting.
- Use descriptive names and the project's chosen formatting convention.

```r
summarize_values <- function(values) {
  if (!is.numeric(values) || anyNA(values)) {
    stop("values must be numeric and complete", call. = FALSE)
  }
  median(values)
}
```

References: [R Core, An Introduction to R](https://cran.r-project.org/doc/manuals/r-release/R-intro.html), [R Core, Writing R Extensions](https://cran.r-project.org/doc/manuals/r-release/R-exts.html), and the optional [Tidyverse style guide](https://style.tidyverse.org/).
