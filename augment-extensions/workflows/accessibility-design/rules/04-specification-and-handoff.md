# Specification and Handoff

Make accessibility decisions available to implementation and test work in the same artifacts that describe the feature. Keep each decision connected to its source, owner, and expected evidence.

## Carry forward the decision record

For each affected task or component, provide the relevant:

- project requirement, policy, versioned standard, and owner;
- user task, context, source evidence, assumptions, and open decisions;
- information hierarchy, reading order, content, names, labels, instructions, and alternatives;
- interaction states, input methods, focus behavior, feedback, errors, and recovery;
- visual, motion, timing, media, text adjustment, responsive, and localization behavior;
- component or pattern reference and any state or content requirement the component does not cover;
- acceptance criterion, planned verification method, person or role responsible, and completion status.

Include only the items relevant to the design. State what is not yet known instead of filling a field with a guess. Keep the source location or decision owner close to the requirement so implementers can resolve conflicts.

## Specify states and alternatives

Describe default, hover, focus, selected, disabled, loading, success, warning, empty, and error states when they apply. For each meaningful state, say what changes visually, structurally, and in content or feedback. Name any alternative content such as text descriptions, captions, transcripts, or non-color indicators that the design requires.

Use the project's component and design-system documentation for implementation details. A design reference does not by itself prove that its implementation preserves names, semantics, keyboard behavior, announcements, or platform behavior.

## Keep acceptance and verification connected

Link each acceptance criterion to the relevant design, content, component, and verification plan. Say which checks belong in design review and which need an interactive implementation or a particular environment. Identify assistive technology or platform combinations only when the project has selected them or an owner has approved them.

For a web project, cite a WCAG criterion by version, number, exact title, and source when it informs the requirement. Include the project's adopted level and scope when known. Direct reviewers to the normative criterion for its exact conditions and exceptions. A mapping or checklist is not a conformance result.

## Handoff unresolved decisions

Keep unresolved decisions in the handoff with an owner, impact, next action, and the point at which work must stop or escalate. Do not mark a design decision approved merely because it appears in a mockup. Update the record when evidence changes the requirement or the design.
