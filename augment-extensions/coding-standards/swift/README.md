# Swift Coding Standards

Version 1.0.0 provides project-agnostic Swift guidance for libraries, command-line tools, services, and applications.

## Overview

Use this module to design clear APIs, preserve value and ownership invariants, handle failures explicitly, and review concurrent code against the consuming project's configuration. It supplies static guidance and dependency-free examples. Linking or browsing it does not install Swift, run examples, change build settings, or require an Apple framework.

## Scope and platform boundary

The general rules apply to Swift on supported platforms, including non-Apple platforms where the project's toolchain and dependencies are available. SwiftUI, UIKit, AppKit, Xcode, Apple SDK availability, and Keychain advice is labeled Apple-specific. Foundation and platform SDK APIs have their own availability and portability constraints; importing a familiar module is not evidence that an API exists on every platform.

## Installation

In an initialized Augx project:

```bash
augx link coding-standards/swift
augx show coding-standards/swift README.md
augx search swift-standards
```

Use `augx gui` to search Swift, browse its README/rules/examples, and link or unlink the guidance. The canonical ID is `coding-standards/swift`; the manifest name is `swift-standards`.

## Usage

1. Inspect `Package.swift`, compiler selection, target settings, deployment targets, supported platforms, and CI before choosing syntax or APIs.
2. Read the baseline rule, then the rules for the change. Keep platform UI code separate from portable domain code where the project architecture permits.
3. Review optional/error behavior, ownership, isolation, cancellation, and externally visible API changes at call sites.
4. Run the consuming project's existing build and behavior tests with its supported configurations. Record unavailable toolchains and platform checks explicitly.

## Contents

- [Baseline and API design](rules/01-baseline-and-api-design.md): toolchain/language mode, package boundaries, naming, access control, protocols, and generics.
- [Values, collections, and errors](rules/02-values-collections-and-errors.md): invariant-preserving types, enums, optionals, collection indices, validation, and failure contracts.
- [Ownership and boundaries](rules/03-ownership-and-boundaries.md): ARC, closure captures, resource lifetimes, unsafe interfaces, and Apple-specific UI boundaries.
- [Concurrency and isolation](rules/04-concurrency-and-isolation.md): structured tasks, actor reentrancy, Sendable, cancellation, and version-sensitive isolation settings.
- [Testing, security, and performance](rules/05-testing-security-and-performance.md): meaningful tests, SwiftPM/Xcode boundaries, documentation, input/secrets, and measurement.
- [Example instructions](examples/README.md), [ValidatedQuantity.swift](examples/ValidatedQuantity.swift), and [Inventory.swift](examples/Inventory.swift): two independent executables with success, invalid-input, value-copy, isolation, and cancellation checks.

## Project-version policy

The consuming project's compiler version, Swift language mode, deployment targets, build configuration, and supported platforms are authoritative. A newer compiler can compile an older language mode. A `swift-tools-version` declaration sets the package tools and manifest API baseline; inspect target language settings as well. Do not raise any of these baselines just to follow this module.

The examples deliberately target Swift 6.0 or later in Swift 6 language mode, with the compiler's ordinary nonisolated default and no upcoming-feature flags. They use only the standard library and concurrency runtime, with no package or Apple SDK dependency. This is an example baseline, not a minimum version for every consumer of the guidance. The deployment environment must supply the runtime supported by its installed Swift toolchain.

Official documentation describes concurrency introduced in Swift 5.5 and full data-race checking in Swift 6 language mode. The migration guide also documents incremental checking in Swift 5 mode. These facts do not imply that every Swift 5 compiler supports every checking flag. Follow that guide for the actual tools version. See the concurrency rule for Swift 6.2 isolation options. Preview snapshots, experimental features, proposal text, and released compiler implementations are different evidence; check proposal status and actual compiler behavior before adopting a feature.

## Sources and recommendation policy

Sources checked on 2026-11-29. Language and tool behavior below is grounded in these primary references. Choices such as preferring small value types, narrow access, bounded work, and boundary validation are this module's recommendations, to be applied with project context. No claim is made that the examples have been compiled on every platform or toolchain.

- [The Swift Programming Language](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/): language semantics, access control, collections, generics, errors, ARC, and concurrency.
- [Swift API Design Guidelines](https://www.swift.org/documentation/api-design-guidelines/): naming, argument labels, documentation, and API use sites.
- [Swift 6 migration guide](https://www.swift.org/migration/documentation/migrationguide/): compiler versus language mode and incremental migration.
- [Enable data-race safety checking](https://www.swift.org/migration/documentation/swift-6-concurrency-migration-guide/enabledataracesafety/): version-specific checking settings.
- [Swift Package Manager documentation](https://docs.swift.org/main/documentation/packagemanagerdocs/): targets, dependencies, manifests, builds, and testing. [PackageDescription reference](https://docs.swift.org/package-manager/PackageDescription/PackageDescription.html) explains tools-version semantics.
- [SE-0461](https://github.com/swiftlang/swift-evolution/blob/main/proposals/0461-async-function-isolation.md) and [SE-0466](https://github.com/swiftlang/swift-evolution/blob/main/proposals/0466-control-default-actor-isolation.md): implemented Swift 6.2 features whose use depends on configuration.
- [Swift Testing](https://github.com/swiftlang/swift-testing): first-party testing options and XCTest coexistence. Keep the project's supported test framework.
- [Apple Keychain Services](https://developer.apple.com/documentation/security/keychain-services): Apple-specific credential storage.

## Character Count

The exact recursive character count is 39,759. It includes every file under this module, including both manifests, this README, the changelog, rules, and examples, using `calculateModuleCharacterCount` (UTF-8 decoded JavaScript string lengths). Module-scoped LF line endings keep the count stable across checkouts. Both manifests record the same count.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial release contents.
