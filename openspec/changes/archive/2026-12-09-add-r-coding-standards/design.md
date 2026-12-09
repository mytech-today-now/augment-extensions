# Design

## Context

Valid module manifests drive CLI discovery, search, `show`, and GUI category browsing. The terminal GUI reads contained README, rule, and example assets as static text. The npm package includes the extension tree, while the installed-package verifier and catalog inventories explicitly name language modules. Source scanners and context selection use explicit file-extension and documentation-host mappings.

## Goals and Non-Goals

**Goals:**

- Provide substantive base R guidance for data, functions, conditions, packages, reproducibility, security, and profiling.
- Keep module metadata, file inventories, counts, sources, package contents, catalogs, and specifications synchronized.
- Prove R source scanning, CLI search and display, static GUI browsing, and safe link lifecycle using isolated tests.

**Non-Goals:**

- Add a new GUI registry, R runtime installer, or package installation flow.
- Make tidyverse, data.table, Shiny, Bioconductor, or a test framework mandatory.
- Add machine-learning or AI programming guidance already covered elsewhere.
- Change the root package version or publish a package.

## Decisions

- Use canonical ID `coding-standards/r`, manifest name `r-standards`, and module version `1.0.0`, following current language-module conventions.
- Avoid imposing a minimum R version. Record the latest stable version checked as a dated snapshot. The current CRAN release verified for this change is R 4.6.2, released 2026-10-29. Keep examples within ordinary base R APIs and let consuming projects define their supported versions.
- Declare every module file in `module.json`; keep identity, compatibility, tags, and grouped inventories synchronized in `metadata.json`. Use the built module utility to calculate the self-inclusive recursive count.
- Keep examples local, dependency-free, and side-effect limited. A script-level seed is explicit in the reproducibility example; reusable functions do not reset the caller's random stream.
- Add `.R` and `.r` to the project-agnostic source scanner and exact official documentation hosts used by the module. Add R to existing context selection and `show` language mappings where current code requires them. Do not introduce a parallel GUI list.
- Extend focused module and installed-package tests, update explicit inventories and maintained indexes, and generate `cli/MODULES.md` with the built CLI.

## Risks and Mitigations

- R documentation and release information can change. Record the check date and direct primary references, and avoid claiming a minimum supported version.
- An R runtime may be absent. Check for an existing `Rscript`; never install R or packages for this change. Report example execution as not run if unavailable.
- R's short `.r` extension is used for more than one language in the broader ecosystem. The mapping is scoped to the existing R module and tests must ensure current discovery behavior remains unchanged for unrelated modules.
