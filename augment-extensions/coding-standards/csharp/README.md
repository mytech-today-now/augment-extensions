# C# Coding Standards

## Overview

Version-aware, language-focused guidance for C# and .NET projects: baselines,
types and APIs, nullability, resource lifetime, asynchronous work, collections,
reliability, security, testing and tooling. This static Augx module provides
readable rules and complete dependency-free examples. It does not install an SDK,
enforce analyzers or execute code when linked, browsed, exported or mirrored.

Canonical ID: `coding-standards/csharp`. Manifest name: `csharp-standards`.
Version: 1.0.0. C++, C and Q# have separate modules and independent links.
Search spellings C#, csharp, C sharp and c-sharp are metadata tags, not alternative
filesystem identities. No framework/workload is a mandatory dependency.

## Key Benefits

- Inspect actual targets before recommending newer syntax or runtime APIs.
- Express ownership, nullable contracts and cancellation with testable outcomes.
- Reuse one rule set through CLI, terminal GUI, context refresh and tool exports.
- Build/run complete examples without an external test package.

## Supported baselines

Rules adapt to configured SDKs, target frameworks, language versions and analyzer
policy, including constrained .NET Framework consumers. They distinguish SDK,
runtime and .NET Standard. Examples explicitly target net8.0 and C# 12; they do
not claim to compile on Framework or other targets. Newer syntax and APIs require
compatible tools and consumer support. ASP.NET Core, EF Core, WPF, Unity, MAUI
and Native AOT remain conditional project contexts.

## Installation

Install Augx using the root repository's normal Node/npm workflow. In an
initialized consuming project:

```sh
augx link coding-standards/csharp
augx list --linked
augx show coding-standards/csharp
augx show coding-standards/csharp rules/async-and-concurrency.md
augx validate coding-standards/csharp
augx unlink coding-standards/csharp
```

No .NET or C++ toolchain is needed for any command above. `augx init` creates the
project configuration when necessary. For checkout validation after `npm run
build`, use `node cli/dist/cli.js` in place of a potentially older global augx.

## Usage in the terminal GUI

Run `augx gui` in the consuming project, or `augx gui --project <directory>`.
Use Link / Unlink Modules, Search Modules or Browse Module Details and Usage.
Search C#, csharp, C sharp or c-sharp, then inspect README, rules or source assets.
Use Space to select the canonical ID, Enter to review, and the confirmation to
apply links. Declining leaves configuration unchanged. Search changes affect
only displayed IDs; C++ and pinned unrelated modules remain linked. Unchecking
C# removes its guidance without uninstalling software. Changes refresh before
the next menu and persist across restarts. Ctrl+C exits; Back returns from details.

For exports or mirrors:

```sh
augx link coding-standards/csharp --mirror cursor,windsurf
augx export --target all
```

Review combined outputs and ownership warnings. Hand-edited destinations retain
the existing protection. Linked rules can participate in already configured Augx
context-refresh hooks, including .cs/.csproj path hints; linking alone does not
install a host hook or prove that a host loaded the rules.

## Contents

Eight flat files load through the established rules directory reader:

- [Baselines and organization](rules/baselines-and-organization.md)
- [Naming, types and APIs](rules/naming-types-and-apis.md)
- [Nullability and contracts](rules/nullability-and-contracts.md)
- [Resources and errors](rules/resources-and-errors.md)
- [Async and concurrency](rules/async-and-concurrency.md)
- [Collections, LINQ and performance](rules/collections-linq-and-performance.md)
- [Reliability and security](rules/reliability-and-security.md)
- [Testing and tooling](rules/testing-and-tooling.md)

The [examples guide](examples/README.md) covers the complete project, commands
and expected failures. [CHANGELOG.md](CHANGELOG.md) records the initial version.
Rules stay flat because the loader does not recurse into rule subdirectories.

## Example verification

Prerequisites for compilation only: a compatible .NET SDK with net8.0 reference
packs and runtime. Inspect `dotnet --info`; installed runtimes alone are not an
SDK. From the repository root:

```sh
dotnet build augment-extensions/coding-standards/csharp/examples/CSharpExamples.csproj -c Release --artifacts-path test-artifacts/csharp-build
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll --verify
```

No test framework package is used. See the example guide for valid/invalid input
commands and exact exit/output contracts. No provider, database or UI framework
is exercised by these in-memory examples. Compiler, platform and host activation
evidence belong in the dated implementation report, not in a claim of universal
compatibility. Unavailable prerequisites must be reported as NOT RUN.

## Character Count

49920 characters across all module files, including manifests and this README,
computed using calculateModuleCharacterCount. This is a self-inclusive UTF-16
string-length count, not bytes or only the loaded rules. LF checkout attributes
keep it stable; counts must be recomputed to a fixed point after content changes.

## Version

1.0.0, versioned independently of the Augx CLI.

## References

Primary references checked during authoring on 2026-11-29:

- [Microsoft C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [Microsoft .NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Language-version configuration](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version)
- [Nullable references](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/null-safety/nullable-reference-types)
- [Async return types](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types)
- [Asynchronous disposal](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-disposeasync)
- [ConfigureAwait FAQ](https://devblogs.microsoft.com/dotnet/configureawait-faq/)
- [Build output and artifacts](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-build)

Documentation can describe preview features. Confirm the selected stable target's
support before adopting any feature beyond these examples' declared baseline.
