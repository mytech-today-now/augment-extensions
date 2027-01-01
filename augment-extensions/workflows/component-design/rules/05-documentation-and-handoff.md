# Documentation and Implementation Handoff

## Prepare a contract another engineer can use

Use the [component specification template](../examples/component-specification-template.md) as a starting point. Remove fields that do not apply and state why when their absence could be mistaken for an omission. Keep project inputs, proposed decisions, approved decisions, assumptions, and unresolved questions distinguishable.

The handoff should let an implementer answer:

- Who needs the component, for which supported use cases, and what need it serves.
- What the component owns, what it does not own, how it composes, and why its boundary is useful.
- What each consumer supplies, receives, or may invoke, including defaults, types, constraints, and failure behavior.
- Which variants are public and what each changes, including unsupported combinations and precedence.
- Which states apply, who owns them, how they change, and how the user sees and recovers from each result.
- Which semantic, keyboard, focus, assistive technology, and other accessibility behaviors apply.
- Which examples explain correct use, which misuse to avoid, and what remains undecided.

## Document defaults and edge cases

State defaults exactly, including the result when optional content or values are omitted. Document empty, invalid, boundary, disabled, repeated, and asynchronous cases when the component can reach them. Include content limits, localization, platform differences, and known limitations only where they affect consumers or users.

Separate input validation from business policy. Name the source of a constraint and who owns error feedback. If no owner or recovery behavior is known, leave an explicit decision with its responsible role or unresolved status rather than choosing silently.

## Record compatibility and decisions

Explain changes to public names, types, defaults, events, variants, behavior, and state ownership. Identify affected consumers and use the project's current compatibility, versioning, and deprecation process. Include migration guidance where needed. Do not invent a deprecation window or assert that a proposed contract is approved.

Keep an open-decision list for values that affect implementation, such as a product rule, supported platform, variant, persistence requirement, or owner. A blocking decision must be resolved through the project's normal process before implementation depends on it. A later-safe question can remain open if the affected behavior is clearly bounded.

## Make examples and checks useful

Examples must use the same names, types, defaults, variants, and ownership as the specification. Label illustrative values and pseudocode. Include a correct use and a common misuse when that clarifies a constraint. Do not imply an example was tested or adopted unless evidence supports that claim.

Turn each important user-visible behavior into an acceptance check with a starting condition, event or input, expected result, and evidence method. Choose checks from the consuming project's test and review process. Report automated, manual, platform, and assistive technology evidence separately, including what was not verified.

## Review before implementation

Check the specification with its intended consumers and the project owners for design-system, accessibility, platform, content, and product decisions as applicable. Resolve contradictions with the project's documented precedence. Keep proposed, approved, implemented, and released statuses distinct. Link the canonical source instead of duplicating shared policy.
