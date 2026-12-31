# Accessibility and Interaction

Use the consuming project's adopted accessibility target, platform conventions, and review policy. Identify their exact source, version, scope, and required conformance level where those are defined. Do not choose a target for the project.

For web content where the project adopts WCAG 2.2, consult the [W3C Recommendation](https://www.w3.org/TR/WCAG22/) and applicable project policy. WCAG is a standard for web content. Its applicability or a conformance claim cannot be inferred for other platforms from this reference.

## Inspect applicable paths

Review the interface and its interactions for the applicable needs:

- Meaningful structure and controls, including accessible names, roles, values, instructions, validation, and status.
- Keyboard operation, expected shortcuts, logical focus order, visible focus, focus movement and restoration, and absence of traps.
- Information and state that remain understandable without color alone, including labels or other non-color cues.
- Text resizing or zoom and resulting reading order, clipping, overlap, and reflow under the project's supported conditions.
- Text and essential non-text contrast against the adopted target. Use the project's defined thresholds and methods; do not invent universal values.
- Reduced-motion preferences and whether motion hides information, delays action, or makes controls difficult to use.
- Alternative input methods relevant to the product, such as keyboard, touch, pointer, voice, switch, magnification, or assistive technology.
- Feedback for validation, loading, completion, errors, recovery, and interruption, including whether status changes are perceivable.

Include only checks that apply to the platform and user task. If a check needs an interactive build or assistive technology that is unavailable, mark it not verified. A source scan, automated report, or screenshot is evidence for only the properties it actually measures or shows.

## Record a reproducible path

For an interaction observation, state the initial condition, input method, action, resulting state, and what was visible or announced. Name the tested environment and relevant tool versions when known. Distinguish observed behavior from expected behavior in the local requirement.

Do not turn one manual path into a claim about every user, browser, device, or assistive technology. Route consequential accessibility findings and target interpretations to a qualified human under the consuming project's policy.
