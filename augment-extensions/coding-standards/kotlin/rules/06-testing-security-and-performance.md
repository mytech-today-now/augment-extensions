# 06 Testing, Security, and Performance

Use the consuming project's test framework, compiler configuration, dependency policy, and target matrix. Tests should demonstrate public behavior and boundary conditions rather than mirror implementation details.

## Test the contract on supported targets

Test valid and invalid factory inputs, null and empty states, exhaustive state handling, exception translation, resource closure, and cancellation behavior. Prefer deterministic fakes and local values over network calls, wall-clock sleeps, or production credentials.

Use the project's selected test framework. `kotlin.test` provides portable assertions and test annotations, while a project may bind those APIs to its configured platform runner. For coroutine tests, use the test support already selected by the project and control scheduling rather than waiting for real time. Run common tests and platform-specific tests for the targets affected by a change.

## Protect runtime boundaries

Treat deserialized values, database content, environment variables, command arguments, and platform types as untrusted. Validate before authorization, persistence, indexing, or use in queries and output. Use parameterized database APIs and context-appropriate output encoding instead of interpolating user data into query or markup strings.

Do not commit credentials or copy them into examples, tests, logs, exceptions, or generated reports. Use the consuming project's secret store and least-privilege access pattern. Review new dependencies for provenance, maintenance, supported targets, and the smallest required capability.

## Measure before optimizing

Prefer a clear implementation until measurements show a problem. Benchmark on the runtime and workload that matter, include allocation and latency effects where relevant, and use the project's existing benchmark harness. Do not infer performance from syntax alone or present a microbenchmark as proof of application-wide improvement.

## Keep checks reproducible

Run the repository's formatter, compiler, tests, static analysis, and dependency checks with its wrapper or pinned tooling. Record the exact target and command. A successful compile for one target does not establish compatibility for other Kotlin/JVM, Android, JavaScript, Native, or WebAssembly targets.

## Review checklist

- Test public behavior, invalid inputs, and each affected configured target.
- Validate untrusted values before they reach authorization or persistence.
- Review dependency provenance and keep credentials out of examples and logs.
- Measure the real workload before changing a clear implementation for speed.

```kotlin
fun parsePort(raw: String): Int? =
    raw.toIntOrNull()?.takeIf { it in 1..65535 }
```

Test both valid and invalid ports through the public operation that uses the result. This parser does not replace authorization or other domain validation.
