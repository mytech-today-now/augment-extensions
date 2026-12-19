# Scala Standards Sources

Official documentation checked on 2026-12-19. Release names below describe a point-in-time snapshot. The consuming project's pinned compiler, toolchain, platform, and build remain authoritative.

## Scala language and releases

- [Scala releases and installation](https://www.scala-lang.org/download/): Scala 2.13.18, Scala 3.10.1 Next, Scala 3.9.0 LTS, and Scala 3.3.9 LTS release labels at the check date. Use this page to refresh current release facts.
- [Scala Style Guide](https://docs.scala-lang.org/style/): source formatting, naming, and general Scala style guidance. Apply the consuming project's formatter and team conventions first.
- [Scala 3 Reference](https://docs.scala-lang.org/scala3/reference/): Scala 3 syntax and language behavior, including changed and new constructs.
- [Scala 3 Algebraic Data Types](https://docs.scala-lang.org/scala3/book/types-adts-gadts.html): enums, sum types, product types, and pattern matching in Scala 3.
- [Scala 3 Given Instances](https://docs.scala-lang.org/scala3/reference/contextual/givens.html): Scala 3 `given` instances and contextual parameter syntax. The page notes syntax changes introduced in Scala 3.6.
- [Scala 3 Opaque Types](https://docs.scala-lang.org/scala3/book/types-opaque-types.html): opaque type aliases and their abstraction boundary.
- [Scala 3 Migration Guide: Planning](https://docs.scala-lang.org/scala3/guides/migration/planning.html): version selection, migration paths, dependency constraints, and cross-building between Scala 2.13 and Scala 3.
- [Scala 3 Migration Guide: Interoperability](https://docs.scala-lang.org/scala3/guides/migration/interoperability.html): Scala 2.13 and Scala 3 artifact and library interoperability limits.
- [Binary Compatibility of Scala Releases](https://docs.scala-lang.org/overviews/core/binary-compatibility-of-scala-releases.html): source and binary compatibility policies across Scala release lines.
- [JDK Compatibility](https://docs.scala-lang.org/overviews/jdk-compatibility/overview.html): compiler and JDK compatibility tables for supported Scala lines.

## Standard library and asynchronous work

- [Scala 2.13 Mutable and Immutable Collections](https://docs.scala-lang.org/overviews/collections-2.13/overview.html): distinctions among immutable, mutable, and root collection interfaces.
- [Scala 2.13 Collection Migration](https://docs.scala-lang.org/overviews/core/collections-migration-213.html): collection API changes in Scala 2.13, including the `Seq` aliases and `LazyList`.
- [Scala 2.13 `Option` API](https://www.scala-lang.org/api/2.13.18/scala/Option.html) and [Scala 3.9 `Option` API](https://scala-lang.org/api/3.9.0/scala/Option.html): optional-value standard-library contract.
- [Scala 2.13 `Either` API](https://www.scala-lang.org/api/2.13.18/scala/util/Either.html) and [Scala 3.9 `Either` API](https://scala-lang.org/api/3.9.0/scala/util/Either.html): typed result and transformation operations.
- [Futures and Promises](https://docs.scala-lang.org/overviews/core/futures.html): Future composition, execution contexts, blocking, and callback behavior for Scala 2 and Scala 3.

## Build and test references

- [Scala CLI getting started](https://docs.scala-lang.org/scala3/getting-started.html): current Scala CLI `run` and tool setup guidance, with examples for Scala 2 and Scala 3.
- [sbt source layout](https://www.scala-sbt.org/1.x/docs/Organizing-Build.html): conventional sbt project organization and source directories.
- [sbt testing](https://www.scala-sbt.org/1.x/docs/Testing.html): standard test source locations, test-scoped dependencies, and test execution.
