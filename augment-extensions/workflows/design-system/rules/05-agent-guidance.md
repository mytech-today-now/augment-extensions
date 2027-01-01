# Guidance for AI Agents

## Inspect before changing interface elements

Before adding or modifying interface elements in a consuming repository:

1. Read the repository's agent instructions and identify its design-system source of truth.
2. Inspect applicable token, component, pattern, accessibility, and contribution documentation.
3. Confirm relevant public APIs and usage examples in the actual source or authoritative documentation.
4. Note ownership, approval, and verification requirements that apply to the change.

Do not infer a project's rules from this module alone. Do not treat a linked guidance module as proof that the consumer implements or follows it.

## Reuse documented foundations

Use a documented token, component, or pattern when it fits the task. Preserve its meaning and public contract. Avoid raw one-off values, duplicate foundations, unapproved local copies, and guessed component APIs. If an existing choice seems unsuitable, explain the evidence and propose a review rather than silently changing the design system.

When project guidance conflicts, identify the exact conflict and follow the consuming repository's documented source hierarchy and authorized approval process. If the repository evidence resolves the conflict, continue and report the resolution. Ask a focused question only when a blocking decision remains unresolved.

## Keep human decisions explicit

An agent may prepare analysis, examples, migration notes, tests, and documentation within its permission. It must not claim an owner approved a decision, accept an exception, set a policy, or release a design-system change unless the consuming project's explicit process authorizes and the evidence confirms that action.

Keep proposed and approved states separate. Retain required human review. If local rules require approval, stop the gated action and identify the exact item awaiting its owner.

## Report implementation and evidence honestly

When reporting a UI change, name the tokens, components, and patterns actually reused or changed. State which relevant checks ran, their conditions and result, and what remains unverified. A source-level check, example, or mocked view does not establish rendered behavior in a consuming application.

If no suitable rule or component exists, state the missing source and propose the smallest project decision needed. Do not fabricate a standard merely to complete the implementation.
