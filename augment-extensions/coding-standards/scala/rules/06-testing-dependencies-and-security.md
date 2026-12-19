# Keep tests, dependencies, and security maintainable

Use the project's existing build and test tools. Scala has a broad ecosystem, but no single testing library, formatter, build system, or effect library is required for every project. Add an optional tool only when the repository's needs justify it and its supported versions are known.

## Test behavior at useful boundaries

Keep unit tests focused on public behavior and domain boundaries. Test successful values, invalid inputs, empty and large collections, error translation, resource cleanup, and compatibility behavior that callers rely on. Use integration tests for behavior that crosses persistence, networking, platform, or framework boundaries.

Property-based tests can help when a useful invariant or law spans many values, such as round trips, normalization idempotence, or collection ordering. Use the project's selected property-testing dependency and keep generators bounded and reproducible. Do not replace clear example-based tests with random cases that are difficult to replay.

Prefer deterministic tests. Control clocks, randomness, thread scheduling, and external services at seams. Do not add sleeps to guess when asynchronous work has finished. Keep test dependencies in the test configuration and use the checked-in wrapper and lock or version policy for builds.

## Manage dependencies and compiler plugins

Check that a library is published for the project's Scala version, platform, and compiler plugin before adding it. Scala artifacts are commonly published with compiler-version-specific coordinates; cross-version syntax such as sbt's `%%` handles part of this selection, but does not guarantee that a library is available for every compiler line.

Avoid adding a dependency for a small helper that the standard library or existing project code already provides. Pin or constrain versions as the project does, review transitive changes, and keep compiler plugins aligned with the compiler versions they support. Scala 2 compiler macros and plugins may have no direct Scala 3 equivalent.

## Document and secure the boundary

Write Scaladoc for public APIs, important invariants, and behavior that cannot be inferred from the signature. Explain concurrency ownership and failure semantics. Keep examples consistent with the project's compiler and build.

Validate untrusted data before use. Keep secrets out of source, command lines, test fixtures, exception messages, and logs. Review serialization, reflection, macros, file paths, SQL, process invocation, and Java interop according to the actual boundary they expose. Keep dependencies current within the project's compatibility policy and review security advisories through its established process.

## Review checklist

- Tests cover normal outcomes and meaningful boundary failures.
- Test tasks run for all compiler versions, platforms, and JDKs the project claims to support.
- Test-only dependencies remain scoped to tests.
- New dependencies and compiler plugins support the selected compiler and target.
- Public API documentation explains constraints, errors, resource ownership, and concurrency where applicable.

For example, a normalization invariant can be checked without a new test dependency:

```scala
val once = normalize(input)
assert(normalize(once) == once)
```

Place this assertion in the project's existing test framework and select representative empty, valid, and invalid inputs. Add a property-testing library only when the broader generated-input coverage justifies the dependency.

## References

See [sbt testing](../sources.md#build-and-test-references), [Scala 3 migration and interoperability](../sources.md#scala-language-and-releases), and the consuming project's test and dependency documentation.
