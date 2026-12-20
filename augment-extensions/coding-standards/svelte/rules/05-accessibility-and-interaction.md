# Accessibility and interaction

## Start with native semantics

Use the HTML element that matches the action: buttons for actions, links for navigation, labels for controls, and headings and landmarks for structure. Native elements provide keyboard and assistive-technology behavior that a clickable div does not. Add ARIA only when native HTML cannot express the needed relationship or state.

Every control needs an accessible name. Associate visible labels with inputs, give icon-only controls an explicit name, and connect help and error text with aria-describedby where useful. Use a stable identifier when the relationship crosses component boundaries.

## Preserve keyboard and focus behavior

Verify that every action works without a pointer. Keep interactive elements in a logical tab order and do not add positive tabindex values to reorder the page. For a dialog, menu, or other composite widget, follow the relevant interaction pattern instead of inventing keyboard handling.

When an interaction creates an error or new region, provide a clear status and move focus only when the user needs to act there. Restore focus when closing a transient surface. Avoid stealing focus for routine background updates.

Use polite status announcements for loading and results where an announcement helps. Use assertive alerts only for urgent, blocking errors. Do not rely on color, animation, or position alone to communicate status.

## Respect motion preferences

Keep transitions short and supportive. Provide a reduced-motion path for nonessential movement using the project's CSS and Svelte transition conventions. Do not make essential information available only through movement, and avoid animations that start automatically and continue without a way to pause when they can distract or cause discomfort.

## Respond to compiler accessibility warnings

Read each Svelte accessibility warning and fix the underlying markup when possible. Check missing labels, invalid or redundant roles, inaccessible media, and mouse-only behavior against the actual rendered interaction. A compiler warning is a useful static diagnostic, not proof of complete accessibility or a substitute for keyboard and assistive-technology checks.

Do not disable all accessibility warnings. If a warning is a verified false positive that cannot be expressed in markup differently, use the narrowest supported suppression, document why it is safe, and add a behavior check for the affected contract.

## Related rules

- For props, callback names, and content composition, see [Component contracts and composition](02-component-contracts-and-composition.md).
- For form submission and visible request states, see [State, lifecycle, and asynchronous flows](04-state-lifecycle-and-async-flows.md).
- For the compiler's specific warning list, see [Sources](../sources.md).
