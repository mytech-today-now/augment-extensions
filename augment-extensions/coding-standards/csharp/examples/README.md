# Executable C# examples

The project targets net10.0/C# 14 and net11.0/C# 15, with `LangVersion` unset so
each TFM selects its compatible default. These are teaching targets, not consumer
minimums; see the baseline rule for support lifecycle guidance. Use SDK 10+ with
net10.0 packs or SDK 11+ with net11.0 packs. Building both offline needs SDK 11+
and both reference packs because NuGet.Config clears package feeds. No packages,
test SDK, workloads or services are required. SDK 8+ supports the artifacts option.

From the Augx repository root, build both targets and run the verification
harness and valid input on each output:

```sh
dotnet --info
dotnet build augment-extensions/coding-standards/csharp/examples/CSharpExamples.csproj -c Release --artifacts-path test-artifacts/csharp-build
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_net10.0/CSharpExamples.dll --verify
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_net10.0/CSharpExamples.dll 42
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_net11.0/CSharpExamples.dll --verify
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_net11.0/CSharpExamples.dll 42
```

For each target, `--verify` prints `verification passed`; input `42` prints
`quantity=42 total=42 releases=1`. To build one framework, pass
`--framework net10.0` or `--framework net11.0`. Replace the TFM portion of the
output directory in the run commands when using a different artifacts path.

Run these rejection cases against each TFM output, replacing `<TFM>` with
`net10.0` and then `net11.0`:

```sh
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_<TFM>/CSharpExamples.dll invalid
dotnet test-artifacts/csharp-build/bin/CSharpExamples/release_<TFM>/CSharpExamples.dll 1001
```

Each returns 2 and prints `rejected releases=1` to stderr. No argument returns
2 with usage. Do not treat nonzero as success without checking the expected
result. This executable harness, not `dotnet test`, is the verification entry
point; unexpected behavior throws and exits nonzero in Debug and Release.

- [Quantity.cs](Quantity.cs): immutable value, parsing, range and equality.
- [BatchReader.cs](BatchReader.cs): owned reader, cancellation, cleanup and
  checked summary.
- [Program.cs](Program.cs): command entry point, failure status and test reader.
- [Verification.cs](Verification.cs): boundaries, cleanup, cancellation,
  enumeration, empty input and overflow.

The reader is an in-memory demonstration. It does not prove filesystem
durability, network cancellation, race freedom or framework integration.
TextReader owns synchronous cleanup here, so the sample uses `using`; it does
not invent an async disposal implementation.
