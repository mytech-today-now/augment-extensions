# 07 Platform Boundaries and Interoperability

Kotlin syntax can be shared across targets, but available APIs, runtime behavior, lifecycle ownership, and interoperability constraints are platform-specific.

## Common Kotlin

Keep common source sets within the APIs available to every target that compiles them. Do not import `java.*`, Android classes, or target-specific filesystem, threading, or UI APIs into common code. Put platform-dependent behavior behind the project's selected abstraction or source-set boundary, and test each target that implements it.

## Kotlin/JVM

Kotlin/JVM can interoperate with Java, but Java nullability, collection mutability, overload resolution, and generated JVM signatures require explicit review. Add null checks or annotations at Java boundaries you own. Check Java callers and binary compatibility before changing public Kotlin signatures, default arguments, or overloads.

Use JVM-specific APIs only in JVM source sets. Resource helpers such as `use`, file operations, Java exceptions, and dispatcher choices must not be presented as common Kotlin features unless the project's declared libraries provide them on every target.

## Android

Android lifecycle scopes, UI dispatchers, ViewModel APIs, Jetpack components, and Compose state are Android-specific. In Android applications, choose a lifecycle-aware scope such as the scope provided by the project's AndroidX lifecycle component when work should stop with that owner. Do not use an Android scope or main dispatcher in general-purpose Kotlin examples without labeling the Android dependency.

Keep UI and lifecycle policy in Android application guidance. This language module does not prescribe an Android architecture, Gradle plugin version, minimum SDK, or UI framework.

## Kotlin Multiplatform

Treat each target and source set as part of the compatibility contract. Keep `commonMain` code within common APIs and put target-specific code in the corresponding platform source set. Use `expect`/`actual` declarations only where the project has a real target-specific contract; do not create them as a default wrapper for ordinary shared logic.

Run tests for the configured source sets and supported targets. A common source test cannot establish that every platform implementation, native interop boundary, runtime behavior, or external toolchain works.

## Keep adjacent guidance in its owning module

Use [Java Coding Standards](../../java/README.md) for Java source conventions and [Spring Framework and Spring Boot Standards](../../spring/README.md) for framework configuration, dependency injection, web, persistence, transactions, and Spring-specific tests. Kotlin syntax does not make those Java or Spring rules universal, and this module does not replace them.

## Review checklist

- Keep common source sets limited to APIs available on every consuming target.
- Isolate Java, Android, and JVM APIs in the source sets that support them.
- Apply Java and Spring standards only to code and contracts within their scope.
- Verify each configured platform instead of inferring support from common compilation.

```kotlin
interface TimeSource {
    fun nowMillis(): Long
}
```

A common interface can define a shared contract. Platform-specific implementations and their source-set placement belong to the project's actual target configuration.
