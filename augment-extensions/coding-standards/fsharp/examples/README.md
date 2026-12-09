# F# examples

This dependency-free console project demonstrates discriminated unions, validated values, pattern matching, a sequence pipeline, and cancellation-aware .NET task interop.

## Requirements and commands

The sample targets `net10.0` and uses the language version supplied by the selected .NET SDK. It has no external NuGet dependencies. Run these commands from the repository root. Build artifacts are directed to the ignored `test-artifacts/` directory.

```sh
dotnet --info
dotnet build augment-extensions/coding-standards/fsharp/examples/FSharpExamples.fsproj --configuration Release --artifacts-path test-artifacts/fsharp-build
dotnet run --project augment-extensions/coding-standards/fsharp/examples/FSharpExamples.fsproj --configuration Release --artifacts-path test-artifacts/fsharp-build --no-build -- 2
```

The successful run uses `sample.txt` beside `Program.fs` and prints:

```text
state = submitted
total units = 3
items with at least 2 units = cable
words = 4
```

Passing `0` as the first argument demonstrates domain validation. The program prints `Quantity must be greater than zero.` to standard error and exits with code 2 without reading the sample file. The async file read accepts and passes a cancellation token to the .NET API.

The example is a teaching project, not a template for every F# application. Select a target framework, SDK, test framework, package feed, and deployment model from the consuming repository's support policy.
