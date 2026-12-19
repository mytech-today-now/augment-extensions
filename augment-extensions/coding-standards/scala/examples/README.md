# Scala Examples

These files are static source for inspection. `augx gui` and `augx show` display them without compiling or executing Scala.

## Contents and version boundaries

- `shared/ValidatedQuantity.scala` uses syntax supported by both Scala 2.13 and Scala 3. It validates a positive domain value with a typed error and uses immutable collections.
- `scala-3/AccountAndDelivery.scala` uses Scala 3 opaque types, an enum, and indentation syntax. It does not compile with Scala 2.13.

The examples have no third-party dependencies. Their checked compiler baselines are Scala 2.13.18 and Scala 3.9.0 LTS. Scala 3.9.0 requires JDK 17 or newer. A consuming project must use its own pinned compiler, JDK, target, dependencies, formatter, and test tasks.

## Compile the examples

Scala CLI can compile each source file with an explicit compiler line. From the repository root, copy the examples to a temporary directory before compiling so generated compiler output stays outside the module:

PowerShell:

```powershell
$SCALA_STANDARDS_OUT = Join-Path $env:TEMP 'augx-scala-standards-examples'
New-Item -ItemType Directory -Force -Path $SCALA_STANDARDS_OUT | Out-Null
Copy-Item 'augment-extensions/coding-standards/scala/examples/shared/ValidatedQuantity.scala' $SCALA_STANDARDS_OUT
Copy-Item 'augment-extensions/coding-standards/scala/examples/scala-3/AccountAndDelivery.scala' $SCALA_STANDARDS_OUT
Push-Location $SCALA_STANDARDS_OUT
scala compile ValidatedQuantity.scala --scala 2.13.18
scala compile ValidatedQuantity.scala --scala 3.9.0
scala compile AccountAndDelivery.scala --scala 3.9.0
Pop-Location
```

POSIX shell:

```bash
out="${TMPDIR:-/tmp}/augx-scala-standards-examples"
mkdir -p "$out"
cp augment-extensions/coding-standards/scala/examples/shared/ValidatedQuantity.scala "$out/"
cp augment-extensions/coding-standards/scala/examples/scala-3/AccountAndDelivery.scala "$out/"
cd "$out"
scala compile ValidatedQuantity.scala --scala 2.13.18
scala compile ValidatedQuantity.scala --scala 3.9.0
scala compile AccountAndDelivery.scala --scala 3.9.0
```

These commands require Scala CLI and a compatible JDK already available in the environment. They may contact the configured compiler artifact repository the first time a version is used. Follow local dependency and network policies. Do not install tools or add build files just to browse or link this module.
