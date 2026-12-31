# Accessibility and Interaction

Responsive changes must preserve the structure and operation of the interface. Apply the consuming project's accessibility requirements and use the established semantics in its HTML, component, and platform rules.

## Structure and Reading Order

- Keep semantic structure and relationships intact as columns stack, navigation collapses, or content moves.
- Make visual order match keyboard and reading order unless an intentional, documented alternative remains understandable.
- Use native controls and labels where available. Add ARIA only when required to express a state or relationship that native semantics do not provide.
- Do not hide essential content or controls only at narrow widths.

## Keyboard and Focus

- Operate all navigation, menus, forms, disclosures, scrolling regions, and dialogs without a pointer.
- Keep focus visible and in a predictable sequence when layout changes.
- When content is collapsed or moved, keep focus on a meaningful control and do not leave it inside content that is no longer visible or available.
- Do not depend on hover alone for content, help, or actions. Make hover-discovered behavior available through focus and touch-compatible controls.

## Text Size, Zoom, and Reflow

Allow browser zoom, text resizing, and user spacing changes without losing content or functionality. Check these changes against the project's supported accessibility standard.

When WCAG 2.2 Level AA is the applicable target:

- Success Criterion 1.4.4 requires text to resize up to 200 percent without loss of content or functionality, with the criterion's stated exceptions.
- Success Criterion 1.4.10 requires vertically scrolling content to reflow at a width equivalent to 320 CSS pixels, and horizontally scrolling content at a height equivalent to 256 CSS pixels, unless the content needs a two-dimensional layout for use or meaning.

Review the exact criterion and exceptions in the [W3C WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/#resize-text) for Resize Text and [Reflow](https://www.w3.org/TR/WCAG22/#reflow). A browser zoom setting and a CSS-pixel viewport are related test conditions, but do not treat device-pixel ratio or physical screen resolution as CSS-pixel width.

## Orientation and Touch

- Check portrait and landscape orientation when the project supports both. Do not lock content to one orientation unless that orientation is essential to its use and the reason is documented.
- Make pointer targets and spacing usable with touch. If WCAG 2.2 Level AA applies, evaluate Success Criterion 2.5.8, including its exceptions, in the [W3C Recommendation](https://www.w3.org/TR/WCAG22/#target-size-minimum).
- Do not require a hover gesture, precise pointer motion, or dragging when the same action can be provided through a simpler control.

## Sticky and Fixed Elements

Review sticky headers, footers, banners, and floating controls at different viewport heights and text sizes. They must not cover focused content, validation messages, anchors, or essential actions. Ensure keyboard focus can be moved to every control and that scrolling does not trap content behind an overlay.

## Pass Conditions

- Content order, labels, semantics, and keyboard order stay understandable as layout changes.
- Focus stays visible and usable, and no essential control depends on hover.
- Text resizing, applicable reflow checks, orientation, and touch behavior meet the project's requirement.
- Sticky or fixed elements do not obscure content or interaction.
