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

## Choose a target with its support lifecycle in mind

Check Microsoft's current support policy and host constraints when selecting a
modern .NET TFM. Choose an LTS or STS cadence the team can patch, and plan
migration before end of support. An installed runtime or reference pack does not
mean the release still receives servicing. .NET Framework and .NET Standard
have separate compatibility and support considerations.

## Feature gates

Use the target framework's default language version unless compatibility needs
an explicit stable version. Leave `LangVersion` unset for the TFM default.
Explicit `default` instead selects the compiler's latest version regardless of
the TFM. Avoid `latest` and `preview` for reproducible releases. Check API and
runtime requirements as well as syntax. Nullable references and using
declarations arrived in C# 8; record classes in C# 9; file-scoped namespaces
and record structs in C# 10; required members in C# 11; collection expressions
in C# 12. These features do not mandate migration.

The runnable examples cover net10.0 and net11.0. Leave `LangVersion` unset so
each TFM selects its matching stable language version: C# 14 for net10.0 and
C# 15 for net11.0. At review on 2026-12-08 both targets were supported; .NET 10
is LTS and .NET 11 is STS, with both support windows through November 2028.

The multi-target project declares:

```xml
<PropertyGroup>
  <TargetFrameworks>net10.0;net11.0</TargetFrameworks>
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
[C# language versioning](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning),
[.NET releases and support](https://learn.microsoft.com/en-us/dotnet/core/releases-and-support),
[.NET Standard](https://learn.microsoft.com/en-us/dotnet/standard/net-standard).
