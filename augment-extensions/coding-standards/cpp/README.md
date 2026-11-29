# C++ Coding Standards

Version 1.0.0 supplies project-agnostic C++ guidance and dependency-free C++17 examples. The canonical Augx ID is `coding-standards/cpp`; the manifest name is `cpp-standards`.

## Overview

Inspect the consuming project's compiler, standard library, language flags, build files, CI targets, exception policy, and supported platforms before choosing features. These rules cover C++11 through C++23 with explicit version labels. They do not raise an existing project's baseline. An Augx extension module is a package of guidance, unrelated to the C++20 language module feature.

Linking exposes static instructions. It does not enforce rules, install compilers, run analysis, or change a project's build configuration. The examples require C++17, its standard library, threads, and exceptions. No C++20 or C++23 example targets are included.

## Installation

From the consuming project, using an Augx installation that contains this module:

```sh
augx link coding-standards/cpp
augx list --linked
augx show coding-standards/cpp
augx show coding-standards/cpp rules/ownership-and-lifetime.md
augx unlink coding-standards/cpp
```

In this repository, build with `npm run build` and use `node cli/dist/cli.js` in place of `augx`. Use an absolute CLI path in separate consumers. `augx search cpp`, `augx search "C++"`, and `augx gui` discover this module and its assets.

## Usage

1. Establish the project's actual baseline using [language and portability](rules/language-and-portability.md).
2. Read the focused rules for the change, then follow the project's established style and tooling.
3. Use owning values for stored state, document borrows, and validate external inputs at boundaries.
4. Build and test against the supported compiler and library combinations. Record unavailable checks explicitly.

Use `augx export --target all` or `augx link coding-standards/cpp --mirror all` for other tools. Inspect drift before replacing edited output. Keep live task data in the configured MCP source.

## Contents

All rule files are flat under `rules/` so ordinary Augx rule loading can read them.

- [Language and portability](rules/language-and-portability.md): feature baselines, platforms, naming, and conditional constraints.
- [Ownership and lifetime](rules/ownership-and-lifetime.md): RAII, ownership, special members, and borrowed views.
- [API and error design](rules/api-and-errors.md): invariants, types, exceptions, explicit errors, and safe arithmetic.
- [Library and generic programming](rules/library-and-generics.md): algorithms, containers, templates, and modern features.
- [Concurrency](rules/concurrency.md): synchronized state, predicates, cancellation, and thread lifetime.
- [Organization and builds](rules/organization-and-builds.md): headers, ABI, C interoperability, CMake, and dependencies.
- [Testing, security, and performance](rules/testing-security-performance.md): tests, tooling, sanitizers, fuzzing, and measurement.
- [C++17 examples](examples/README.md): ownership and parsing with cleanup on rejection, value/API design with algorithms, and a synchronized worker with deterministic shutdown.
- [Changelog](CHANGELOG.md): release history. The repository's root MIT license covers this module.

## Examples and validation

Prerequisites: CMake 3.20 or newer, CTest (included with CMake), a C++17 compiler and standard library, and a working platform thread implementation. Configure a suitable generator or use the compiler's developer shell on Windows. No package manager or network downloads are needed by the example build.

From the repository root, keep generated files outside the distributed module:

```sh
cmake -S augment-extensions/coding-standards/cpp/examples -B test-artifacts/cpp-examples -DCMAKE_BUILD_TYPE=Release
cmake --build test-artifacts/cpp-examples --config Release
ctest --test-dir test-artifacts/cpp-examples -C Release --output-on-failure
```

For an installed package, use its `examples/` source directory and an external build directory. See [expected results](examples/README.md), including intentional exit code 2.

Maintainer checks: `node cli/dist/cli.js validate coding-standards/cpp`, `npm run test:vitest -- tests/cpp-module.test.ts tests/cpp-file-inspection.test.ts`, and `node cli/dist/cli.js catalog --output cli/MODULES.md --check`. After `npm pack --pack-destination test-artifacts`, run `node scripts/verify-gui-package.cjs <tarball>` for installed-package checks.

## Relationship to C

The [C module](../c/README.md) remains independently linkable for C translation units and APIs. Use this module for C++ lifetime, templates, library types, exceptions, and synchronization. Check build context for ambiguous `.h` files and case-sensitive `.C` versus `.c`. Follow the organization rule for mixed-language boundaries.

## Sources and version policy

Consult the [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines), [GCC](https://gcc.gnu.org/projects/cxx-status.html), [Clang](https://clang.llvm.org/cxx_status.html), and [MSVC](https://learn.microsoft.com/en-us/cpp/overview/visual-cpp-language-conformance?view=msvc-170) feature tables. Check library support separately via [libstdc++](https://gcc.gnu.org/onlinedocs/libstdc++/manual/status.html), [libc++](https://libcxx.llvm.org/Status/), or MSVC's library table. Rolling tables cover multiple releases; verify the installed release. Future and experimental standards are outside the defaults.

## Character Count

Both manifests record Augx's self-inclusive UTF-8-decoded JavaScript string length. LF line endings stabilize checkout counts. Module and workspace release versions are independent.
