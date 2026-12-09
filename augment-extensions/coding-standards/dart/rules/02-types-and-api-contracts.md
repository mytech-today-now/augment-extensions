# Types and API contracts

## Preserve sound null safety

Dart 3 enforces sound null safety. Keep non-nullable types as the default, add `?` only when absence is part of the contract, and narrow nullable values at the point of use. Prefer a meaningful fallback or explicit failure over repeated `!` assertions. Do not use `late` to conceal an initialization-order or lifetime problem.

Use `Object?` when a boundary can contain any JSON-compatible value. Use `dynamic` only when dynamic dispatch is intentional, such as at a legacy or decoding boundary, and narrow it before ordinary application code uses it. Do not turn a decode result into a domain type with an unchecked cast.

## Make public contracts explicit

Give public parameters, fields, and return values useful static types. Use generics to preserve relationships between input and output types. Avoid exposing implementation collections or mutable state when callers need only a read-only view. Keep constructors and factories responsible for invariants that every instance must satisfy.

Use sealed hierarchies and exhaustive switches when a closed set of states is part of the model. Add a new variant deliberately and let exhaustive checks reveal consumers that need to handle it. Avoid public inheritance solely to reuse an implementation detail.

## Use records for small structural values

Records are immutable, typed, fixed-shape values. They suit short-lived tuples of related results where adding a named class would not improve ownership or documentation. Prefer named record fields when callers benefit from readable access. Use a class when the value needs behavior, identity, invariants, or a durable public contract.

The Dart 3.0 baseline supports records and record patterns. Keep record field names stable when they are part of a public return type because names contribute to the record type's shape.

```dart
final (name: productName, active: isActive) =
    (name: 'Dart Guide', active: true);
```

## Use patterns to clarify shape checks

Use pattern matching to destructure a value and check its type or shape in one place. Prefer an exhaustive `switch` for a closed state model. Keep guards and nested patterns readable; use a helper or explicit validation when a pattern hides important error handling.

## Evolve APIs deliberately

Before changing a public signature, enum, record shape, nullability, or generic bound, check downstream compatibility and the package's versioning policy. Prefer additive named optional parameters when they preserve the existing contract. Do not expose new syntax to consumers whose declared language version cannot parse it.

## Review checklist

- Does nullability describe actual absence rather than implementation uncertainty?
- Are external `dynamic` values narrowed at the boundary?
- Does a record remain small and structural, or is a named type clearer?
- Will an API or type change break callers using the minimum supported language version?
