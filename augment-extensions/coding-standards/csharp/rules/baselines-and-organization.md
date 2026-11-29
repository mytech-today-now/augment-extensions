# C# baselines and project organization

## Establish the target before changing syntax

1. Read every affected .csproj, Directory.Build.props/targets, global.json,
   NuGet.Config, central package file, editor configuration and CI matrix.
2. Record TargetFramework or TargetFrameworks, LangVersion, Nullable,
   ImplicitUsings, warning policy, analyzers, platforms and deployment model.
3. Check the selected SDK with `dotnet --info` from the project directory.
   Installed runtimes alone cannot compile a project. Follow existing SDK
   selection and roll-forward policy rather than creating a repository-wide pin.
4. Identify consumers before changing public contracts or target frameworks.
   Build every supported target when changing shared code.

An SDK contains build tools and reference packs; a runtime executes compatible
applications. A target framework selects an API surface and runtime contract.
LangVersion controls accepted C# syntax and compiler behavior. These are related
but distinct choices. A newer compiler does not make unavailable runtime APIs
work on an older target. .NET Standard describes shared APIs, not an installable
runtime or a C# language version. .NET Framework cannot consume .NET Standard
2.1; keep an existing compatible target when Framework consumers require it.

## Feature gates

Use the target framework's supported default language version unless a documented
compatibility reason requires an explicit version. Do not select `latest` or
`preview` merely to fix a compiler error. Review library/runtime requirements as
well as syntax. Nullable references and using declarations arrived in C# 8;
record classes in C# 9; file-scoped namespaces and record structs in C# 10;
required members in C# 11; collection expressions in C# 12. None is a mandate to
migrate an established application. Check the current compiler and platform
documentation when proposing a newer feature.

The runnable examples deliberately declare a fixed teaching baseline:

```xml
<PropertyGroup>
  <TargetFramework>net8.0</TargetFramework>
  <LangVersion>12.0</LangVersion>
  <Nullable>enable</Nullable>
</PropertyGroup>
```

This fragment is part of the complete example project, not a configuration to
paste unconditionally into consumers. Guidance browsing has no SDK prerequisite.

## Structure for the actual application

- Keep namespaces aligned with the repository's naming and assembly boundaries.
  Use one clear public type per file when that is the local convention.
- Separate domain rules from filesystem, clock, network and UI adapters where
  that enables deterministic testing. Avoid creating projects for empty layers.
- Use existing package management, including central version management and
  lock files where adopted. Do not mix package sources or introduce a second
  dependency tool to add one library.
- Inspect transitive dependencies, license and target support before adoption.
  Reproduce restores in CI using the existing locked/reproducible workflow.
- Keep generated bin/obj and test output outside distributed guidance. Treat
  source generators as build dependencies with explicit review and versioning.

ASP.NET Core, EF Core, WPF, Unity, MAUI and Native AOT add their own constraints.
Load their rules only when the project uses them. For example, reflection-based
serialization may need a separate AOT/trimming decision; it is not a universal
language requirement. Do not add workloads to inspect or link this module.

References: [language-version configuration](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version),
[.NET Standard](https://learn.microsoft.com/en-us/dotnet/standard/net-standard).
