# Keep Scala 2.13 and Scala 3 differences explicit

Scala 2.13 and Scala 3 share much syntax and can interoperate in documented cases, but they are separate compiler lines with language, library, macro, plugin, binary-compatibility, and platform constraints. Read the project's build matrix before assuming shared source or dependency compatibility.

## Syntax and type-system differences

| Concern | Scala 2.13 | Scala 3 |
|---|---|---|
| Sum types | `sealed` traits with case classes and case objects are a common encoding. | `enum` supports finite alternatives and algebraic data types. Sealed hierarchies also remain available. |
| Context parameters | `implicit` parameters, values, and methods are common. | `using` clauses and `given` instances express contextual parameters and instances. Scala 3.6 changed some `given` syntax, so check the selected compiler reference. |
| Extension methods | An implicit class or another established project pattern is common. | The `extension` syntax is available. |
| Indentation | Braces and semicolons define blocks. | Braces remain supported; significant indentation is also available. Match the project style and formatter. |
| Opaque representation | A private wrapper or a constrained value class may express a domain type. | `opaque type` can hide an alias within its defining scope. Its availability and rules are Scala 3-specific. |

Do not use Scala 3-only constructs in a source set compiled with Scala 2.13. If code must compile on both, keep it in syntax and library APIs shared by the actual versions or split sources using the project's configured cross-build layout. Do not assume a migration flag makes all source and dependencies compatible.

## Collections and standard library

For Scala 2.13, `scala.Seq` denotes immutable `Seq`; `scala.collection.Seq` is the broader root type. The 2.13 collection redesign also replaced `Stream` with `LazyList` and removed or changed older APIs. Check the migration guide before carrying a Scala 2.12-era collection signature forward.

Scala 3's library compatibility with Scala 2.13 has limits and depends on the compiler release. A Scala 3 program can use many Scala 2.13 libraries, but Scala 2 macros cannot be expanded by the Scala 3 compiler. Confirm the exact artifact, plugin, macro, and compiler compatibility rather than relying on source-level similarity.

## Cross-building only when the project requires it

For a project that officially supports both lines, compile and test every shared source set against both compiler versions. Verify dependencies, compiler plugins, JDKs, generated code, and platform targets for every supported combination. Keep version-specific code in the build's supported source layout instead of scattering version checks through normal application logic.

For a project that supports one compiler line, do not add conditional code or cross-build configuration as speculative future-proofing. When a migration is planned, follow the official migration guide and make a staged compatibility plan based on actual dependency and API constraints.

For each supported compiler line, record:

- The compiler, JDK, platform, and build versions used in CI.
- Which source directories are shared and which are version-specific.
- Whether every dependency and compiler plugin publishes a compatible artifact.
- Which source, binary, and serialized compatibility promises apply to releases.

## Scala 2 and Scala 3 contextual examples

Scala 2.13:

```scala
def render[A](value: A)(implicit show: Show[A]): String =
  show.show(value)
```

Scala 3:

```scala
def render[A](value: A)(using show: Show[A]): String =
  show.show(value)
```

These signatures are version-labeled examples, not instructions to migrate a project. Keep contextual instances discoverable and avoid broad imports that make resolution difficult to trace.

## Compatibility policy

Scala 2 and Scala 3 have distinct binary compatibility rules. Scala 3 guarantees differ across minor versions, and experimental APIs may not receive the same guarantees. Library maintainers must check the official policy for each published artifact and release line. Applications must follow their declared runtime and deployment matrix.

## References

See [Scala 3 Reference](../sources.md#scala-language-and-releases), [Scala 3 migration planning](../sources.md#scala-language-and-releases), [Scala 3 interoperability](../sources.md#scala-language-and-releases), [Scala binary compatibility](../sources.md#scala-language-and-releases), and [Scala 2.13 collection migration](../sources.md#standard-library-and-asynchronous-work).
