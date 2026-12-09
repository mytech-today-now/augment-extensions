# Testing and maintenance

## Test behavior and boundaries

Test public behavior, invariants, error paths, and serialization boundaries. Prefer deterministic unit tests for domain rules and add integration tests where file, network, process, platform, or isolate behavior is part of the contract. Avoid relying on wall-clock timing or external services in ordinary unit tests.

Test asynchronous error and cleanup paths, not only successful completion. For streams and cancellation, verify subscriptions and controllers stop when their owner exits. Use fakes at network and process boundaries when a live service is not required to prove the behavior.

## Run the repository's selected tools

Use `dart format` for formatting and `dart analyze` for static analysis. Run `dart test` when the package declares `package:test`; it is not bundled with the Dart SDK. Use the project's configured lints and CI rather than adding overlapping formatters or analyzers without a clear need.

Run checks against the oldest supported SDK and a current stable SDK when the support policy requires both. Test the supported target platforms separately when APIs differ. Keep an application lockfile in sync with intentional dependency updates.

```sh
dart format --output=none --set-exit-if-changed .
dart analyze
dart test
```

## Document public behavior

Use Dart doc comments for public APIs. Explain what a method does, what it returns, when it can fail, and who owns a resource. Put longer examples in package documentation or example directories and keep them executable against the declared SDK baseline.

## Upgrade deliberately

Review SDK changelogs, package advisories, and dependency changes during maintenance. Separate source edits from SDK migrations so failures have a clear cause. Update constraints, CI, migration notes, and release versions together when support changes.

Do not claim an example, platform, or toolchain was verified unless the documented command ran on that supported environment. Keep manual device, browser, provider, and deployment checks separate from local tests.

## Review checklist

- Do tests cover both success and expected failures at public boundaries?
- Are async cleanup and error propagation observable in tests?
- Do documented commands match the package's actual SDK and dev dependencies?
- Is compatibility evidence tied to the oldest supported SDK and target matrix?
