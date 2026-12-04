# Rust Coding Standards

Version 1.0.0 provides project-agnostic Rust guidance for libraries, applications, command-line tools, and services.

## Overview

Use these rules to build clear APIs, maintain ownership and safety invariants, handle failures explicitly, and review concurrent code against the consuming project's configuration. The module includes a small, dependency-free Cargo example. It does not select an async runtime, framework, target, or third-party crate for a consuming project.

## Version and platform baseline

Inspect the consuming package's `Cargo.toml`, workspace, `rust-toolchain.toml`, lockfile, target configuration, and CI before choosing syntax or dependencies. Its configured edition, compiler version, target, and Minimum Supported Rust Version (MSRV) are authoritative.

Rust 2024 became stable with rustc 1.85.0. The included example intentionally uses edition 2021 and declares Rust 1.70 as its MSRV to demonstrate an explicit compatibility baseline. That example baseline is not a recommendation to change an existing project. The example uses only `std` and has no operating-system-specific code. It assumes an installed Rust toolchain with Cargo and a supported target.

## Installation

In an initialized Augx project:

```bash
augx link coding-standards/rust
augx search rust-standards
augx show coding-standards/rust README.md
```

Use `augx gui` to search Rust, browse the README, rules, and example as static files, and link or unlink the module. Browsing does not execute code or install Rust.

## Usage

1. Read the project's edition, `rust-version`, target, workspace membership, compiler selection, feature set, and dependency policy.
2. Load the rules relevant to the change. Keep public APIs small and preserve the project's existing error and compatibility contracts.
3. Review ownership transfer, borrow boundaries, unsafe obligations, concurrency, cancellation, and dependency changes at their call sites.
4. Run the project's existing formatting, lint, build, and test commands on supported targets. Record unavailable compiler or platform checks.

## Contents

- [Project baselines and structure](rules/01-project-baselines-and-structure.md): editions, compiler and MSRV, Cargo workspaces, dependencies, modules, and layout.
- [Ownership, types, and APIs](rules/02-ownership-types-and-apis.md): moves, borrowing, lifetimes, types, traits, visibility, naming, and API stability.
- [Errors and safety](rules/03-errors-and-safety.md): `Option`, `Result`, error boundaries, panics, validation, and unsafe obligations.
- [Concurrency and async](rules/04-concurrency-and-async.md): synchronization, `Send` and `Sync`, runtime choice, task ownership, and cancellation.
- [Testing, quality, and performance](rules/05-testing-quality-and-performance.md): Cargo tests, rustfmt, Clippy, security, dependencies, documentation, and measured optimization.
- [Dependency-free Cargo example](examples/README.md): a Rust 2021 library crate with a Rust 1.70 MSRV, standard-library-only implementation, and unit tests.

## Official references

- [The Rust Programming Language](https://doc.rust-lang.org/book/): language concepts, ownership, error handling, and concurrency.
- [The Rust Reference](https://doc.rust-lang.org/reference/): normative language details, including unsafe operations and edition differences.
- [The Rust Edition Guide](https://doc.rust-lang.org/edition-guide/): edition changes, compatibility, and migrations.
- [Cargo manifest format](https://doc.rust-lang.org/cargo/reference/manifest.html): package, edition, workspace, target, and dependency configuration.
- [Cargo Rust version policy](https://doc.rust-lang.org/cargo/reference/rust-version.html): the `rust-version` field and MSRV expectations.
- [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/): recommendations for public crate APIs and documentation.
- [Clippy documentation](https://doc.rust-lang.org/clippy/): lint groups, defaults, and configuration.
- [Async Book cancellation guidance](https://rust-lang.github.io/async-book/part-guide/more-async-await.html): cooperative execution and cancellation behavior.

## Character Count

The verified character count is 26,599. It covers all visible files in this module directory, including both manifests, this README, the changelog, rules, and examples. Hidden files are excluded, matching the repository character-count utility. The same count is recorded in `module.json` and `metadata.json`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
