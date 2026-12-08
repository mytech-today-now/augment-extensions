# Executable C# examples

Baseline: .NET 10 SDK/reference packs, net10.0 runtime and C# 14. This is an
examples-only baseline, not a consumer minimum. Check the current support policy
before selecting a project target. It requires no NuGet packages, test SDK,
workloads, network services or provider keys. NuGet.Config
clears package feeds; restore uses the SDK's installed reference packs. An SDK
without the net10.0 reference pack cannot restore this project offline. Use a
compatible SDK rather than enabling a feed without review.

From the Augx repository root:

```sh
dotnet --info
dotnet build augment-extensions/coding-standards/csharp/examples/CSharpExamples.csproj -c Release --artifacts-path test-artifacts/csharp-build
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll --verify
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll 42
```

The final two commands print `verification passed` and
`quantity=42 total=42 releases=1`, respectively, with exit 0. Use an absolute
artifacts path when invoking from another directory, and quote paths with spaces.
All generated files, including obj, belong outside this shipped directory. Do
not run a bare build that creates bin/obj beside these examples. The .NET 8 SDK
introduced the artifacts option; building this project needs the net10.0
reference pack. No root global.json is imposed on Augx users.

```sh
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll invalid
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release/CSharpExamples.dll 1001
```

Both expected-failure commands return 2 and print `rejected releases=1` to
stderr. Do not combine them in an unchecked script that treats a nonzero exit as
a passing test. No argument returns 2 with usage. The harness throws and exits
nonzero for unexpected behavior in both Debug and Release builds. Run the
executable with `--verify`; `dotnet test` is not its verification entry point.

- [Quantity.cs](Quantity.cs): immutable value contract, null/format/range parsing,
  explicit equality and hashing.
- [BatchReader.cs](BatchReader.cs): owned reader factory, async cancellation,
  cleanup on every acquired-resource path, one-pass LINQ summary and checked sum.
- [Program.cs](Program.cs): complete command entry point, truthful failure status
  and a tracking reader. No raw rejected input is logged.
- [Verification.cs](Verification.cs): boundary rejection, constructor invariant,
  hash lookup, success/failure cleanup, pre-cancellation without acquisition,
  signalled cancellation during an awaited read, single enumeration, empty data
  and overflow. Its timeouts detect a hang; they do not schedule the cancellation.

The reader abstraction is an in-memory demonstration. It does not establish
filesystem durability, network cancellation, multithreaded race freedom, or
framework integration. IAsyncDisposable guidance is in the rules; TextReader
owns synchronous cleanup here, so these examples use using rather than inventing
an async disposal implementation.
