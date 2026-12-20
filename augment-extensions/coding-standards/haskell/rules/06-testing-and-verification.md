# Testing and Verification

## Test behavior at the right boundary

- Test pure functions with ordinary inputs, edge cases, and expected errors. Prefer assertions against public behavior rather than private helper structure.
- Use property-based tests when an invariant spans a large input space, such as round-trip laws, ordering, or parser consistency. QuickCheck and Hedgehog are options, not required dependencies; select and pin a library through the project.
- Add integration tests for package wiring, command-line behavior, serialization, file access, or interaction with a real dependency boundary. Keep network and external services out of routine deterministic tests unless the test environment explicitly controls them.
- Use golden tests when stable text or serialized output is itself a contract. Review golden updates rather than accepting them blindly.
- Use a small test helper only when it makes the assertion clearer. Avoid building a second testing framework around the chosen one.

## Keep tests deterministic

- Inject clocks, random sources, environment, and IO dependencies where repeatability matters.
- Avoid arbitrary sleeps. Use synchronization, bounded waits, and explicit completion signals for concurrent tests.
- Clean up temporary files, handles, threads, and local servers even when an assertion fails.
- Keep random seeds and generated examples visible when they help reproduce failures.
- Test both success and failure behavior, including resource cleanup and cancellation when applicable.

## Organize component dependencies

- Declare test libraries in test-suite components rather than in the production library when the build system allows it.
- Use the project's test runner and coverage policy. Cabal's `test` command, Stack test commands, or a repository-specific wrapper should be the reproducible entry point.
- Keep quick unit tests separate from slower integration or platform tests so contributors can understand the cost and scope of each command.
- Run tests on every supported compiler version and target. A green test on one GHC version does not establish source or runtime compatibility for a wider matrix.

## Check examples and documentation

- Compile code examples with the exact package constraints and language settings they claim to use. If examples are illustrative fragments, label them as fragments and state what context they omit.
- Build Haddock documentation for public APIs and check that warnings are reviewed rather than hidden.
- Treat compiler, formatter, package check, tests, documentation build, and package archive validation as different checks. Report each result at its actual boundary.

## References

See [sources.md](../sources.md) for Cabal component and test configuration. Consult the selected property-testing or test-runner documentation for APIs and version-specific behavior.
