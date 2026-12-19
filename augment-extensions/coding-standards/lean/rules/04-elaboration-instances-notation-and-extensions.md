# Elaboration, instances, notation, and extensions

## Keep elaboration predictable

Lean elaborates surface syntax into typed expressions using expected types, implicit parameters, coercions, notation, and typeclass search. When the result is surprising, inspect the expected type and selected declarations with `#check` or `#print`, then make a type annotation or qualification explicit at the narrowest useful point.

Use implicit arguments when they follow naturally from the remaining inputs. Avoid hiding an important choice in an implicit parameter that callers cannot infer. The explicit application form `@name` can help diagnose inference, but it should not become a routine substitute for a clear API.

An explicit type annotation can make the intended type parameter clear at an API boundary:

```lean
def identity {α : Type} (value : α) : α := value
```

## Design typeclass instances as shared interfaces

Use a typeclass when code needs a coherent operation or law-bearing interface across types. Prefer ordinary parameters and functions for one-off behavior. Keep instances non-overlapping and predictable; overlapping global instances can make elaboration depend on priority and imports.

Before adding an instance, check whether the project or a dependency already provides one. Avoid orphan instances in a consumer project when the type and class belong to other packages, because another import can introduce a competing instance. Follow the project's existing instance organization and explain unusual priorities.

## Scope notation and syntax changes

Prefer existing notation where it has the intended meaning. Keep custom notation local or scoped so importing a helper does not unexpectedly change unrelated files. Document precedence and associativity when they are not obvious.

Macros, commands, elaborators, and tactics execute metaprograms during elaboration. Review them as code with build-time effects and version-sensitive APIs, not as inert proof comments. Keep extensions small, test their failure modes, and do not use metaprogramming to bypass the kernel or conceal an incomplete proof.

## References

- [Lean elaboration and compilation](https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/)
- [Lean namespaces and sections](https://lean-lang.org/doc/reference/latest/Namespaces-and-Sections/)
- [Lean notation and syntax extensions](https://lean-lang.org/doc/reference/latest/Notations-and-Macros/)
- [Mathlib library style guidelines](https://mathlib.org/contribute/style.html)
