# Values, Collections, and Errors

Use these rules for domain models, parsing, collection transforms, and recoverable failures.

## Encode valid states

- Prefer structs for independent values, enums for finite alternatives and associated payloads, and classes when shared identity or lifetime is necessary. A struct containing a class reference still shares that referenced object; value semantics are a design property, not a keyword guarantee.
- Default to `let`; add mutation where the operation needs it. Preserve invariants in initializers and mutating methods. Use `private(set)` only if externally readable state and internally validated mutation are intended.
- Give units and identifiers distinct types where accidental interchange is a credible risk. Validate all construction paths, including decoding, persistence, and foreign interfaces. Synthesized decoding can bypass a validating initializer.
- Use exhaustive switches for closed domain alternatives. For nonfrozen enums from another module, handle unknown cases according to the compiler's requirements and a deliberate fallback policy.

```swift
enum QuantityError: Error {
    case outsideRange
}

struct Quantity {
    let units: Int

    init(units: Int) throws {
        guard (1...100).contains(units) else {
            throw QuantityError.outsideRange
        }
        self.units = units
    }
}
```

## Use collection and numeric contracts

- Treat `Array`, `Dictionary`, and `Set` as value types. Their copy-on-write implementation does not make concurrently shared mutable variables safe or deep-copy reference elements.
- Use a collection's own indices and methods. Do not treat `String.Index` as an integer offset, reuse invalidated indices after mutation, or assume dictionary iteration provides business ordering.
- Validate externally supplied indices before subscripting. Use `first`, optional dictionary lookup, and iteration when absence is expected. Do not mask an out-of-range index with a force unwrap.
- Choose `map`, `compactMap`, `filter`, or a loop according to semantics. `compactMap` intentionally drops nil results; do not use it to silently discard invalid records when all input must be accepted or diagnosed.
- Define overflow, precision, rounding, and unit policies. Ordinary checked integer arithmetic can trap on overflow; use reporting-overflow operations for recoverable input errors. Wrapping operators require an algorithm that intentionally wraps. Reject nonfinite floating-point inputs when they violate the domain.

## Make absence and failures explicit

- Model expected absence with an optional. Unwrap with `if let`, `guard let`, or pattern matching. Use `??` only when the default has correct domain meaning.
- Use `throws` and meaningful `Error` cases for recoverable failures. Catch at a layer that can recover, translate, or report context; preserve cancellation and underlying causes rather than swallowing them.
- Use a failable initializer when invalidity alone is sufficient. Use `Result` when a value must carry a success/failure outcome across a boundary; do not wrap every throwing function mechanically.
- Avoid `try!`, forced casts, and forced unwraps. If an internal invariant justifies a trap, document its proof and test it. `assert` may be disabled in optimized builds, so it must not validate untrusted input or provide required side effects.
- Do not turn recoverable user or network failures into `fatalError`/`preconditionFailure`. Reserve traps for violated programmer contracts that cannot be handled within the API.
- `try?` intentionally loses error information. Use it only when every failure really maps to absence. Typed throws syntax is a newer language feature; retain ordinary `throws` unless the project's baseline and API benefit justify a change.

Review [ValidatedQuantity.swift](../examples/ValidatedQuantity.swift) for checked construction, overflow reporting, rejected values, and independent value copies. Language facts: [Swift collections, optionals, and error handling](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/).
