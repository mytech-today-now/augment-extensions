# Kotlin Coding Standards

Version 1.0.0 provides project-agnostic guidance for Kotlin language code. The module covers common language design and clearly labels Kotlin/JVM, Android, Kotlin Multiplatform, and kotlinx.coroutines boundaries.

## Overview

Use these rules to make Kotlin APIs explicit, validate values at runtime boundaries, keep resource and coroutine lifetimes owned, and select language features that fit the consuming project's configured toolchain. The module does not select a Kotlin compiler, language version, JDK, Gradle plugin, Android API, multiplatform target, or coroutine library version.

## Installation and discovery

```bash
augx link coding-standards/kotlin
augx search kotlin
augx show coding-standards/kotlin README.md
augx gui
```

In `augx gui`, search Kotlin or choose `Browse Coding Standards & Tools`. The README, rules, and examples are shown as static text. Browsing never compiles or executes example files.

## Compatibility baseline

Before writing code, inspect the project's Kotlin compiler or Gradle plugin configuration, language and API versions, targets, lockfiles, toolchains, and CI matrix. Use only syntax, standard library APIs, plugin features, and target APIs supported by that configuration. Do not infer the project's baseline from the version of this module or from the latest documentation.

Common Kotlin guidance applies to language code that uses APIs available to its source set. The JVM example uses `java.io` and the `use` resource helper. The structured concurrency example has a separate dependency on `kotlinx.coroutines`; it is not part of the Kotlin standard library. Android lifecycle scopes, UI APIs, and platform dispatchers are Android-specific. Kotlin Multiplatform code must keep common source sets within common APIs and test each configured target.

## Usage

1. Read the repository's build files, compiler settings, source sets, target matrix, and existing quality checks.
2. Apply the rules that match the code being changed. Keep framework, Android, JVM, and target-specific policy in the owning project or its dedicated module.
3. Validate deserialized, Java, platform, and user-provided values at boundaries. Kotlin static types do not validate untrusted runtime data.
4. Keep asynchronous work and resources owned by a documented operation or platform lifecycle. Preserve cancellation and failure signals.
5. Run the project's formatter, compiler, tests, security checks, and supported target matrix. Record any target or toolchain that could not be checked.

## Contents

- [01 Project baselines and structure](rules/01-project-baselines-and-structure.md): compiler configuration, style, source layout, API compatibility, and build discipline.
- [02 Types, nullability, and APIs](rules/02-types-nullability-and-apis.md): nullable values, runtime validation, public contracts, and Java platform types.
- [03 Data modeling, collections, and functions](rules/03-data-modeling-collections-and-functions.md): immutable-first design, read-only collection boundaries, sealed states, and readable Kotlin idioms.
- [04 Errors and resource ownership](rules/04-errors-and-resource-ownership.md): preconditions, exception boundaries, cleanup, and failure visibility.
- [05 Concurrency, coroutines, and Flow](rules/05-concurrency-coroutines-and-flow.md): structured scopes, cancellation, dispatchers, and Flow context.
- [06 Testing, security, and performance](rules/06-testing-security-and-performance.md): project-selected test tooling, input protection, secret handling, dependency review, and measured optimization.
- [07 Platform boundaries and interoperability](rules/07-platform-boundaries-and-interop.md): common Kotlin, Kotlin/JVM, Android, Kotlin Multiplatform, and the separate Java and Spring responsibilities.
- [Examples](examples/README.md): validated values, exhaustive state handling, JVM resource cleanup, and scoped coroutine work.

## Relationship to Java and Spring guidance

This module owns Kotlin language decisions, including Kotlin's type system and language-level API design. [Java Coding Standards](../java/README.md) owns Java source and JVM language decisions. [Spring Framework and Spring Boot Standards](../spring/README.md) owns Spring container, web, persistence, transaction, security integration, and operations guidance. Link either module independently. When multiple modules are linked, apply each to its stated scope without converting Java or Spring conventions into universal Kotlin rules.

## Source policy

Official Kotlin and platform documentation was checked on 2026-12-09. Version-sensitive statements are avoided where the consuming project's configuration is authoritative. See [sources.md](sources.md) for direct links and the scope of each reference.

## Character count

The verified count covers every file in this module directory, including the manifests, documentation, rules, and examples. The exact recursive count is recorded in both `module.json` and `metadata.json`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
