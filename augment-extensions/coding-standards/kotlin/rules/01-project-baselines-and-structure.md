# 01 Project Baselines and Structure

Use the consuming project's configuration as the compatibility contract. Kotlin's compiler version, language version, API version, build plugin, target toolchain, and supported platforms are related settings, not interchangeable labels.

## Inspect before choosing syntax

Before generating or changing code, inspect the project's Gradle or Maven files, version catalog, wrapper, compiler options, target declarations, source sets, lockfiles, and CI matrix. For Android, inspect the Android Gradle Plugin and SDK configuration as well. For Kotlin Multiplatform, inspect each configured target and source set. Follow the repository's declared support range rather than the latest Kotlin documentation by default.

Check the distinction between the Kotlin compiler, `languageVersion`, and `apiVersion`. A project can use a newer compiler with language or API restrictions. Use an API only when it is available to every target that compiles the source. Avoid preview, experimental, or opt-in APIs unless the project explicitly accepts and tests that contract.

## Keep source layout aligned with the project

Follow the existing package and source-root layout. In a pure Kotlin project, organize source files to match package structure. In mixed Kotlin/JVM projects, keep package paths consistent across Kotlin and Java source roots without treating that layout as a rule for non-JVM source sets.

In multiplatform projects, place declarations in the narrowest source set that supports them. Keep common source sets free of platform-only imports and APIs. Put target-specific implementations in their declared platform source sets, and follow the project's existing naming convention for platform-specific files.

## Use consistent Kotlin style

Follow the official Kotlin coding conventions unless the repository has a documented style configuration. Use the project's formatter and linter instead of hand-aligning declarations. Keep declarations that change together near each other, use descriptive file names, and avoid catch-all files named `Util` or `Common` without a concrete domain.

Prefer `val` when a reference is not reassigned and prefer clear expressions over deeply nested scope-function chains. Keep scope functions short enough that the receiver and returned value are obvious. Use explicit lambda parameter names when nested lambdas would make `it` ambiguous.

## Preserve API and build compatibility

Treat public declarations, generated JVM signatures, serialized shapes, and Gradle plugin settings as compatibility surfaces. Inspect downstream usage before changing visibility, nullability, default arguments, overloads, or data representation. Run the project's configured formatting, compilation, API compatibility, and test tasks for each affected target.

Do not add a Kotlin plugin, language version, JDK toolchain, target, formatter, or dependency solely to make an example run. Use the versions and tasks already selected by the consuming project.

## Review checklist

- Confirm compiler, language, and API settings separately.
- Check every source set and target that consumes the declaration.
- Prefer the repository's formatter and build tasks over local style guesses.

```kotlin
package org.example.catalog

internal fun normalizedName(raw: String): String = raw.trim()
```

Keep examples like this independent of build assumptions. The consuming project decides which source root, package layout, and compilation task apply.
