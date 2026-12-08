# C# Coding Standards

## Overview

Version-aware C# and .NET guidance for baselines, APIs, nullability, resource
lifetime, async work, collections, reliability, security and testing. Includes
dependency-free examples; linking or browsing does not install an SDK, enforce
analyzers or run code.

Canonical ID: `coding-standards/csharp`. Manifest name: `csharp-standards`.
Version: 1.2.0. C++, C and Q# have separate modules and independent links.
Search spellings C#, csharp, C sharp and c-sharp are metadata tags, not alternative
filesystem identities. No framework/workload is a mandatory dependency.

## Key Benefits

- Match syntax and APIs to actual project targets.
- Define ownership, nullability, cancellation and observable outcomes.
- Use the same guidance in Augx CLI, GUI, context refresh and exports.

## Supported baselines

Rules follow configured SDKs, target frameworks, language versions and analyzer
policy, including constrained .NET Framework projects. The SDK builds code, a
runtime executes it, a TFM selects APIs, LangVersion selects syntax, and .NET
Standard defines shared APIs rather than a runtime. At review on 2026-12-08,
.NET 10 LTS and .NET 11 STS were supported through November 2028. Examples
multi-target net10.0/C# 14 and net11.0/C# 15 using TFM language defaults. This is
a teaching baseline, not a consumer minimum; .NET Framework is not tested.
ASP.NET Core, EF Core, WPF, Unity, MAUI and Native AOT remain conditional.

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

These Augx commands do not need a .NET SDK. `augx init` creates project
configuration when needed. For checkout validation after `npm run build`, use
`node cli/dist/cli.js` in place of a potentially older global augx.

## Usage in the terminal GUI

Run `augx gui` or `augx gui --project <directory>`. Search C#, csharp, C sharp,
c-sharp, .NET or dotnet; browse the README, rules and examples. Confirm to link;
declining cancels. Link and unlink preserve unrelated modules and settings.
Exports (`augx export --target all`) and mirrors are opt-in, and hand-edited
targets retain ownership protection. Linking alone does not install a hook or
prove that a host loaded the rules.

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
and expected failures. [CHANGELOG.md](CHANGELOG.md) records module releases.
Rules stay flat because the loader does not recurse into rule subdirectories.

## Character Count

49924 characters across all module files, including manifests and this README,
computed using calculateModuleCharacterCount. This is a self-inclusive UTF-16
string-length count, not bytes or only the loaded rules. LF checkout attributes
keep it stable; counts must be recomputed to a fixed point after content changes.

## Version

1.2.0, versioned independently of the Augx CLI.

## References

Primary references checked during authoring on 2026-12-08:

- [C# language versioning](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning)
- [.NET releases and support](https://learn.microsoft.com/en-us/dotnet/core/releases-and-support)
- [Artifacts output layout](https://learn.microsoft.com/en-us/dotnet/core/sdk/artifacts-output)
- [Nullable references](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/null-safety/nullable-reference-types)
- [Async return types](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types)
- [Asynchronous disposal](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-disposeasync)
- [ConfigureAwait FAQ](https://devblogs.microsoft.com/dotnet/configureawait-faq/)

Documentation can describe preview features. Confirm the selected stable target's
support before adopting any feature beyond these examples' declared baseline.
