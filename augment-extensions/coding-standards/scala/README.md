# Scala Coding Standards

Version 1.0.0 provides project-agnostic Scala guidance for libraries, applications, command-line tools, and services. It covers Scala 2.13 and Scala 3 without making a framework, build tool, or third-party library a requirement.

## Overview

Use these rules to set a version baseline, design typed APIs and domain models, choose collection and mutation boundaries, handle expected failures, own resources, and reason about asynchronous work. The module also covers testing, dependencies, security, documentation, compatibility, and measured performance.

This is a Scala language and general project module. It does not prescribe Play, Spark, Akka, Cats, ZIO, or any other framework or library. Load guidance for the Scala version, platform, compiler, and build configured by the consuming project.

## Version and platform baseline

As checked on 2026-12-19, the official Scala download page lists Scala 2.13.18 as the current 2.13 release, Scala 3.10.1 as Scala Next, and Scala 3.9.0 and 3.3.9 as Scala 3 LTS releases. These are dated release facts, not module minimums. The examples use Scala 2.13.18 and Scala 3.9.0 LTS so the version-specific syntax can be inspected separately.

The consuming project's pinned compiler, build tool, runtime, supported version matrix, target platform, and CI are authoritative. Scala 3.9.0 requires JDK 17 or newer. Check the project's actual JDK and target before adopting syntax, APIs, dependencies, or compiler flags. Scala.js and Scala Native support is conditional on the project's configured targets and libraries; the examples are JVM source files.

## Installation

Link the module in an initialized Augx project:

```bash
augx link coding-standards/scala
```

Inspect it without linking:

```bash
augx show coding-standards/scala
augx search scala-standards
```

The module is also available through the normal `augx gui` coding-standards search and browse flows. Browsing displays static guidance and source files. It does not install Scala, resolve dependencies, or execute examples.

## Usage

1. Read the project's `scalaVersion` or equivalent compiler pin, supported versions, build definition, compiler options, JDK or target, dependencies, and CI before choosing syntax or APIs.
2. Use the shared guidance for practices that apply to both version lines. Load the Scala 2.13 and Scala 3 notes before changing version-sensitive syntax, contextual abstractions, collections, macros, or build configuration.
3. Preserve the project's public API, binary compatibility, supported platforms, formatter, error conventions, and testing approach.
4. Run the project's existing format, compile, test, and package tasks on each supported Scala version and target. Do not add a tool or dependency just to follow an example in this module.

## Contents

- [Project baselines and style](rules/01-project-baselines-and-style.md): compiler and platform baselines, source layout, names, formatting, and compiler options.
- [Types, domain modeling, and APIs](rules/02-types-domain-modeling-and-apis.md): algebraic data types, generics, variance, visibility, boundaries, and public API design.
- [Collections, state, and performance](rules/03-collections-state-and-performance.md): immutable defaults, mutation boundaries, lazy evaluation, collection contracts, and profiling.
- [Errors, options, and resources](rules/04-errors-options-and-resources.md): `Option`, `Either`, validation, exceptions, null interoperation, and resource ownership.
- [Concurrency and asynchronous work](rules/05-concurrency-and-asynchronous-work.md): `Future`, execution-context ownership, blocking, shared state, and deterministic async tests.
- [Testing, dependencies, and security](rules/06-testing-dependencies-and-security.md): useful test layers, project-selected tools, dependency maintenance, documentation, and secure coding.
- [Scala 2.13 and Scala 3](rules/07-scala-213-and-scala-3.md): syntax and library differences, cross-building, migration, and compatibility boundaries.
- [Examples](examples/README.md): a shared Scala 2.13 and Scala 3 domain example, and a Scala 3-only opaque type and enum example.

## Official references

The dated official source list is in [sources.md](sources.md). It links to the Scala release page, Scala style guide, language and standard-library references, Scala 3 migration guidance, Scala CLI, and sbt documentation.

## Character Count

The verified character count is 43,969. It includes every file in the declared inventory.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
