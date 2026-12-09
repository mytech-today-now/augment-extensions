# Kotlin Module Sources

Official documentation was checked on 2026-12-09. The module avoids a fixed compiler baseline because each consuming project's compiler, language and API versions, plugins, and targets determine compatibility.

## Kotlin language and tooling

- [Kotlin coding conventions](https://kotlinlang.org/docs/coding-conventions.html): official naming, organization, formatting, and idiomatic language guidance.
- [Kotlin compiler options](https://kotlinlang.org/docs/compiler-reference.html): language and API version settings and their role in selecting language and library features.
- [Null safety](https://kotlinlang.org/docs/null-safety.html): nullable and non-nullable Kotlin types and safe handling operations.
- [Collections overview](https://kotlinlang.org/docs/collections-overview.html): standard collection interfaces and mutable collection types.
- [Sealed classes and interfaces](https://kotlinlang.org/docs/sealed-classes.html): controlled hierarchies and exhaustive `when` handling.
- [Exception and error handling](https://kotlinlang.org/docs/exceptions.html): unchecked exceptions, precondition functions, and exception handling.
- [Calling Java from Kotlin](https://kotlinlang.org/docs/java-interop.html): platform types, nullability annotations, mapped types, and interoperation boundaries.
- [kotlin.test API](https://kotlinlang.org/api/core/kotlin-test/): Kotlin test assertions and framework abstraction across supported platforms.

## Coroutines and Flow

- [Coroutines guide](https://kotlinlang.org/docs/coroutines-guide.html): coroutine library setup and topics provided by `kotlinx.coroutines`.
- [Coroutines basics](https://kotlinlang.org/docs/coroutines-basics.html): coroutine scopes, parent-child lifetimes, structured concurrency, and cancellation propagation.
- [Cancellation and timeouts](https://kotlinlang.org/docs/cancellation-and-timeouts.html): cancellation behavior and timeout APIs.
- [Coroutine exception handling](https://kotlinlang.org/docs/exception-handling.html): coroutine failure propagation, cancellation exceptions, and exception handlers.
- [Flow API](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines.flow/flow.html): cold flow behavior, cancellation, and context preservation.

## Platform and security references

- [Kotlin Multiplatform overview](https://kotlinlang.org/docs/multiplatform/kmp-overview.html): the scope of shared code and platform-specific implementations.
- [Kotlin Multiplatform project structure](https://kotlinlang.org/docs/multiplatform/multiplatform-discover-project.html): common, intermediate, and platform-specific source sets, targets, and dependencies.
- [Android lifecycle-aware coroutines](https://developer.android.com/topic/libraries/architecture/coroutines): AndroidX lifecycle coroutine scopes and their ownership.
- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html): validation at trust boundaries and safe parsing practices.
- [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html): secret lifecycle, access, and handling considerations.
