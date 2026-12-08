# Testing, tooling and portability

## Verify behavior at the right layer

- Reuse the repository's xUnit, NUnit, MSTest or other existing framework. For
  small dependency-free guidance, an executable verification harness is adequate
  when failures return nonzero and assertions remain active in Release builds.
- Test public outcomes: returned data, diagnostics, state transitions and cleanup.
  Avoid tests that merely repeat the implementation's LINQ expression.
- Cover null, empty, boundary, overflow, partial input and expected rejection.
  Test exception propagation and cancellation separately from invalid data.
- Control clocks, random seeds, I/O and scheduling at real boundaries. A fake
  reader that signals when an awaited read begins enables deterministic mid-read
  cancellation without relying on arbitrary sleeps.
- Check disposal counts after success and failure. Test pre-cancellation before
  resource acquisition and cancellation after acquisition as different contracts.

The example harness uses explicit checks that throw on unexpected results. It
verifies equality/hash lookup, single enumeration, invalid data and cancellation.
It is run as an executable, not by `dotnet test`; there is no test SDK dependency.

## Use the consuming repository's quality gates

1. Inspect available SDKs, global.json and target packs before restoring/building.
2. Restore using existing sources and lock policy. Report network/credential
   requirements; never silently substitute an untrusted package feed.
3. Run a focused build and behavior tests, then affected targets and integration
   checks. Record exact SDK, runtime, target framework, OS and configuration.
4. Use `dotnet format --verify-no-changes` where the project adopts that formatter.
   Do not reformat an entire legacy tree to add a new method.
5. Keep analyzers and .editorconfig consistent with the current warning baseline.
   Narrow a justified suppression; do not disable nullable or all warnings to
   make a new example compile. Keep warnings-as-errors changes scoped.

For this module, from the Augx repository root:

```sh
dotnet build augment-extensions/coding-standards/csharp/examples/CSharpExamples.csproj -c Release --artifacts-path test-artifacts/csharp-build
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll --verify
```

The artifacts option requires SDK 8 or later. This project requires a compatible
.NET 10 SDK and net10.0 reference pack to build, then a .NET 10 runtime to execute
unless explicitly published self-contained through a separately reviewed
workflow. See the example README for additional commands and the offline NuGet
configuration. Normal Augx commands do not run these steps.

## Scope portability evidence honestly

Filesystem casing, path separators, line endings, encoding, globalization, time
zones and process APIs can differ by OS. Exercise the platforms a consumer
actually supports. WPF or another Windows workload is a project constraint, not
a prerequisite for general C# guidance. A Linux container build verifies that
container's target, not native Windows or macOS compilation.

Compilation alone does not prove correctness, and successful local examples do
not prove provider, GUI accessibility, production load or deployment behavior.
Record unavailable tools as NOT RUN and unsupported environment claims as
NOT VERIFIED. Do not install a global SDK merely to browse static module assets.

Reference: [dotnet build and external artifacts](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-build).
