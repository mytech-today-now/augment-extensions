# Testing, Security, and Performance

Apply this guidance when validating behavior, changing tooling, handling external data, or optimizing Swift code.

## Test observable contracts

- Use the project's supported test framework and runner. Swift Testing and XCTest are first-party options with different toolchain/platform constraints; do not rewrite a working suite or add a third-party framework by default.
- Test valid inputs, boundaries, malformed inputs, overflow, expected absence, meaningful errors, and invariants after failure. Cover decoding separately when it can bypass validated construction.
- Test async code with awaited completion, bounded timeouts, controlled dependencies, and explicit ordering signals. Avoid tests that depend on task scheduling order or arbitrary sleeps. Verify cancellation both before work and during a controlled suspension, including producer/resource cleanup where applicable.
- Test actor reentrancy and business invariants, not only the absence of compiler diagnostics. Sendability checking cannot prove an operation makes the right business decision.
- Keep unit, integration, platform, performance, and manual UI evidence distinct. Record exact toolchain, language mode, target, and configuration for a reproduced failure.

```bash
# In an existing SwiftPM package with its dependencies already available:
swift --version
swift build
swift test
```

These commands can resolve dependencies and run project build plugins. Review package sources and existing trust/lockfile policy before running them. They are not commands for this module's standalone example directory. In an Xcode-only project use its configured scheme, destinations, and test plan; `swift test` is not a substitute for application/UI tests or platform SDK validation.

## Keep builds and documentation reproducible

- Preserve `Package.swift`, resolution policy, and supported CI matrix. Libraries and applications may use different `Package.resolved` policies; follow the repository rather than asserting one universal rule.
- Run appropriate warnings, static analysis, sanitizers, and strict-concurrency checks when supported by the actual compiler/platform. Treat warnings intentionally; do not silently disable checks to make an upgrade pass.
- Apple-specific: choose `xcodebuild` schemes and destinations from the project, including signing/test-host constraints. Do not invent an Xcode installation, simulator, or deployment target.
- Document public APIs with `///` summaries and useful parameters, errors, return values, isolation, and availability. Keep code samples and migration notes aligned with the oldest supported baseline. Use the existing documentation generator and formatter; external linters are optional project choices.

## Validate and protect external data

- Treat decoded JSON, command arguments, URLs, file paths, environment variables, and database records as untrusted at their boundary. Validate length, ranges, shape, and allowed destinations before expensive work or effects.
- Enforce size and recursion limits where input can exhaust memory or CPU. Resolve file paths within the intended root using platform-appropriate APIs and test traversal/symlink behavior. Do not concatenate untrusted input into a shell command or database query.
- Never commit credentials, embed production secrets in examples, or log tokens/personal data. Use the deployment platform's supported secret store. Apple-specific: use [Keychain Services](https://developer.apple.com/documentation/security/keychain-services) where appropriate; Keychain is not a cross-platform standard-library facility.
- Use platform-maintained cryptography and secure transport interfaces rather than custom encryption, disabled certificate checks, or predictable security tokens. Review dependency provenance and capabilities before adding a package, macro, or plugin.
- Do not confuse `hashValue` with a stable serialized identifier or cryptographic digest. Do not persist process-dependent hashes as external contracts.

## Measure before optimizing

- Establish a representative workload and correctness check, then measure with the release configuration and supported hardware/runtime. Record baseline and changed results, allocations, and latency distribution where relevant.
- Consider algorithmic complexity, repeated collection copies, reference retention, string work, and unbounded task creation before unsafe micro-optimizations. Reserve capacity only when a realistic estimate helps.
- Avoid promising zero copies or constant-time behavior based solely on value-type syntax, generics, or copy-on-write. Observe the actual workload. Keep optimized and boundary cases in the same behavior tests.
- Use Apple Instruments only for Apple environments; use the consuming platform's available profiler elsewhere. A passing local example does not prove production performance, platform compatibility, or absence of races in a consuming application.

Primary references: [Swift Testing](https://github.com/swiftlang/swift-testing), [SwiftPM](https://docs.swift.org/main/documentation/packagemanagerdocs/), and [API Design Guidelines](https://www.swift.org/documentation/api-design-guidelines/). The testing and security practices above are recommendations applied to the project's threat model and contracts.
