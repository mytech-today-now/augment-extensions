# Design types and APIs around domain contracts

Use Scala's type system to make invalid states difficult to represent and to keep public APIs narrow. Apply these practices when adding domain types, library methods, service boundaries, or generic abstractions. A strong type contract improves call-site clarity and allows the compiler to check changes across a codebase.

## Model finite alternatives explicitly

Use a product type when a value has a fixed set of named fields. Use a sealed hierarchy or enum when a value has a finite set of alternatives. Make matches exhaustive and decide how unknown data from external systems is handled at the parsing boundary.

Scala 2.13 can express a sum type with a sealed parent and case classes or objects:

```scala
sealed trait PaymentState
object PaymentState {
  case object Pending extends PaymentState
  final case class Authorized(reference: String) extends PaymentState
  case object Declined extends PaymentState
}
```

Scala 3 can use `enum` when it suits the model:

```scala
enum PaymentState:
  case Pending
  case Authorized(reference: String)
  case Declined
```

Do not replace a useful domain model with integer codes, string tags, `Any`, or an unchecked cast. For data from JSON, a database, or a network protocol, parse and validate the external representation before constructing trusted internal values.

## Make public contracts precise

Return the narrowest useful type. Use `Option[A]` for a value that may be absent; use `Either[E, A]` when the caller needs a reason for failure; use a validated domain type when an invariant must hold after construction. Keep constructors or factories aligned with that invariant. Avoid exposing mutable implementation details through a public API.

Use type parameters to express relationships among inputs and outputs, not to make simple signatures harder to understand. Add variance only when the type uses its parameter safely in the corresponding positions and the resulting subtype behavior is part of the intended API. Keep type parameter names descriptive when a single-letter name obscures the role.

Prefer explicit types at public and complex boundaries. Local inference is useful when the expression makes the type clear; it is less helpful when the inferred type leaks an implementation detail or hides an important effect, error, or collection contract.

## Keep abstraction proportional

Use traits and interfaces where callers need a stable abstraction or independent implementations. Avoid speculative generic frameworks, implicit conversions, reflection, macros, and deeply nested type-level encodings for a single call site. Advanced features increase compile-time and maintenance cost; use them when the domain or API needs them and document the invariant they enforce.

In Scala 3, an opaque type can hide a representation inside a defining scope. It is Scala 3-specific. In Scala 2.13, a private-constructor wrapper or a carefully designed value class may serve a similar API goal, with different representation and restriction trade-offs. Do not claim either design has a runtime cost or guarantee without measuring the actual compiler output and workload.

## Preserve source and binary compatibility

Before changing a public library signature, inspect the project's compatibility policy, published targets, versioning rules, and downstream usage. Adding a default argument, changing a type alias, altering variance, or changing a case class can affect source or binary compatibility. Separate internal refactors from deliberate public API changes and test the compatibility matrix the project supports.

## Avoid hidden API traps

- Do not use `null` as the normal absence signal in Scala-facing APIs. Convert nullable Java values at the interop boundary.
- Do not expose a case class with a public `copy` path when doing so can bypass a required invariant. Use a controlled factory or a non-case wrapper where needed.
- Do not use a broad `Throwable`, `Any`, or stringly typed error as a substitute for an error contract.
- Do not add extension methods or implicit conversions that make resolution surprising at unrelated call sites.

## References

See [Scala 3 Algebraic Data Types](../sources.md#scala-language-and-releases), [Scala 3 Opaque Types](../sources.md#scala-language-and-releases), and [Scala binary compatibility](../sources.md#scala-language-and-releases).
