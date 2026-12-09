# Testing, Tooling, and Documentation

## Test behavior and boundaries

Test pure functions directly with deterministic inputs and outputs. Cover valid, invalid, empty, boundary, and overflow cases. For I/O, time, randomness, and external services, inject or isolate the dependency so tests do not rely on the developer's machine or a live provider.

- Test domain behavior independently of framework or storage adapters.
- Test parsing and serialization with representative valid and malformed data.
- Verify cancellation, failure, cleanup, and retry behavior at asynchronous boundaries.
- Keep parallel tests isolated from shared files and mutable static state.
- Use a project-approved test framework and avoid adding one only for a small sample.
- Do not treat a build as proof that assertions executed.

For a pure parser, exercise representative boundaries through the project's test framework rather than testing only one successful input:

```fsharp
let cases = [ "2", true; "", false; "0", false; "-1", false; "1.5", false ]

for input, shouldSucceed in cases do
    let succeeded = parseQuantity input |> Result.isOk
    assert (succeeded = shouldSucceed)
```

Replace the built-in `assert` with the project's normal test assertion when this example is moved into a test suite.

## Keep build and analysis reproducible

Use the SDK and package-management commands already documented by the repository. Review compiler warnings, analyzers, formatting, and test results instead of suppressing diagnostics broadly. Keep `.fsproj` source order and project references deterministic.

If the repository uses a formatter such as Fantomas, follow its version and configuration. Do not introduce a global tool or change repository formatting policy for a local edit. Use the compiler, formatter, analyzers, and tests against every supported target when practical.

## Document the actual contract

Document public functions, types, units, ownership, exceptions, cancellation, and compatibility constraints. Explain examples' SDK and target framework requirements. Keep XML documentation and generated API references consistent with the code. Avoid claiming a feature is supported just because one local compiler accepts it.

## Review dependencies and warnings

- Keep package versions governed by repository policy.
- Review vulnerability and license reports with the project's supported tooling.
- Fix warnings where practical; suppress a specific warning only with a local explanation.
- Keep tests offline and deterministic unless the test is explicitly an integration test with a controlled service.
- Record compiler or platform checks that could not run rather than inferring them from static inspection.
