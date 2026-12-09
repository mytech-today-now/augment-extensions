# 03 Data Modeling, Collections, and Functions

Model the states and ownership rules that callers must understand. Prefer straightforward Kotlin constructs whose meaning remains clear across the project's supported compiler and targets.

## Make invalid states difficult to represent

Use a sealed hierarchy when a state set is intentionally closed within Kotlin's sealed inheritance rules. Handle all known cases in a `when` expression so new variants require an explicit review. Keep `else` only when an open or externally extensible state is part of the design.

Use data classes for value-shaped data whose generated equality, `copy`, destructuring, and component functions match the intended contract. Do not rely on a private constructor alone to protect invariants if generated or public construction paths can bypass validation. For invariant-bearing types, keep construction behind a validating factory and test every exposed creation path.

## Treat read-only collections as an interface contract

Prefer `List`, `Set`, and `Map` when a caller does not need mutation methods. Kotlin read-only collection interfaces do not guarantee a deeply immutable object or prevent another holder from changing the same backing collection. Copy a mutable input at a trust or ownership boundary when later caller mutation must not affect stored state.

Do not expose a mutable collection owned by an object. Return a read-only view or a snapshot that matches the required consistency and cost. Document whether nested values are also copied; a shallow collection copy does not make mutable elements immutable.

## Keep functional code readable and measured

Use `map`, `filter`, `associate`, and related operations when they express a direct transformation. Prefer a loop when it makes early exit, mutation, resource ownership, or performance behavior easier to understand. Chaining collection operations may allocate intermediate collections; measure on the actual target before optimizing or replacing clear code.

Name functions according to whether they mutate, validate, calculate, or return a transformed value. Use named arguments when several parameters have the same primitive type or a Boolean's role is otherwise unclear. Do not use a property for work that is expensive, unstable, or has surprising side effects.

## Keep `when` and scope functions legible

Use a `when` expression for a finite set of meaningful alternatives. Keep branch bodies small or extract cohesive behavior to named functions. Use `let`, `run`, `apply`, `also`, and `with` only when the receiver and result are apparent from the local context. Avoid nested scope functions that obscure which object is being transformed or returned.

## Review checklist

- Use a sealed state model when the alternatives are intentionally closed.
- Return read-only collection interfaces when callers do not own mutation.
- Choose a loop when it communicates early exit or ownership more clearly.

```kotlin
fun normalizedNames(values: List<String>): List<String> =
    values.map { it.trim() }.filter { it.isNotEmpty() }
```

The returned list is a new collection, but this operation does not make mutable values nested inside a collection immutable.
