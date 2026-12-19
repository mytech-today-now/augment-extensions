# Establish the project baseline and style

Inspect the consuming project before selecting syntax, APIs, tools, or compiler settings. Scala projects can target different compiler lines, platforms, JDKs, build systems, and dependency graphs. A rule that is valid for one setup may not compile or ship in another.

## Read the active build before changing code

Before editing, inspect the build definition and wrapper, compiler version or version matrix, compiler options, source roots, JDK or platform target, dependency declarations, formatter configuration, CI, and test commands. For sbt, check the root and `project/` build files; other build tools define their own configuration. Use the checked-in wrapper when provided. Do not infer the supported compiler from an installed global `scala` command.

Keep compiler options scoped to the versions and source sets that support them. Scala 2 and Scala 3 have different warning and migration flags. Do not copy flags from a different compiler line, enable preview or migration modes in production by default, or make warnings fatal without checking the existing CI policy and supported dependencies.

## Follow project layout and naming

Use the established source layout. A conventional sbt layout places production sources under `src/main/scala/`, tests under `src/test/scala/`, resources under their matching `resources/` directories, and build helper sources under `project/`. A custom build can override those locations, so follow its actual configuration.

Keep packages small and cohesive. Prefer one public top-level concept per source file, with an idiomatic name that matches the type or primary definition. Scala types, traits, and objects use `UpperCamelCase`; methods, values, and variables use `lowerCamelCase`. Treat acronyms as normal words, such as `HttpClient` and `requestId`. Avoid underscores in identifiers because they have syntactic meaning in Scala. Keep symbolic operator methods for APIs where their meaning is familiar and locally clear.

## Format consistently

Use the project's checked-in formatter and formatting command. Review changes after formatting to catch broad churn. Keep braces or Scala 3 indentation syntax consistent with the surrounding code and the compiler baseline. Do not introduce a second style system or alter formatter versions as part of an unrelated feature.

## Example

```scala
final case class RetryPolicy(maxAttempts: Int, initialDelayMillis: Long)

object RetryPolicy {
  def from(maxAttempts: Int, initialDelayMillis: Long): Either[String, RetryPolicy] =
    if (maxAttempts <= 0) Left("maxAttempts must be positive")
    else if (initialDelayMillis < 0) Left("initial delay must not be negative")
    else Right(RetryPolicy(maxAttempts, initialDelayMillis))
}
```

This example uses syntax shared by Scala 2.13 and Scala 3. A consuming project may apply a different formatter, package structure, or error type; keep its local conventions authoritative.

## Review checklist

- Confirm compiler, target, JDK, build, format, and test baselines from repository files.
- Keep compiler flags and syntax valid for every version in the supported matrix.
- Run the project's own formatting and compilation tasks rather than assuming default tool behavior.
- Document newly introduced build options and verify them in the same CI environments that consume them.

## References

See [Scala Style Guide](../sources.md#scala-language-and-releases), [sbt source layout](../sources.md#build-and-test-references), and [JDK Compatibility](../sources.md#scala-language-and-releases).
