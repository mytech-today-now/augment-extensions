# Fortran Coding Standards

Version 1.0.0 provides project-agnostic guidance for modern Fortran in scientific and numerical computing, high-performance computing, systems integration, and general-purpose software.

## Overview

Use these rules to make Fortran code explicit, testable, and portable across the compilers and platforms a project supports. The module covers program organization, types and arrays, numerical behavior, errors and I/O, C interoperability, parallel programming, performance, testing, tooling, and documentation.

Before writing or changing code, inspect the project's selected Fortran standard, compiler versions, source form, build configuration, CI matrix, and platform support. Keep language features and compiler options within that declared baseline. The guidance does not require a compiler, framework, build system, precision, or parallel runtime.

## Scope

This module covers language-level practices that apply across Fortran projects. It does not prescribe project architecture, a numerical method, binary format, compiler vendor, build system, or parallel programming model. Treat compiler extensions, vendor directives, MPI, OpenMP, GPU features, and external tools as explicit project choices.

## Installation

Link the module to a project that has been initialized for Augment Extensions:

```bash
augx link coding-standards/fortran
```

Inspect details without linking:

```bash
augx show coding-standards/fortran
augx show coding-standards/fortran README.md
```

## Usage

1. Read the project's compiler and language-standard configuration before selecting syntax or intrinsic modules.
2. Load the rule files that match the change. Start with language baseline and organization for new or reorganized code.
3. Check kinds, array bounds, allocation ownership, floating-point assumptions, and error paths against the project's numerical and portability requirements.
4. Compile and test with the project toolchain and supported configurations. Optional GNU Fortran commands for the examples appear below.

## Contents

- [Language baseline and organization](rules/01-language-baseline-and-organization.md): standard selection, source form, modules, interfaces, scope, imports, naming, and shared state.
- [Types, arrays, and numerical correctness](rules/02-types-arrays-and-numerical-correctness.md): kind selection, argument contracts, bounds, allocation, overflow, floating-point behavior, and reproducibility.
- [Reliability, errors, and I/O](rules/03-reliability-errors-and-io.md): validation, initialization, allocation failures, library error reporting, file units, I/O status, and cleanup.
- [Interoperability, parallelism, and performance](rules/04-interoperability-parallelism-and-performance.md): deliberate C boundaries, optional parallel models, synchronization, memory layout, and measurement.
- [Testing, tooling, and documentation](rules/05-testing-tooling-and-documentation.md): test design, compiler discovery, optional tools, warnings, reproducible builds, and API documentation.
- [array_transform.f90](examples/array_transform.f90): a self-contained Fortran 2008 module with an assumed-shape interface and an array operation.
- [read_values.f90](examples/read_values.f90) and [values.txt](examples/values.txt): a Fortran 2008 program that checks file-open, read, and close status.

## Version and standard policy

Treat the standard and compiler baseline configured by the consuming project as authoritative. As of November 2026, Fortran 2023 is the published language standard. Fortran 2028 work documents are drafts, not a released standard. Do not infer compiler support from the standard's publication or from a different compiler version.

Older projects can use these rules with their selected standard. Check each feature against that baseline and its compiler documentation. For example, `newunit=` and `iso_fortran_env` kind constants used in the examples require Fortran 2008 support. `implicit none (type, external)` requires Fortran 2018 support. Use an older-compatible spelling or a project-approved compiler extension when needed, and test with the actual target compilers.

## Example commands

The following commands are optional and specific to GNU Fortran. Run them from this directory if `gfortran` is already available. The warnings and runtime-check flags are GNU compiler options, not Fortran language syntax.

```bash
gfortran --version
gfortran -std=f2008 -Wall -Wextra -Wimplicit-interface -fcheck=all examples/array_transform.f90 -o /tmp/fortran-array-transform
/tmp/fortran-array-transform
gfortran -std=f2008 -Wall -Wextra -Wimplicit-interface -fcheck=all examples/read_values.f90 -o /tmp/fortran-read-values
cd examples && /tmp/fortran-read-values values.txt
```

## Official references

- [ISO/IEC 1539-1:2023, Fortran base language](https://www.iso.org/standard/82170.html): the published language standard and its status.
- [WG5 Fortran 2023](https://wg5-fortran.org/f2023.html): official standards information and selected committee documents.
- [J3 Fortran committee documents](https://j3-fortran.org/): technical committee papers and working drafts. Treat drafts according to their status.
- [GNU Fortran standards status](https://gcc.gnu.org/onlinedocs/gfortran/Fortran-2018-status.html): implementation information for GNU Fortran, which can vary by release.
- [GNU Fortran `ISO_FORTRAN_ENV` documentation](https://gcc.gnu.org/onlinedocs/gfortran/ISO_005fFORTRAN_005fENV.html): compiler documentation for the intrinsic module and supported named constants.
- [Intel Fortran `DO CONCURRENT` documentation](https://www.intel.com/content/www/us/en/docs/fortran-compiler/developer-guide-reference/2024-2/do-concurrent.html): an example of compiler-specific execution controls for a standard construct.

## Character Count

The verified character count is 38,849. It covers every visible file in this module directory, including manifests, README, changelog, rules, and examples. Hidden files are excluded, matching the repository character-count utility. The same count is recorded in `module.json` and `metadata.json`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
