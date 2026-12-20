# Haskell Coding Standards

Version 1.0.0 provides project-agnostic Haskell guidance for libraries, command-line programs, services, and other general Haskell projects. It covers project baselines, type-driven APIs, pure code, lazy evaluation, errors, effects, concurrency, testing, packages, security, and maintenance.

## Overview

Use these rules with the compiler, language edition, extensions, package manager, dependencies, targets, formatter, and CI already chosen by the consuming project. The module does not require a particular application framework, effect library, test framework, or build tool. Its example package uses Haskell 2010 syntax and a Cabal 2.4 package description to keep the sample small and explicit.

The Haskell 2010 report defines a language edition. GHC also implements many opt-in language extensions and newer language editions. Those GHC-specific choices must be declared and supported by the project's compiler matrix. The module does not treat a current GHC release as a universal minimum.

As checked on 2026-12-20, the GHC release page lists GHC 9.14.2 as a released compiler. This is dated release information, not a recommended project-wide minimum. Use the compiler and base versions pinned by the consuming project's build configuration and CI.

## Installation

Link the module in an initialized Augx project:

```bash
augx link coding-standards/haskell
```

Inspect or search it without linking:

```bash
augx show coding-standards/haskell
augx search haskell-standards
```

The module is also available through the normal `augx gui` coding-standards browse and search flows. The GUI displays files as static text. It does not install GHC, resolve Haskell dependencies, or execute the examples.

## Usage

1. Read the project's GHC or other compiler pin, `default-language`, enabled extensions, package description, dependency constraints, supported targets, formatter, and CI matrix before changing syntax or compiler options.
2. Keep ordinary project code on the declared language edition. Enable extensions deliberately and as locally as practical, especially when they change type inference, module exports, runtime behavior, or compatibility.
3. Prefer total functions, explicit domain types, immutable values, and small IO boundaries. Reach for strictness, concurrency, optimization, or additional abstractions when profiling and concrete requirements justify them.
4. Use the project's selected package manager, test libraries, documentation commands, release policy, and compatibility rules. Do not add tools or dependencies solely to imitate an example here.
5. Run formatting, warning checks, builds, tests, and package checks across the project's supported compiler and target matrix.

## Contents

- [Project baselines and organization](rules/01-project-baselines-and-organization.md): compiler editions, extensions, package configuration, source layout, formatting, and warnings.
- [Types and API design](rules/02-types-and-api-design.md): algebraic data types, invariants, type classes, module boundaries, and total pattern matching.
- [Purity, collections, and performance](rules/03-purity-collections-and-performance.md): pure cores, collection choices, laziness, strictness, space use, and measured optimization.
- [Errors, IO, and resource lifetimes](rules/04-errors-io-and-resource-lifetimes.md): `Maybe`, `Either`, validation, exceptions, IO boundaries, and resource ownership.
- [Concurrency and cancellation](rules/05-concurrency-and-cancellation.md): threads, asynchronous work, cancellation, shared state, and STM.
- [Testing and verification](rules/06-testing-and-verification.md): unit, property, integration, and deterministic test practices.
- [Packaging, security, and maintenance](rules/07-packaging-security-and-maintenance.md): dependencies, documentation, compatibility, input handling, and long-term upkeep.
- [Examples](examples/README.md): a small Cabal package demonstrating a validated domain type, an IO boundary, and dependency-free checks.

## Official references

The source list in [sources.md](sources.md) records the official language, GHC, and Cabal documentation consulted on 2026-12-20. Compiler and package-manager pages change over time, so verify version-sensitive guidance against the project's actual toolchain.

## Character Count

The verified character count is 39,370. It includes every file in the declared module inventory.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
