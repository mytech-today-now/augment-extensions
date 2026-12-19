# Recursion, performance, and library reuse

## Make termination visible

Prefer structural recursion when the recursive call follows a smaller constructor subterm. Lean's termination checker verifies many such definitions directly. For recursion that decreases by a measure or follows a less obvious relation, state the decreasing argument and provide a termination proof where needed. Keep the measure tied to the intended behavior and review the generated equation lemmas used by later proofs.

This structural recursion follows the `Nat` constructor and decreases on `n`:

```lean
def sumTo : Nat → Nat
  | 0 => 0
  | Nat.succ n => sumTo n + Nat.succ n
```

Use `partial` only when a program's operational behavior justifies it and the loss of logical reduction is acceptable. Lean treats partial definitions as opaque constants in the logic; do not assume their implementation can be unfolded to prove properties. Unsafe definitions have fewer guarantees, and Lean disallows theorem declarations that are marked unsafe or depend on unsafe definitions.

Do not hide an unproved termination argument or implementation behind a placeholder. If an algorithm is intentionally nonterminating or partial, state that contract explicitly and choose an API that represents failure or nontermination when the program requires it.

## Reuse established library results

Search the selected Lean core and project libraries before adding a duplicate definition or theorem. Read the declaration's type and source documentation, verify the import path for the pinned revision, and prefer a focused import. In a Mathlib project, use its established abstractions and naming conventions rather than copying a theorem under a new name.

Do not assume tactics or theorem names exist in core Lean because they appear in a Mathlib example. Confirm each dependency in the current package configuration. Keep shared helper results in reusable declarations when they express a stable fact, rather than repeating opaque automation across many proofs.

## Measure costs at the right boundary

Lean proof checking, elaboration, build time, generated code, and runtime performance are different costs. Avoid expensive search or repeated simplification in large developments without measuring the effect. For executable code, benchmark representative compiled workloads and preserve correctness tests. Do not optimize a proof by weakening its statement or bypassing the intended checker.

## References

- [Lean recursive definitions and termination](https://lean-lang.org/doc/reference/latest/Definitions/Recursive-Definitions/)
- [Lean elaboration and compilation](https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/)
- [Lake builds and targets](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)
- [Mathlib style guide](https://mathlib.org/contribute/style.html)
