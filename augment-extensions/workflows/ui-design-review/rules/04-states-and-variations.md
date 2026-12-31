# States and Presentation Variations

Review states that are reachable in the affected journey and could change the user's understanding or ability to continue. Do not require unrelated states simply to complete a checklist.

## Select relevant states

For the changed control, component, or route, consider whether the product has:

- Initial or loading behavior.
- Empty or first-use content.
- Validation and error states.
- Recovery, retry, cancel, or return paths.
- Success or completion feedback.
- Interruption, timeout, stale data, or partial completion.

For each applicable state, identify how it is reached, what the user sees or hears, available actions, and the next state. Check that status and action labels remain understandable, that recovery preserves user intent where required, and that one state does not falsely imply another. Record a state as not applicable only when the journey or product behavior supports that conclusion.

## Check supported variations

When relevant to the changed UI and supported by the project, review:

- Responsive layout at representative content-driven widths and supported viewport sizes.
- Portrait and landscape orientation.
- Longer or translated content, date and number formats, and right-to-left direction.
- Light, dark, high-contrast, or other product themes.
- Larger text, zoom, and text wrapping.
- Supported browsers, devices, and input modes.

Use the product's documented support matrix and design-system guidance. Do not invent breakpoints or claim broad device and browser coverage from a small sample. Record the exact viewport, orientation, locale, theme, and input path for each finding.

If an environment or state cannot be exercised, list it as unverified and explain the limit. A static rendering can reveal visible layout issues in that artifact, but it does not establish behavior in other responsive states.
