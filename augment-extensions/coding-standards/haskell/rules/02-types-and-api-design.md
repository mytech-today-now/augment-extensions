# Types and API Design

## Make invalid states difficult to represent

- Model domain alternatives with algebraic data types instead of string flags or unrelated booleans. A sum type makes the allowed cases explicit and forces callers to consider them.
- Use `newtype` for a distinct domain meaning when it should share the representation of an existing type. Hide the constructor when callers must preserve an invariant, and provide smart constructors with a result type that communicates validation failure.
- Use a type synonym only when it is a clear readability alias. A synonym does not create a distinct type and cannot protect an invariant.
- Keep values immutable by default. Introduce mutable state in `IO`, `ST`, or another explicit boundary only when an algorithm or measured workload benefits from it.
- Use `Maybe a` when absence is the only failure information needed. Use `Either e a` when a caller needs to know why a computation failed. Choose error types that preserve actionable context without exposing private internals.

## Use type classes for stable shared behavior

- Define or add a type class when multiple meaningful types need the same operation and there is a coherent law or contract for that operation.
- Prefer ordinary functions and concrete types when there is one implementation or one domain. Do not add a class just to make a function look generic.
- Keep instances lawful and predictable. Avoid orphan instances where possible because they can create import-order and package-composition surprises. If an orphan is unavoidable, isolate it and document why.
- Treat GHC extensions such as `FlexibleInstances`, `TypeFamilies`, or `DerivingVia` as explicit compatibility choices. Check extension availability and semantics against each supported compiler.
- Add signatures to top-level functions and public values. Signatures document intent, expose abstraction boundaries, and make compiler errors easier to locate.

## Keep module APIs deliberate

- Export the smallest useful API. Export an abstract type and its operations when callers should use it without constructing arbitrary values.
- Use qualified imports or explicit import lists when names are ambiguous or public boundaries benefit from showing dependencies. Avoid overly broad re-exports that make package upgrades unpredictable.
- Document public modules and non-obvious contracts with Haddock comments. State units, ordering, partial preconditions, ownership, and failure behavior that types alone do not express.
- Avoid making internal constructors, fields, or helper modules public without a supported use case. Removing public names is a compatibility change for downstream users.
- Consider the downstream source and package compatibility policy before changing exported types, constraints, or instances.

## Make pattern matching exhaustive

- Handle every constructor of a closed sum type. Treat incomplete-pattern warnings as design feedback, not cosmetic noise.
- When an API must tolerate future constructors, choose an explicit fallback that produces a useful error or preserves the input. Do not silently discard an unrecognized case.
- Avoid partial functions such as `head`, `tail`, `fromJust`, unchecked `read`, and `error` in reusable code. Replace them with total operations, smart constructors, or a clearly documented precondition at a narrow trusted boundary.

## Example

```haskell
newtype Port = Port Int deriving (Eq, Show)

data PortError = PortOutOfRange Int deriving (Eq, Show)

mkPort :: Int -> Either PortError Port
mkPort value
  | value >= 1 && value <= 65535 = Right (Port value)
  | otherwise = Left (PortOutOfRange value)
```

Keep the `Port` constructor private in the module export list if every public value must satisfy the range check.

## References

See [sources.md](../sources.md) for the language report's data, newtype, module, and type-class definitions, plus the GHC extension reference.
