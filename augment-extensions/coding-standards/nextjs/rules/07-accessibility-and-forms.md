# Accessibility and Forms

Use semantic HTML and native form controls as the default. A server-rendered page can be available before hydration, so the essential content and form structure should remain understandable without client-side enhancement.

## Build labelled forms

- Associate every input with a visible `<label>` or an equivalent accessible name. Group related fields with `fieldset` and `legend` when that improves comprehension.
- Use the native input type, `required`, `autocomplete`, and button type that match the field's purpose.
- Identify invalid fields with `aria-invalid` when appropriate and connect help and error text with `aria-describedby`.
- Keep server validation authoritative. Client validation can provide faster feedback, but requests can be edited or sent without the browser UI.
- Preserve entered values when safe after an expected validation failure. Do not discard a user's work because a server action or route returned an error.

## Communicate pending, success, and error states

Give asynchronous actions a visible pending state and prevent accidental duplicate submissions when the operation is not repeatable. Use a polite status region for routine progress or success updates and a more urgent announcement only when the situation warrants it. Do not communicate status by color or animation alone.

After a failed submission, place a concise summary near the form and make each field error discoverable. Move focus to an error summary only when it helps the interaction; otherwise preserve the user's current focus and provide links to invalid fields. On successful navigation or modal use, set focus according to the interaction so keyboard users know where they are.

## Support keyboard and responsive use

All actions must work without a pointer. Keep visible focus indicators, logical tab order, predictable Escape behavior for dismissible overlays, and a clear focus return target after a dialog closes. Prefer native buttons and links over clickable generic elements.

Keep layouts usable at narrow widths and high zoom. Let long labels and error text wrap. Avoid fixed-width controls, horizontal scrolling for ordinary forms, and hidden actions that only appear on hover. Respect reduced-motion preferences for decorative transitions.

## Use framework enhancements conditionally

Server Actions, `useActionState`, and other React form APIs are version-sensitive. Use them only if the consuming project supports them and the existing interaction benefits from them. Keep a clear non-JavaScript or pending-state story where the product requires progressive enhancement. Verify form behavior with the project's browser and accessibility tools.
