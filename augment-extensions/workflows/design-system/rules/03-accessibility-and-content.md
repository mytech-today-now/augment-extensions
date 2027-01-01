# Accessibility and Content

## Use the project's adopted requirements

Find the consuming project's accessibility requirements, supported platforms, review process, and evidence expectations. Apply the requirements that govern the product. This workflow does not select a conformance target and does not certify any implementation.

Describe which needs apply to the component or pattern, what was checked, and what remains unknown. Do not claim compliance from a checklist, a design mockup, a source inspection, or an automated result that covers only part of the experience.

## Review applicable access needs

Consider the following when they apply to the design:

- **Semantics:** identify the role, name, relationships, and structure users need to understand the interface.
- **Keyboard operation:** identify how each action can be reached, operated, and exited without a pointer.
- **Focus:** preserve visible focus, logical order, predictable movement, and suitable restoration after a dialog or state change.
- **Contrast and state:** make text, controls, boundaries, and status distinguishable under the project's requirements. Do not use color as the only signal.
- **Zoom and reflow:** account for enlarged text, narrow available space, and content that wraps or grows.
- **Motion:** respect relevant reduced-motion preferences and avoid motion that hides meaning, blocks operation, or delays completion.
- **Assistive technology:** check names, roles, values, relationships, and important changes with the project's supported tools and methods.
- **Localization:** allow for translated strings, longer labels, locale-specific formats, and text direction.
- **Right-to-left layouts:** verify direction-sensitive order, alignment, icons, and interaction where such languages are supported.
- **Responsive and input variation:** include the project's relevant viewport, pointer, touch, and input conditions.

These are prompts for applicable review, not a substitute for the project's standard or a claim that every item applies to every component.

## Make content and controls understandable

Use labels that describe the action or value, not only its color, position, icon, or shape. Provide clear status and error language with an available next step. Preserve heading order and relationships that help users navigate. Keep required instructions close to the relevant action and ensure changes in state are perceivable through the project's supported modalities.

Check that translated or user-provided content does not cause clipping, overlap, loss of meaning, or inaccessible controls. Record content examples and their limits in the component or pattern documentation.

## Record review evidence accurately

For each applicable check, record the method, conditions, observed result, reviewer role, and limitations in the project's approved record. Distinguish a planned check from one that ran. Identify manual, automated, assistive-technology, and platform evidence separately when that distinction affects the claim.

If a condition was not tested or cannot be tested, name it as unverified, describe its impact, and assign an owner or next step. Do not hide an unresolved accessibility concern inside a generic approval status.
