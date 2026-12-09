# R Coding Standards

Project-agnostic guidance for writing clear, reliable, reproducible, and secure R code. Base R is the foundation. Optional tools and ecosystem conventions are identified by name and apply only when a project chooses them.

## Overview

Use this module for scripts, analysis code, internal tools, and package development. Let each project declare its supported R versions and dependencies. The module does not impose a minimum R version. The latest stable release checked for this edition is R 4.6.2, released 2026-10-29.

Guidance covers R's vector and data model, functions and lexical scope, control flow, conditions and resource cleanup, package APIs, tests, reproducibility, data import, profiling, and security. CRAN package practices are labeled as package-specific. Posit, tidyverse, data.table, Shiny, and Bioconductor tools are optional and are not part of base R.

## Contents

### Rules

- `rules/01-baseline-and-organization.md` - Project baselines, source layout, naming, formatting, and tools.
- `rules/02-data-types-and-transformations.md` - Vectors, coercion, missing values, recycling, data frames, and transformations.
- `rules/03-functions-scoping-and-side-effects.md` - Function contracts, argument handling, lazy evaluation, environments, and effects.
- `rules/04-control-flow-iteration-and-performance.md` - Branching, loops, vectorization, iteration, and readable performance.
- `rules/05-errors-conditions-and-resources.md` - Validation, errors, warnings, conditions, and cleanup.
- `rules/06-packages-documentation-and-dependencies.md` - Namespaces, package metadata, docs, dependencies, and stable APIs.
- `rules/07-testing-reproducibility-and-data-import.md` - Tests, deterministic work, random numbers, and explicit imports.
- `rules/08-security-and-performance.md` - Trust boundaries, files, serialized data, credentials, subprocesses, and profiling.

### Examples

- `examples/README.md` - Prerequisites and safe local execution guidance.
- `examples/validated_transform.R` - Validate tabular input and transform grouped values.
- `examples/validated_import.R` - Parse delimited text with explicit column classes and missing-value rules.
- `examples/function_contracts.R` - Validate arguments and demonstrate deliberate closure state.
- `examples/conditions_and_connections.R` - Signal a typed error and close an in-memory connection reliably.
- `examples/reproducible_resampling.R` - Run a deterministic base R resampling example.
- `examples/profile_measurement.R` - Measure a representative computation before changing it.

## Installation

Link the module with `augx link coding-standards/r`. In `augx gui`, browse coding standards or search `R`, `r-language`, `base-r`, or `r-standards`.

The GUI presents README, rules, and examples as static text. It does not run R code or install R packages. Example execution requires an R runtime already selected for the consuming project. No R version is installed or prescribed by linking this module.

## Character Count

The verified recursive character count is 41,035 characters. This value includes every file in the module, including the manifests and documentation. Hidden files are excluded by the repository character-count utility. The same value is recorded in `module.json` and `metadata.json`.

## Version

1.0.0

## Usage

```sh
augx link coding-standards/r
augx show coding-standards/r README.md
augx gui
```
