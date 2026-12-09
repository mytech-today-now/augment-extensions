# Kotlin Examples

These examples are static source files. `augx gui` and `augx show` display their text without compiling or executing them.

## Examples and prerequisites

- `ValidatedQuantity.kt` is common Kotlin and uses only language and standard library features.
- `ExhaustiveState.kt` is common Kotlin and uses a sealed class with an exhaustive `when` expression.
- `JvmResourceHandling.kt` is Kotlin/JVM-specific and uses `java.io` plus the JVM closeable resource helper.
- `ScopedAggregation.kt` requires the consuming project's selected `kotlinx-coroutines-core` dependency. It uses no fixed library version and performs no IO itself.

For the runnable standard-library and JVM examples, use a Kotlin compiler and JVM runtime already available to your project. Check the configured Kotlin compiler and JDK compatibility before using these commands. From the repository root, in PowerShell:

```powershell
$KOTLIN_STANDARDS_OUT = Join-Path $env:TEMP 'kotlin-standards-examples'
New-Item -ItemType Directory -Force -Path $KOTLIN_STANDARDS_OUT | Out-Null
kotlinc augment-extensions/coding-standards/kotlin/examples/ValidatedQuantity.kt -include-runtime -d (Join-Path $KOTLIN_STANDARDS_OUT 'ValidatedQuantity.jar')
java -jar (Join-Path $KOTLIN_STANDARDS_OUT 'ValidatedQuantity.jar')
kotlinc augment-extensions/coding-standards/kotlin/examples/ExhaustiveState.kt -include-runtime -d (Join-Path $KOTLIN_STANDARDS_OUT 'ExhaustiveState.jar')
java -jar (Join-Path $KOTLIN_STANDARDS_OUT 'ExhaustiveState.jar')
kotlinc augment-extensions/coding-standards/kotlin/examples/JvmResourceHandling.kt -include-runtime -d (Join-Path $KOTLIN_STANDARDS_OUT 'JvmResourceHandling.jar')
java -jar (Join-Path $KOTLIN_STANDARDS_OUT 'JvmResourceHandling.jar')
```

From the repository root in a POSIX shell:

```bash
output="${TMPDIR:-/tmp}/kotlin-standards-examples"
mkdir -p "$output"
kotlinc augment-extensions/coding-standards/kotlin/examples/ValidatedQuantity.kt -include-runtime -d "$output/ValidatedQuantity.jar"
java -jar "$output/ValidatedQuantity.jar"
kotlinc augment-extensions/coding-standards/kotlin/examples/ExhaustiveState.kt -include-runtime -d "$output/ExhaustiveState.jar"
java -jar "$output/ExhaustiveState.jar"
kotlinc augment-extensions/coding-standards/kotlin/examples/JvmResourceHandling.kt -include-runtime -d "$output/JvmResourceHandling.jar"
java -jar "$output/JvmResourceHandling.jar"
```

The coroutine file is a reusable function rather than a standalone program. Add it to a source set that supports the dependency selected by the project, then run the project's task that compiles that source set and its test task. For a JVM Gradle project that exposes these task names, the command is `./gradlew compileKotlin test`. Use the task names reported by that project's Gradle wrapper for multiplatform or other targets.

The repository module check is `augx validate coding-standards/kotlin`. No build file, wrapper, compiler, or coroutine dependency is bundled with these examples.
