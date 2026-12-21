# MATLAB Coding Standards

Version 1.0.0 provides project-agnostic guidance for teams writing MATLAB code. It covers language behavior, arrays and data contracts, numerical reasoning, safe resource handling, testing, and performance work.

## Overview

Use this module when creating or reviewing MATLAB scripts, functions, classes, tests, and supporting files. The guidance keeps project decisions explicit: each consumer selects its supported MATLAB release, toolboxes, target platforms, architecture, and deployment products.

This module is for MATLAB. GNU Octave is a separate implementation. The module does not claim that Octave is a substitute for MATLAB testing. Apply an Octave-specific compatibility requirement only when a project explicitly supports both, and test each implementation separately.

## Setup

Linking adds the module to a consuming project's Augx configuration. It does not install MATLAB, a toolbox, or a license.

### Usage

```bash
augx search MATLAB
augx search matlab-language
augx show coding-standards/matlab
augx show coding-standards/matlab README.md
augx link coding-standards/matlab
augx gui
```

The standard coding-standards browser and module search expose this module through its manifest. The GUI can show the README, rules, examples, example instructions, and source list as static text. Browsing and linking do not install MATLAB or toolboxes, execute MATLAB files, or activate a MATLAB license.

## How to apply the rules

1. Start with rule 01 and record the consuming project's MATLAB release and supported products.
2. Select the rules that match the changed code. Public APIs usually need rules 02 through 05; numerical algorithms also need rule 04; tests need rule 08.
3. Check each release-sensitive syntax feature against the project's minimum supported release. Rule 02 describes the R2019b boundary for arguments blocks and rule 01 describes local functions in scripts before R2024a.
4. Treat toolbox, platform, GPU, parallel, generated-code, and deployment recommendations as conditional. Confirm them against the project's actual dependency and test matrix.
5. Use the examples as small illustrations. They are not an application architecture or a substitute for domain-specific numerical review.

## Contents

### Rules

- [01. Baseline, organization, and path](rules/01-baseline-organization-and-path.md): supported releases, file naming, packages, scripts, local functions, search paths, and shadowing.
- [02. Functions, interfaces, and state](rules/02-functions-interfaces-and-state.md): input and output contracts, validation, scope, and explicit state ownership.
- [03. Data shapes and indexing](rules/03-data-shapes-and-indexing.md): arrays, indexing, tables, timetables, strings, cells, structures, and sparse data.
- [04. Numerical correctness and reproducibility](rules/04-numerical-correctness-and-reproducibility.md): operator choice, dimensions, tolerances, special values, numeric classes, overflow, and random streams.
- [05. Errors, files, and resources](rules/05-errors-files-and-resources.md): actionable errors, cleanup, file boundaries, and MAT-file handling.
- [06. Classes and state ownership](rules/06-classes-and-state-ownership.md): value and handle semantics, access, lifecycle, and object boundaries.
- [07. Readability, performance, and optional compute](rules/07-readability-performance-and-optional-compute.md): clear vectorization, preallocation, profiling, memory, parallel, GPU, and generated-code boundaries.
- [08. Testing and analysis](rules/08-testing-and-analysis.md): matlab.unittest, deterministic fixtures, tolerance assertions, Code Analyzer, and release coverage.
- [09. Security and portability](rules/09-security-and-portability.md): dynamic evaluation, command execution, untrusted inputs and paths, and working-directory assumptions.

## Examples

The examples are complete .m files and use built-in MATLAB functionality. See [examples/README.md](examples/README.md) for their expected behavior, the R2019b syntax boundary, and safe commands for running them in a MATLAB installation chosen by the consuming project.

- [scale_rows.m](examples/scale_rows.m): validates dimensions and finite double inputs, then scales each matrix row by its matching weight.
- [compare_with_tolerance.m](examples/compare_with_tolerance.m): compares same-shaped finite arrays using explicit absolute or relative tolerances.
- [test_scale_rows.m](examples/test_scale_rows.m): function-based matlab.unittest tests for the result, tolerance, and row-count error contract.
- [temporary_text_file.m](examples/temporary_text_file.m): creates a temporary text file and closes and deletes that exact file through onCleanup.

The examples are static content when displayed by Augx. They do not install packages, access network services, load user data, or run when the module is linked.

## Compatibility and source policy

The module does not set a minimum MATLAB release. Follow the consuming project's declared release and verify any feature with its matching MathWorks documentation. The arguments block in scale_rows.m was introduced in R2019b. Before R2024a, local functions in scripts had to follow all script statements. The MATLAB Code Analyzer app was introduced in R2022b; the checkcode command is discussed separately from that app.

Sources are MathWorks product documentation and were checked on 2026-12-20. The linked pages are rolling documentation and currently identify themselves as R2026b. This is a documentation snapshot, not a support promise for this module or any consumer. See [sources.md](sources.md) for the complete list and feature notes.

## Version

1.0.0

## Character count

The verified recursive character count is 41,849 UTF-16 code units. It includes every visible module file, including both manifests, this README, the changelog, sources, rules, examples, and the version file.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
