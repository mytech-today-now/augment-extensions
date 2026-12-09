# Design

## Context

Module discovery, search, static content display, link management, and packaging are manifest-driven. The current validator scans common language source extensions but omits Kotlin source and script files. The terminal manager's coding-standards view already derives from discovered manifests and exposes contained README, rule, and example files.

## Goals / Non-Goals

**Goals:**

- Follow the flat language-module layout and synchronized metadata conventions.
- Validate Kotlin examples as project-agnostic source and test their packaged GUI behavior.
- Keep compatibility guidance accurate without selecting Kotlin, JDK, Gradle, Android, or multiplatform versions for consumers.

**Non-Goals:**

- Add or change a Kotlin compiler, JDK, Gradle build, Android project, or Kotlin Multiplatform target.
- Add a GUI registry, runtime dependency, root package version change, or language alias that matches Java or Spring.
- Claim local Kotlin compilation or manual interactive-terminal validation when those checks are unavailable.

## Decisions

- Use canonical ID `coding-standards/kotlin`, manifest name `kotlin-standards`, display name `Kotlin Coding Standards`, and module version `1.0.0`, matching current coding-standard conventions.
- Keep the manifest aliases Kotlin-specific: `kotlin`, `kotlin-standards`, `kotlin-lang`, `kotlin-language`, `kotlin-coroutines`, `kotlin-jvm`, `kotlin-android`, and `kotlin-multiplatform`. Avoid generic tags such as `java`, `jvm`, `spring`, `testing`, or `concurrency` that could broaden unrelated search results.
- State no fixed minimum compiler or language version. Tell consumers to inspect Kotlin plugin/compiler configuration, language and API versions, targets, toolchains, and CI. Mark common Kotlin, JVM-only, and kotlinx.coroutines examples explicitly.
- Add `.kt` and `.kts` to the existing project-agnostic source scanner and recognize the official documentation hosts referenced by the module. This is a validator extension, not a change to module discovery or GUI behavior.
- Add a focused CLI integration test for metadata, exact inventories and count, search uniqueness and separation, static browse, GUI link state, repeated link, unlink, and malformed or missing metadata and assets. Extend the disposable installed-package verifier for consumer inclusion and GUI assets.
- Regenerate `cli/MODULES.md` using `augx catalog --output cli/MODULES.md`; update the curated `modules.md`, coding-standards index, OpenSpec specs, and coordination manifest directly.
- Do not add a Kotlin compiler or external project dependency. If no local compiler is available, run repository checks and record Kotlin example compilation as not run.

## Risks / Trade-offs

- [Kotlin compiler and Gradle are unavailable locally] -> Keep examples simple and deterministic, validate their source files through Augx, and report compilation as not run.
- [Kotlin and coroutine compatibility changes over time] -> Avoid fixed version claims, date-check official references, and make the consuming project's configured versions authoritative.
- [Broad aliases could pollute unrelated search results] -> Use only Kotlin-specific manifest names and tags and assert Kotlin queries exclude Java and Spring.

## Migration Plan

No migration is required. The new manifest is discovered from the existing module tree and becomes available when the package is installed or the local repository CLI is used.
