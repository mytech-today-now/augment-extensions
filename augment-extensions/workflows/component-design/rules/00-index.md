# Component Design Workflow Index

Use this workflow to describe a reusable component so its consumers can understand the contract and another engineer can implement it without guessing. Treat the consuming project's requirements and authorized decisions as authoritative.

## Choose an entry point

| Situation | Start here | Expected result |
|---|---|---|
| The need, consumers, or boundary is unclear | [Purpose and boundaries](01-purpose-and-boundaries.md) | A scoped responsibility, non-goals, evidence, and composition decision |
| Consumers do not know how to use or configure the component | [Public API and variants](02-api-and-variants.md) | An explicit contract with meaningful public choices and defaults |
| The component changes what people can perceive or do over time | [States and transitions](03-states-and-transitions.md) | An applicable state model with ownership and recovery behavior |
| Keyboard, assistive technology, or other access is uncertain | [Accessibility and interaction](04-accessibility-and-interaction.md) | Project-aligned semantics, operation, focus, and feedback requirements |
| Work is ready for another engineer or reviewer | [Documentation and handoff](05-documentation-and-handoff.md) | A reviewable specification, examples, checks, and open decisions |

## Work through the contract

1. **Ground the need.** Name the user or system responsibility, intended consumers, supported use cases, and current project sources.
2. **Set the boundary.** Explain what the component owns, what it delegates, what it excludes, and why the boundary is cohesive and useful.
3. **Describe composition.** Record how consumers provide children, slots, content, or collaborators and which part owns each behavior.
4. **Specify the public API.** Record each relevant input, output, event, slot, or method, including its type, requirement, default, constraints, and observable behavior.
5. **Choose variants and states.** Keep public options stable and understandable. Include only states supported by the component's responsibilities.
6. **Define interaction and access.** Follow current project semantics, keyboard and focus conventions, accessibility requirements, and platform behavior.
7. **Prepare and review the handoff.** Use the [template](../examples/component-specification-template.md), connect examples to the same contract, and leave undecided choices visible.

## Expected component specification

Capture only the detail needed for this component, but include enough to implement every supported use case:

- Purpose, intended consumers, supported cases, non-goals, and evidence for the boundary.
- Composition and collaboration, with state, data, and side-effect ownership.
- Public API entries with types, required and optional status, defaults, constraints, events, and error behavior where relevant.
- Public variants, combinations, precedence, and prohibited or unresolved combinations.
- Applicable states and transitions, including triggers, visible or announced feedback, persistence, and recovery.
- Semantic, keyboard, focus, assistive technology, and other applicable accessibility behavior.
- Consistent usage examples, edge cases, limitations, compatibility and migration notes, acceptance checks, and unresolved decisions.

Do not fill a missing project decision with a universal value. Label assumptions and examples. A component specification records a proposed or approved contract according to local process; it does not itself approve or implement that contract.

## Boundaries with neighboring work

Use the related modules only for their distinct decisions. [Design System](../../design-system/README.md) owns broader shared token and component governance; [Interaction Design](../../interaction-design/README.md) describes end-to-end action flows; [Responsive Design](../../responsive-design/README.md) considers layout adaptation; [Visual Design](../../visual-design/README.md) addresses visual choices; and [Information Architecture](../../information-architecture/README.md) structures concepts and content. Link a focused decision or artifact instead of copying an adjacent workflow into the component spec.
