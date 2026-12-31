# Verification and Failure Modes

Use a repeatable review that covers layout boundaries, varied content, and interaction. Report the evidence source for each result.

## Common Failure Modes

- **Horizontal page overflow:** a fixed width, long token, image, table, or flex or grid child expands the whole page.
- **Clipping:** a fixed-height container or hidden overflow removes labels, errors, focus indicators, or actions.
- **Overlap:** controls, translated text, sticky elements, or overlays occupy the same space.
- **Broken intermediate layout:** columns become too narrow, navigation wraps badly, or a breakpoint leaves a gap between intended layouts.
- **Unstable fixed or sticky elements:** content is covered at short heights, zoom, orientation changes, or with an on-screen keyboard.
- **Unreadable content:** text is too small, lines are too long, contrast is insufficient, or enlarged text collides.
- **Inaccessible controls:** actions disappear, become pointer-only, lose their label or state, or cannot receive visible keyboard focus.
- **Misleading truncation:** a shortened value has no accessible way to inspect its full content.
- **Unusable scrolling:** the page scrolls in two directions by accident, or a necessary table scroll area has no context or keyboard access.

Horizontal scrolling can be appropriate for data that must be compared in two dimensions. Make the reason explicit, keep the scroll region contained, identify it, retain row and column context, and verify it with a keyboard and touch input. Do not suppress page overflow globally to conceal a broken layout.

## Verification Sequence

1. **Define scope.** Record affected components, actual breakpoints, supported browser targets, project tokens, essential actions, and applicable accessibility standards.
2. **Prepare realistic content.** Include normal and longest expected labels, translations, user input, unusual identifiers, missing values, empty results, loading, and errors.
3. **Inspect natural layout.** Start with flexible containers, wrapping, and intrinsic sizing. Document any breakpoint and the pressure it addresses.
4. **Check representative widths.** Review narrow, intermediate, and wide states. For each implemented breakpoint P, inspect CSS-pixel widths immediately below P, at P, and immediately above P.
5. **Check height and orientation.** Review short and tall viewports, portrait and landscape where applicable, dialogs, sticky regions, and the on-screen keyboard.
6. **Check accessible operation.** Use keyboard navigation, visible focus, text resizing and zoom, the project's required reflow condition, and touch input where available. Check relevant assistive technology when the project requires it.
7. **Review each failure mode.** Look for unintended page overflow, clipped or overlapping content, unreadable text, hidden actions, and inaccessible scroll regions.
8. **Record results.** Name the viewport, content fixture, interaction, automated or manual method, observed outcome, and any unverified case.

## Automated and Manual Evidence

Automated checks can assert DOM state, computed measurements, overflow, screenshot differences, and selected viewport behavior for the cases they execute. They can catch regressions and boundary conditions that have been encoded. They cannot establish that a visual composition is understandable, touch targets feel usable, screen-reader output is coherent, or every content value fits.

Manual visual and interaction review checks the actual rendered content and operations that a script may not represent. It should include keyboard and touch use where supported, zoom or text resizing, different content lengths, and orientation changes. A virtual viewport does not establish behavior on a physical device or assistive technology unless those were actually used.

## Review Checklist

- [ ] Every changed layout has a content or interaction reason.
- [ ] Breakpoint neighbors show no gap, overlap, clipping, hidden action, or abrupt unusable transition.
- [ ] Realistic long, translated, missing, empty, loading, and error content remains reachable.
- [ ] Any horizontal scroll is intentional, contained, labelled, keyboard-accessible, and usable by touch.
- [ ] Navigation, forms, dialogs, and sticky controls work with keyboard and visible focus.
- [ ] Text resizing, zoom, reflow, orientation, and target-size checks match the project requirement.
- [ ] Automated checks and manual review are reported separately, with unrun cases marked unverified.

Complete the review only when each checked item has an observable result or an explicitly recorded gap.
