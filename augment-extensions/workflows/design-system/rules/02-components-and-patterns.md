# Components and Patterns

## Give each component a clear responsibility

Before adding a shared component, search the consuming project's source of truth and library for an existing component or pattern that serves the same purpose. Document the distinct need when proposing a new shared asset. Do not duplicate an existing component under a new name to avoid its documented constraints.

A component record should explain the choices that matter to its consumers:

- Purpose, responsibility, and cases where it is not appropriate.
- Public inputs, outputs, events, slots, or equivalent extension points used by the project's technology.
- Supported variants and which choices remain internal implementation details.
- Composition rules and relevant dependencies on other documented components.
- Observable states, including applicable focus, disabled, pending, empty, success, and error states.
- Responsive behavior, content limits, localization needs, and known limitations.
- Accessibility semantics, keyboard behavior, state communication, and project-required review.

Use only the API vocabulary of the consuming project. Do not invent a component API in guidance or agent output and imply that it exists.

## Describe state and behavior

Include states and transitions that change what a user can perceive or do. For each applicable state, record the trigger, visible or announced result, available actions, and recovery behavior. Cover interaction and error behavior when it is part of the component contract. A state name alone does not explain what the user can do.

Document loading, pending, retry, cancellation, empty, and error behavior where the component owns or exposes those cases. Keep product policy, such as whether a destructive action needs confirmation, with the authorized project owner.

## Compose from documented foundations

Use the project's approved semantic tokens and components for shared behavior and visual roles. Record any deliberate component-level token or exception with its owner, scope, and reason. Keep composition predictable so component users do not need to recreate internal layout or state behavior.

When a component cannot meet a need through its documented inputs, do not silently add arbitrary variants or overrides. Propose a contract change and follow the project's review and compatibility process.

## Evaluate reusable patterns

Patterns describe a repeated interaction or content arrangement across components. Examples might include a search and results flow, an empty state with recovery, a multi-step form, or a confirmation sequence. Choose examples that fit the consuming product rather than treating this list as required patterns.

Before adding a pattern:

1. Search for an existing pattern and inspect its intended use and limitations.
2. Identify the user task, entry conditions, content, actions, states, feedback, and recovery that repeat.
3. Explain which existing tokens and components compose the pattern.
4. Record what varies by context and which policy choices remain local.
5. Provide evidence or examples that show why reuse improves consistency or understanding.

A new pattern should add a reusable decision. Avoid standardizing a single product exception without evidence that it applies elsewhere.

## Document content guidance

State content purpose, labels, instructions, length or format constraints, and localization concerns when they affect use. Prefer user-understandable descriptions over internal team shorthand. Ensure actions and errors tell users what happened and what they can do next. Defer terminology, legal copy, and communication policy to the relevant project owner.
