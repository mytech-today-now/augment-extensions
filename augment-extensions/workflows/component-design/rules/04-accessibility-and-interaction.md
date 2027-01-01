# Accessibility and Interaction

## Follow the consuming project's baseline

Inspect the consuming project's current accessibility requirements, component standards, platform guidance, and supported input methods. Record named sources and versions when required locally. If no baseline or owner is documented, identify that gap. Do not claim conformance from a written specification or from this module.

## Specify semantics and names

Choose the native semantic structure and controls that match the component's purpose when they meet the need. Define the role, accessible name, value, state, and relationships users need to understand. Ensure labels, instructions, descriptions, and errors remain associated with the right control. Do not make visual proximity or color the only source of meaning.

Use ARIA only when native semantics do not express the required meaning or relationship. Follow the consuming project's supported patterns and verify that custom semantics match the actual keyboard and interaction behavior. Do not use ARIA to imitate a complex control without specifying its full operation.

## Define keyboard and focus behavior

For each interactive component, record how a person reaches, activates, and leaves each control using the supported keyboard model. Specify arrow-key movement for composite controls only when the platform and project pattern require it. State whether focus stays in place, moves, or is restored when content appears, disappears, or changes.

Require a visible focus indication under the consuming project's contrast and styling rules. Do not move focus unexpectedly or make hover the only way to reveal an action. Include pointer, touch, switch, voice, or other input paths when the product supports them. State any target size or gesture requirements by reference to project or platform guidance rather than inventing universal dimensions.

## Communicate state and feedback

Define how important selection, validation, loading, success, and failure changes are exposed to assistive technology when applicable. Identify which changes are already conveyed by native semantics and which need a status or error announcement. Keep focus and reading order useful. Do not make color, animation, sound, or timing the sole signal.

For errors, identify the affected control, how the error is associated, what action can resolve it, and whether entered data is retained. For asynchronous feedback, state when an announcement occurs and how repeated or stale messages are avoided.

## Include applicable visual and motion needs

Check text and non-text contrast, zoom or text resizing, reflow, localization, reduced motion, and themes when they apply to the component and platform. Preserve meaning and operability when motion is reduced or disabled. Prefer project tokens and shared component rules for visual treatments.

Do not mechanically list checks that cannot apply. Record the applicable requirement source and the validation method required by the consuming project. Mark checks as not run or not verified until evidence exists.

For each interactive component, verify the specification records:

1. The semantic role, accessible name, value, state, and relationships.
2. Keyboard, pointer, touch, and other supported input behavior.
3. Focus placement and visible focus indication for each state transition.
4. How validation, loading, success, and failure are conveyed.
5. Applicable contrast, zoom, reflow, localization, and motion requirements with their sources.
6. The validation evidence that exists and checks that remain unverified.
