# Public API and Variants

## Specify only the contract consumers need

Choose names and types from the consuming project's vocabulary and technology. List only inputs, outputs, events or callbacks, slots or children, and exposed methods that are relevant to the responsibility. For every public item, record:

| Contract detail | What to state |
|---|---|
| Name and kind | The stable name and whether it is an input, result, event, composition point, or method |
| Type and shape | Accepted values, structure, units, identifiers, and nullability where applicable |
| Requirement and default | Whether consumers must supply it and the exact default when omitted |
| Constraints | Allowed values, bounds, relationships to other inputs, and invalid combinations |
| Behavior | What users and consumers observe when the value changes or the event occurs |
| Ownership | Who supplies, updates, validates, persists, or releases the value |
| Failure behavior | Where errors are reported, what input is preserved, and who may recover |

Do not use a default when the project has not decided one. Mark it unresolved and identify its decision owner. Distinguish a public guarantee from an implementation convenience.

## Make state and side effects explicit

State which values are caller-owned, component-owned, or shared with a service. Explain the data flow in both directions: what the component reads, what it emits, and what the caller must send back. If the contract is controlled by its consumer, say whether the component updates optimistically or waits for the consumer's next value.

For validation, identify the rule source, timing, feedback, and owner. For callbacks and methods, document whether they can cause I/O, mutate external data, throw, reject, or return a result. State whether repeated calls are permitted and how concurrent work is represented. Do not let an event name imply a side effect that the specification does not authorize.

Keep the public API small and explicit. Prefer one well-defined value over several overlapping flags. Add a method only when an input or composition point cannot express the required behavior and the consuming project's conventions support that method.

## Plan compatibility and deprecation

Use the consuming project's documented compatibility, release, and deprecation policy. Record whether a change is additive, behavior-changing, or breaking, which consumers are affected, how migration works, and what deprecation notice or overlap period is required locally. If no compatibility policy exists, identify the owner decision instead of inventing one.

Avoid silently changing a default, event meaning, value shape, or state owner. An implementation detail is not a compatibility promise unless consumers can observe or depend on it.

## Choose public variants carefully

A public variant is a supported consumer choice with a stable, observable difference. For each one, define its name, purpose, behavior, and supported combinations. Avoid turning every CSS value, layout measurement, or internal branch into a public variant.

Use a variant when the consumer must select a meaningful component behavior or role. Use the existing design token or theme when the choice is a shared visual value governed by the project's design system. Use composition when consumers need to arrange supported parts. Use a configuration object when a coherent set of related options is passed together and the local API convention supports it. Use a component input only for an independent choice that changes the documented contract. These are decision criteria, not replacements for project conventions.

If options interact, include a small behavior matrix. State which combinations are supported, mutually exclusive, redundant, or unresolved. Define precedence when two valid inputs can conflict. Reject unsupported combinations through the project's normal validation path rather than silently choosing a winner.

Before handing off the API contract:

1. Name each public input, output, event, composition point, or method.
2. Record its type, required status, default, constraints, and owner.
3. Explain observable behavior, side effects, and failure handling.
4. Identify supported variant combinations and compatibility impact.
5. Mark unresolved choices with the person or role responsible for deciding.

## Review examples against the contract

Show at least one supported usage when it helps explain the API. Label pseudocode as illustrative. A misuse example should identify the violated constraint and expected correction. Keep examples aligned with declared names, types, defaults, variants, states, and ownership; do not demonstrate an API the text does not define.
