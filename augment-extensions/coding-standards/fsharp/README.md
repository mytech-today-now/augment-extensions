# F# Coding Standards

## Overview

Project-agnostic guidance for F# code and .NET interoperation. The module covers project baselines, functional design, types, state, validation, resources, collection evaluation, asynchronous work, security, testing, and tooling. The examples are a small .NET console project with no third-party packages. Browsing or linking the module does not install an SDK or execute its examples.

Canonical ID: `coding-standards/fsharp`. Manifest name: `fsharp-standards`. Language metadata is `fsharp`. Search tags include `F#`, `fsharp`, `F sharp`, and `f-sharp`. These spellings identify the same module; F# remains independent from C#, Q#, and Fortran.

## Scope and baseline policy

Inspect the consuming repository's selected .NET SDK, target framework, F# language version, runtime, package sources, analyzers, build configuration, and CI before recommending syntax or APIs. The SDK supplies build tools, the target framework selects reference APIs, the language version controls syntax, and the runtime executes the application. These settings are related but are not interchangeable.

The example project targets `net10.0` and uses the SDK's default F# language version. This is a reproducible example baseline, not a minimum for consumers or a recommendation to upgrade. Check feature and API support against the selected SDK and target. Preview language modes are not defaults. Frameworks such as ASP.NET Core, Fable, UI toolkits, cloud SDKs, and database libraries are optional project choices.

## Installation

The module ships with Augx and adds no CLI or runtime dependency. In a project initialized for Augment Extensions, link it with `augx link coding-standards/fsharp`.

## Usage

### CLI

In a project initialized for Augment Extensions:

```sh
augx list --linked
augx show coding-standards/fsharp
augx show coding-standards/fsharp README.md
augx show coding-standards/fsharp rules/05-async-tasks-and-concurrency.md
augx validate coding-standards/fsharp
augx unlink coding-standards/fsharp
```

For a repository checkout after `npm run build`, use `node cli/dist/cli.js` in place of a potentially older global `augx` command.

### Terminal GUI

Run `augx gui` or `augx gui --project <directory>`. Search for `F#`, `fsharp`, `F sharp`, or `f-sharp`, inspect the metadata, and browse the README, rules, and examples as static files. Select the F# module by its canonical ID to link or unlink it. Existing links and project settings are retained by the normal module lifecycle. Browsing does not run F# code or install a .NET SDK.

When automatic context refresh is configured for a project and this module is linked, the `.fs`, `.fsi`, `.fsx`, and `.fsproj` extensions select F# guidance. Other extensions are not added as aliases for F#.

## Contents

Rules are flat Markdown files because module rule loading reads the top-level `rules/` directory.

- [Baselines and organization](rules/01-baselines-and-organization.md)
- [Functional design and types](rules/02-functional-design-and-types.md)
- [State, collections, and evaluation](rules/03-state-collections-and-evaluation.md)
- [Validation, errors, and resources](rules/04-validation-errors-and-resources.md)
- [Async, tasks, and concurrency](rules/05-async-tasks-and-concurrency.md)
- [.NET interop and security](rules/06-dotnet-interop-and-security.md)
- [Testing, tooling, and documentation](rules/07-testing-tooling-and-documentation.md)
- [Runnable examples](examples/README.md)
- [Changelog](CHANGELOG.md)

## Version

1.0.0, maintained independently from the Augx CLI version.

## Official references

Documentation checked on 2026-12-08:

- [F# style guide](https://learn.microsoft.com/en-us/dotnet/fsharp/style-guide/)
- [F# component design guidelines](https://learn.microsoft.com/en-us/dotnet/fsharp/style-guide/component-design-guidelines)
- [F# language reference](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/)
- [F# compiler options](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/compiler-options)
- [Async and Task programming](https://learn.microsoft.com/en-us/dotnet/fsharp/tutorials/async)
- [Async expressions](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/async-expressions)
- [Task expressions](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/task-expressions)
- [Computation expressions](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/computation-expressions)

## Character Count

32619 characters across all visible module files, including metadata and this README. The count uses the repository's calculateModuleCharacterCount function and JavaScript string length. Recalculate the manifests, this line, and the generated catalog to a fixed point after edits. Module-scoped LF attributes make counts consistent across Windows and Unix checkouts.
