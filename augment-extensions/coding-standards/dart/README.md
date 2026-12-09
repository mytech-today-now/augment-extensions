# Dart Coding Standards

Project-agnostic guidance for Dart language code in packages, command-line tools, services, and shared libraries. This is Dart language and SDK guidance, not a Flutter UI standards module.

## Overview

Use these rules to make Dart code compatible with a declared SDK baseline, preserve sound types, design clear APIs, handle asynchronous work and resources deliberately, and maintain packages safely. The consuming project's SDK constraints, supported platforms, dependency policy, API guarantees, and established conventions remain authoritative.

## Compatibility

The module baseline is Dart 3.0.0 or later. Its rules and examples use language features available from Dart language version 3.0, including records, patterns, and sound null safety. The official Dart changelog listed Dart 3.14, released on 2026-11-11, as the latest stable release when these references were checked on 2026-12-09. The module deliberately uses a Dart 3.0 baseline rather than requiring the latest release.

Before applying a rule, inspect the project's `pubspec.yaml`, SDK pin, CI matrix, deployment targets, and dependency constraints. Do not raise a project's minimum version solely to adopt an optional syntax feature. See [sources.md](sources.md) for version-sensitive references.

## Installation

In a project initialized with Augx:

```sh
augx search dart
augx show coding-standards/dart
augx show coding-standards/dart README.md
augx link coding-standards/dart
augx gui
```

Linking supplies static guidance. It does not install the Dart SDK, Flutter, packages, editors, or CI services.

## Usage

1. Confirm the project's SDK and language-version constraints before using syntax or APIs.
2. Follow the repository's existing formatter, analyzer, package, test, and CI configuration.
3. Validate untrusted values at boundaries and make error, cancellation, and resource ownership explicit.
4. Check public API and dependency changes against the package's supported versions and platform matrix.
5. Run the project's checks with the oldest supported SDK and its selected dependency resolution.

## Contents

| Rule | Use it for |
|---|---|
| [Project baseline and style](rules/01-project-baseline-and-style.md) | SDK constraints, package layout, naming, formatting, and analysis |
| [Types and API contracts](rules/02-types-and-api-contracts.md) | Null safety, generics, records, patterns, and type evolution |
| [Collections and data modeling](rules/03-collections-and-data-modeling.md) | Mutability, equality, collection choice, and iteration |
| [Asynchrony and concurrency](rules/04-asynchrony-and-concurrency.md) | Futures, streams, isolates, cancellation, and error flow |
| [Errors and resource boundaries](rules/05-errors-and-resource-boundaries.md) | Validation, exceptions, files, network input, and cleanup |
| [Packages and public APIs](rules/06-packages-and-public-apis.md) | Dependencies, version constraints, package contracts, and supply chain |
| [Security and platform boundaries](rules/07-security-and-platform-boundaries.md) | Secrets, privacy, untrusted data, and conditional Flutter concerns |
| [Testing and maintenance](rules/08-testing-and-maintenance.md) | Tests, analysis, formatting, documentation, CI, and upgrades |

## Examples

See [examples/README.md](examples/README.md) for SDK requirements and commands. The examples use only Dart SDK libraries and make no network requests. They illustrate a small value model, validated JSON input, early stream termination, and a native isolate computation. They are teaching examples, not production-ready applications. Augx displays their source as static text and never executes them.

## Character Count

The verified recursive character count is 37,902 characters. It includes all module files, including this README and both metadata files.

## Version

1.0.0

See [CHANGELOG.md](CHANGELOG.md) for changes.
