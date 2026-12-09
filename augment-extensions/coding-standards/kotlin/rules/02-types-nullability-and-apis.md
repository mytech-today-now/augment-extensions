# 02 Types, Nullability, and APIs

Kotlin's type system distinguishes nullable and non-nullable references, but it does not validate arbitrary runtime input or eliminate uncertainty at every interoperability boundary.

## Make nullable states visible

Use `T?` when absence is a real state and handle it with a safe call, an explicit branch, or a deliberate default. Avoid `!!` in application and library code. If null is invalid at an API boundary, validate once and return a useful error or throw the documented precondition exception rather than asserting repeatedly downstream.

Choose nullability to match the contract, not to avoid a validation decision. Do not turn malformed external data into a successful default value unless the product contract defines that fallback. Keep an absent value distinct from an empty string, empty collection, or zero when those states have different meanings.

## Validate untrusted values

Treat decoded JSON, database rows, command-line arguments, network responses, reflection results, and values from Java as runtime data. Parse and validate them at the boundary before constructing trusted domain values. Kotlin's declared type does not prove that a deserializer or an unchecked cast produced valid data.

Use private construction with a validating factory when a type must preserve an invariant. Choose a result type or documented exception that fits the API. Validate lengths, ranges, formats, and cross-field relationships before the value reaches business logic.

## Design stable APIs

Keep visibility as narrow as the project permits. State public parameter and return contracts clearly, especially where inference, platform types, generic types, or overloads would hide important behavior. Document side effects, blocking behavior, ownership, and failure conditions when they are part of the contract.

Prefer small interfaces and cohesive functions over exposing implementation collections or mutable state. Use extension functions when their receiver is the primary concept and their visibility is limited to the callers that need them. Avoid adding overloads or default parameters without checking source and binary compatibility requirements.

## Handle Java platform types at the boundary

On Kotlin/JVM, Java references without usable nullability annotations arrive as platform types whose nullability is not fully known to Kotlin. Add an explicit nullable or non-null Kotlin type at the boundary, check values where necessary, and prefer well-maintained nullability annotations in Java APIs you own. Do not rely on a platform type's inferred non-null view to establish a runtime guarantee.

Java collection interoperation also carries mutability ambiguity. Do not expose a mutable Java collection as though it were a stable read-only contract without controlling the underlying reference. See the platform-specific guidance in [rule 07](07-platform-boundaries-and-interop.md).

## Review checklist

- Make absence visible in the type when it is a supported state.
- Validate external data once before constructing a trusted value.
- Review Java platform types at the boundary that receives them.

```kotlin
fun normalizedName(raw: String?): String? {
    val candidate = raw?.trim()
    return candidate?.takeIf { it.isNotEmpty() }
}
```

This returns `null` for absent or blank input. If the API must reject those states, express that failure in its documented contract instead of silently inventing a fallback.
