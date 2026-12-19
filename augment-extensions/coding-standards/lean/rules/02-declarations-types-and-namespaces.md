# Declarations, types, and namespaces

## Make declarations express their role

Use `def` for a computational definition and `theorem` or `lemma` for a declaration whose result is a proposition. A theorem is still a declaration in Lean's environment, and acceptance of its proof depends on its statement, imports, and axioms. Review that the proposition describes the intended mathematical or software property, not only that Lean accepts the term.

Give public declarations a type that communicates their contract. Lean can infer many types, but explicit parameter and result types at API boundaries make elaboration more predictable and documentation easier to read. Keep helper definitions private or inside an appropriate namespace when they are not part of the supported interface.

Use `Prop` for propositions and `Type` for data types. Use implicit parameters when they can be inferred reliably and improve the interface; make parameters explicit when callers need to choose them or inference obscures a proof's dependencies. Do not add typeclass parameters solely to shorten a signature.

## Organize names deliberately

Group related declarations in a descriptive namespace and avoid global names that are likely to collide. Prefer qualified names when they clarify ownership. Keep `open` commands local to the section that needs them, and use scoped notation or scoped instances when a declaration should only affect selected code.

Lean itself does not impose Mathlib's declaration naming conventions on every project. Follow the consuming repository's established casing and naming rules. When contributing to Mathlib, use its naming guide, including its conventions for theorem names, algebraic notation, tactics, and attributes.

Add declaration documentation when a public API needs context beyond its type. Use module documentation comments (`/-! ... -/`) for file-level explanation and declaration doc comments for exported names. Document non-obvious assumptions, intended use, and version-specific behavior rather than restating the code.

## Make notation and coercions reviewable

Prefer standard notation and explicit names when either makes a declaration easier to understand. Before introducing custom notation, check whether it already exists and consider how it will interact with imports and scopes. Keep notation local or scoped where possible and document unusual precedence or meaning.

Use coercions only when the conversion is predictable to readers. Add a type annotation or qualification when elaboration could select an unintended type, instance, or coercion. Avoid broad `open` declarations and chains of implicit conversions that make the elaborated expression hard to inspect.

## Example

The module example keeps declarations in `LeanStandards`, states the input type, and exposes a proposition as a theorem:

```lean
namespace LeanStandards

def sumTo : Nat → Nat
  | 0 => 0
  | Nat.succ n => sumTo n + Nat.succ n

theorem sumTo_zero : sumTo 0 = 0 := rfl

end LeanStandards
```

## References

- [Lean namespaces and sections](https://lean-lang.org/doc/reference/latest/Namespaces-and-Sections/)
- [Lean definitions and theorems](https://lean-lang.org/doc/reference/latest/Definitions/)
- [Lean type system](https://lean-lang.org/doc/reference/latest/The-Type-System/)
- [Mathlib naming conventions](https://mathlib.org/contribute/naming.html)
- [Mathlib style guide](https://mathlib.org/contribute/style.html)
