# 6. Testing, diagnostics, and performance

## Test behavior with the selected toolchain

- Use the test runner already configured by the consumer. The built-in `node:test` runner is an option only when the project's minimum runtime supports the APIs the tests need.
- Cover public package entry points through the actual import and require forms the package promises. Verify packed contents when publication is part of the change.
- Test runtime input boundaries, async success and rejection, cancellation, stream failure, shutdown, and process exit behavior where those paths exist.
- Use temporary directories and files for filesystem tests. Clean up in `finally` or registered teardown, and do not modify a developer's real home or project data.
- Make tests deterministic. Inject clocks, random values, environment configuration, and external adapters at clear boundaries instead of relying on sleep or ambient machine state.
- Spawn a subprocess only when process isolation is the behavior being verified. Use the test runtime's exact executable path, fixed arguments, a timeout, bounded output, and cleanup.
- Run important tests on the consumer's oldest supported Node.js version and at least one current supported version when the CI matrix permits.

```js
import assert from 'node:assert/strict';

assert.equal(parsePageSize('25'), 25);
```

Use the consumer's configured test runner and place assertions in its normal test structure. The built-in `node:test` runner is conditional on the project's supported runtime.

## Observe without leaking data

- Use the project's logging and telemetry conventions. Include useful severity, operation, correlation, and error-code fields without dumping whole requests or environment objects.
- Redact secrets, personal data, tokens, and private payloads before logs, metrics labels, traces, and error reports are emitted.
- Keep diagnostic subscribers and process hooks bounded, non-blocking, and removable. Diagnostics must not change business behavior or create a feedback loop.
- Distinguish an application failure from a runtime warning or diagnostic event. Route actionable alerts to the owning service boundary.

## Measure before optimizing

- Profile representative workloads before changing algorithms, concurrency, caching, worker threads, or buffers.
- Measure latency, throughput, memory, event-loop delay, and error rate under realistic and bounded loads. Record runtime, platform, and workload with results.
- Test backpressure and overload behavior. Queues need capacity limits and a policy for rejection, shedding, or backoff.
- Avoid unbounded promise fan-out, unbounded caches, and work queues that retain request data indefinitely.
- Do not use `process.memoryUsage()` or a single microbenchmark as proof of production capacity. Validate with repeatable workload tests and deployment-like limits.

## Maintain the runtime contract

- Keep source maps, build output, declaration files, exports, scripts, and published files aligned with the package contract.
- Review Node.js release notes and deprecation documentation before a runtime upgrade. Migrate deprecated behavior with tests and a rollback plan where operational risk warrants it.
- Record which runtime, operating systems, and external services were actually tested. Static review does not prove a runtime matrix.

## Review checklist

- Do tests exercise the package through its public contract?
- Are async, failure, cancellation, cleanup, and size limits covered?
- Do logs preserve diagnostic value without retaining sensitive values?
- Is performance work supported by measurements from a representative workload?
- Are tested runtimes and operating systems reported accurately?
