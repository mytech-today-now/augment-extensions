# Lean Coding Standards

## Overview

Version 1.0.0 provides project-agnostic Lean 4 guidance for software, libraries, and formal proofs. It covers project baselines, declarations, proof structure, elaboration, recursion, testing, and trust boundaries, with Mathlib practices marked separately.

## Scope and version policy

Inspect the consuming project's `lean-toolchain`, Lake configuration, dependency lock, imports, supported platforms, and CI before recommending syntax, APIs, tactics, or commands. Lean, Lake, and their libraries evolve together. A module example's toolchain is a reproducible demonstration, not a minimum version or an upgrade recommendation for another project.

The included dependency-free example is pinned to Lean 4.37.1, a point release published on 2026-12-17. Its `lean-toolchain` and Lake files state the exact baseline. The example uses Lean's core library and does not depend on Mathlib. The release may change after this module version; check the official release list before starting a new project or revising the sample.

Mathlib is a separate package with its own selected revision, imports, style guide, and validation workflow. When editing a Mathlib project, follow that project's Lean toolchain and Mathlib revision together. The Mathlib-specific recommendations in these rules do not define universal Lean language requirements.

Linking this module only adds static guidance to an Augx project. Augx does not install Lean, Elan, Lake, Mathlib, or editor extensions, and browsing does not run examples.

## Usage

In an Augx project, use the canonical module ID:

```sh
augx search Lean
augx list
augx show coding-standards/lean README.md
augx validate coding-standards/lean
augx link coding-standards/lean
augx list --linked
```

Use `augx gui` to search Lean, inspect its metadata, browse the README, rules, and example files, and link or unlink the module. The terminal interface displays the assets as static content.

## Setup

Browsing and linking this module require only the Augx CLI. Running the included Lake example requires an already installed Lean 4.37.1 toolchain. This module does not install Lean; use the official Lean setup instructions if you choose to run the example.

## Contents

| Rule | Coverage |
|---|---|
| [Toolchain, Lake, and organization](rules/01-toolchain-lake-and-organization.md) | Version pins, project setup, imports, modules, and Mathlib dependency boundaries |
| [Declarations, types, and namespaces](rules/02-declarations-types-and-namespaces.md) | Definitions, theorems, propositions, namespaces, parameters, and documentation |
| [Proof structure, rewriting, and simp](rules/03-proof-structure-rewriting-and-simp.md) | Term proofs, tactic blocks, induction, rewriting, simplification, and readable proof steps |
| [Elaboration, instances, notation, and extensions](rules/04-elaboration-instances-notation-and-extensions.md) | Inference, typeclasses, coercions, notation, macros, and metaprogramming boundaries |
| [Recursion, performance, and library reuse](rules/05-recursion-performance-and-library-reuse.md) | Termination, partial and unsafe definitions, existing results, and performance review |
| [Testing, formatting, and diagnostics](rules/06-testing-formatting-and-diagnostics.md) | Lake builds, configured tests and formatters, diagnostics, and CI |
| [Trust, soundness, and placeholders](rules/07-trust-soundness-and-placeholders.md) | The kernel, axioms, `sorry`, unsafe code, and proof review |
| [Dependency-free Lake example](examples/README.md) | Pinned Lean 4.37.1 library source with no external packages |

## How to apply the guidance

1. Read the project's exact toolchain and dependency configuration before choosing language features or imports.
2. State whether a recommendation is Lean language guidance, a project convention, or a Mathlib-specific convention.
3. Prefer the smallest clear declarations and proofs that express the intended result.
4. Review theorem statements and dependencies as well as whether Lean accepts each proof.
5. Run the consuming project's configured build, tests, formatter, and lint commands, and report unavailable checks.

## Official and maintainer references

Documentation checked on 2026-12-18:

- [Lean 4 language reference](https://lean-lang.org/doc/reference/latest/): syntax, declarations, elaboration, proofs, and language behavior.
- [Lean 4.37.1 release notes](https://lean-lang.org/doc/reference/latest/releases/v4.37.1/): the point release used by the example.
- [Lake reference](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/): packages, targets, builds, and commands.
- [Elan toolchain documentation](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Managing-Toolchains-with-Elan/): toolchain identifiers and project selection.
- [Lean namespaces and sections](https://lean-lang.org/doc/reference/latest/Namespaces-and-Sections/): namespace and section behavior.
- [Lean recursive definitions](https://lean-lang.org/doc/reference/latest/Definitions/Recursive-Definitions/): termination, partial definitions, and unsafe definitions.
- [Lean axioms](https://lean-lang.org/doc/reference/latest/Axioms/): axiom declarations, trust, and `sorryAx`.
- [Lean proof validation](https://lean-lang.org/doc/reference/latest/ValidatingProofs/): proof, statement, and axiom checks.
- [Mathlib library style guidelines](https://mathlib.org/contribute/style.html): Mathlib-specific source and documentation conventions.
- [Mathlib naming conventions](https://mathlib.org/contribute/naming.html): Mathlib-specific declaration naming.
- [How to contribute to Mathlib](https://mathlib.org/contribute/how-to-contribute.html): maintainer guidance and contribution workflow.

## Character count

The verified recursive count is 31,870 UTF-16 code units, calculated by Augx's canonical character-count utility over all visible files in this module directory. It includes both manifests, this README, the changelog, rules, and examples. Both metadata files declare the same count.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
