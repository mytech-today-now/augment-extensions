# Trust, soundness, and placeholders

## Review the statement as well as the proof

Lean checks proof terms with its kernel relative to the declarations and axioms in the imported environment. This check does not decide whether a theorem's formal statement captures the intended informal claim, whether an imported package is trustworthy, or whether a software function meets its product requirements. Review the statement, assumptions, imports, and implementation separately.

Proof tactics and elaboration extensions construct terms before kernel checking and can execute metaprograms during a build. Review custom tactics, macros, plugins, and dependencies as executable build inputs, especially when building code from an untrusted source.

## Treat axioms and placeholders as trust dependencies

An `axiom` adds a postulated constant; Lean cannot establish that an arbitrary new axiom is true or consistent. Introduce one only when a project deliberately adopts and documents the assumption. Use `#print axioms theoremName` to inspect a theorem's axiom dependencies where an audit is needed. The standard axioms used by Lean and Mathlib are distinct from unreviewed project axioms, but they remain part of the proof's stated foundations.

Do not present `sorry` or `admit` as a completed proof. Lean's `sorry` uses `sorryAx`, which can inhabit any proposition and is not suitable for finished results. If a draft must temporarily contain a placeholder, mark the work as incomplete, keep it out of release claims, and remove it before completion.

When auditing a theorem's declared axiom dependencies, inspect its name in the project's Lean environment:

```lean
#print axioms LeanStandards.sumTo_zero
```

## Understand partial and unsafe boundaries

`partial` definitions are opaque to logical reduction even though they can be compiled for execution. They may be useful for programs whose behavior is not proven total, but theorem proofs should not pretend their implementation is a kernel-reduced definition. Unsafe definitions can violate logical or runtime guarantees; keep unsafe code isolated and do not claim the kernel verified its behavior.

In Mathlib and other formal libraries, use the project's axiom and trust review policy. Do not treat a green build as a security review of tactics, native code, plugins, or fetched dependencies.

## References

- [Lean axioms and `sorryAx`](https://lean-lang.org/doc/reference/latest/Axioms/)
- [Lean recursive, partial, and unsafe definitions](https://lean-lang.org/doc/reference/latest/Definitions/Recursive-Definitions/)
- [Validating a Lean proof](https://lean-lang.org/doc/reference/latest/ValidatingProofs/)
- [Lake reference](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)
