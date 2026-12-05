# TypeScript Coding Standards

> Version 2.1.0 | Project-agnostic guidance for TypeScript language behavior, runtime boundaries, compiler configuration, APIs, and testing.

## Contents

- [Overview](#overview)
- [Version and compatibility](#version-and-compatibility)
- [Usage](#usage)
- [Setup](#setup)
- [Rules](#rules)
- [Examples](#examples)
- [How to apply the guidance](#how-to-apply-the-guidance)
- [Official references](#official-references)
- [Character count](#character-count)
- [Version history](#version-history)

## Overview

This module supports designing, writing, debugging, reviewing, and maintaining TypeScript in different runtimes and frameworks. It focuses on language semantics and broadly applicable engineering choices.

TypeScript performs static analysis and may emit JavaScript. Most type annotations are erased. A successful type check does not validate network responses, files, environment variables, database rows, plugin values, or other runtime input. The rules explain where compiler guarantees stop and runtime checks begin.

The module does not require React, Node.js, a bundler, a linter, a test runner, a runtime schema library, or a monorepo tool. Follow the consuming project's actual framework, runtime, compiler, package, security, and test contracts.

## Version and compatibility

The metadata and `VERSION` file identify this module as version 2.1.0. The runnable TypeScript examples use TypeScript 5.0 or later. Individual language features have their own minimum versions in [Modern Features](rules/modern-features.md); the examples' baseline does not require every newer feature.

The TypeScript 6.0 official release notes were checked on 2026-12-04. This checkout's installed TypeScript compiler is 5.9.3, so the included compile checks use 5.9.3. The local check does not establish behavior under TypeScript 6.0 or future releases. Always inspect the compiler pinned by the consuming project.

No JavaScript runtime is required to read or link this static module. Each example states its assumptions in [Examples](examples/README.md).

## Usage

### Use with Augx

Link the module by its canonical ID in the project that will use it:

```sh
augx link coding-standards/typescript
augx list --linked
augx show coding-standards/typescript README.md
```

Use `augx search TypeScript` to find it. In `augx gui`, search for TypeScript, review the canonical ID and version, and browse the README, rules, and examples as static text. The GUI does not execute examples.

## Setup

Use an Augx CLI version supported by the consuming project. Run Augx commands from that project when linking or browsing its configured modules. Reading this extension's files does not require installing a TypeScript runtime or a validation library.

## Rules

| Rule | Use it for |
|---|---|
| [Naming Conventions](rules/naming-conventions.md) | Clear names for values, types, functions, members, files, and generics |
| [Type Patterns](rules/type-patterns.md) | Structural typing, inference, narrowing, special types, object shapes, unions, generics, and type-level tools |
| [Modern Features](rules/modern-features.md) | Version-aware language features and compiler upgrade checks |
| [Error Handling](rules/error-handling.md) | Unknown caught values, error boundaries, result unions, and promises |
| [Compiler and Package Tooling](rules/tooling.md) | Strictness, tsconfig, ESM/CommonJS, resolution, declarations, and build tools |
| [Security and Performance](rules/security-performance.md) | Runtime validation, serialization, security boundaries, and measured performance |
| [Testing](rules/testing.md) | Separate compile-time contracts from runtime behavior and package checks |
| [Architecture](rules/architecture.md) | Functions, callbacks, object contracts, classes, modules, and API boundaries |
| [Workspaces and Project Boundaries](rules/monorepo.md) | Optional project references and package boundaries in multi-project repositories |

## Examples

See [Examples README](examples/README.md) for compiler and runtime assumptions.

- [Type system examples](examples/type-system.ts): inference, generics, discriminated unions, exhaustiveness, optional properties, and expected type errors.
- [Runtime boundary example](examples/runtime-boundary.ts): validate an unknown value and JSON before treating them as an internal message.
- [Optional project-reference configuration](examples/monorepo-config/README.md): a small TypeScript build graph without a workspace manager or task runner.

The type and runtime examples are dependency-free. They illustrate the rules and are not a complete application or a recommendation to change a project's compiler settings.

## How to apply the guidance

1. Inspect the project's pinned TypeScript compiler, tsconfig chain, package configuration, runtime, build tool, and test command.
2. Load only the rule files relevant to the current change.
3. Separate compile-time claims from checks that must execute at runtime.
4. Preserve the consuming project's public API and compatibility requirements.
5. Validate the relevant types, runtime boundaries, and package output with the project's own tools.

## Official references

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)
- [Modules Reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html)
- [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)
- [Declaration Files: Publishing](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html)
- [Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [TypeScript release notes](https://www.typescriptlang.org/docs/handbook/release-notes/overview.html)

## Character count

The verified recursive count is 77,076 UTF-16 code units, calculated by Augx's canonical character-count utility using JavaScript string length over every file in this module directory. It includes manifests, this README, the changelog, rules, examples, and `VERSION`. It measures the current checkout and is recalculated when these files change.

## Version history

See [CHANGELOG.md](CHANGELOG.md) for the full history.

- 2.1.0 (2026-12-04): Expanded type-system, runtime-boundary, compiler, module, testing, and security guidance. Replaced framework and tool-specific examples with dependency-free language and runtime examples.
- 2.0.0 (2026-02-25): Expanded and reorganized the module. The original 1.0.0 Git tree contains the README and naming conventions; its other listed rules and example were not present in that checkout.
