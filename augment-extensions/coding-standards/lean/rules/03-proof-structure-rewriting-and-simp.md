# Proof structure, rewriting, and simp

## Choose a proof form that exposes the argument

Use a direct term when the proof is a simple application or reflexive equality. Use a `by` block when the argument benefits from explicit steps, cases, or induction. Both forms produce terms checked by Lean; choose the one that makes the reasoning easiest to review.

Use `have` to name a meaningful intermediate result and `calc` for a sequence of equalities or other relations. Keep branches complete and avoid leaving unused hypotheses, unreachable cases, or temporary debugging commands in committed proofs. A short proof is useful when its steps remain understandable; code golf is not a maintainability goal.

## Rewrite with intent

Use `rw` when a specific equality should replace a selected expression. Use `simp` when the goal is meant to be normalized by known simplification rules. State a local rewrite direction where possible and review the final goal rather than assuming a tactic has proved the intended result.

Avoid globally tagging a theorem as a simplification rule unless that rewrite is safe and predictably normalizing across importing files. Prefer a local simplifier call when a proof needs special unfolding or rewrite rules. `simp only` can make dependencies explicit, but it also creates a maintenance list; use it when controlling the rewrite set materially helps.

Do not rely on broad automation to hide an unclear statement or a fragile import. If a tactic is not provided by the selected Lean toolchain or a declared dependency, add and document the dependency only when the project accepts it. Mathlib tactics such as `ring` are not part of a dependency-free core example unless the project's imports provide them.

## Use induction and cases for structural arguments

When the proof follows the structure of a value, name the cases and use the induction hypothesis directly. Keep the recursive definition and the property being proved close enough that readers can compare their base and successor cases. If automation closes a branch, leave enough context for the next maintainer to see why.

The bundled example proves a list-length property by induction and simplifies with the named induction hypothesis:

```lean
theorem length_append {α : Type} (left right : List α) :
    (left ++ right).length = left.length + right.length := by
  induction left with
  | nil => simp
  | cons _ tail ih => simp [ih]
```

## Diagnose proof failures in context

Use `#check` to inspect a declaration's type and `#print` to inspect the declaration Lean stored. Use these commands while exploring; remove temporary checks that do not belong in a library interface. When a tactic fails, inspect the local context and goal after each meaningful step rather than adding unrelated imports or stronger automation.

## References

- [Lean proof construction and tactics](https://lean-lang.org/doc/reference/latest/Tactic-Proofs/)
- [Lean simplifier](https://lean-lang.org/doc/reference/latest/The-Simplifier/)
- [Mathlib style guide](https://mathlib.org/contribute/style.html)
