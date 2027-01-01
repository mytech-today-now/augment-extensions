# Apply Visual Principles

Make visual choices that help people understand the content and complete the intended task. Use the consuming project's tokens, type scale, components, color roles, and platform conventions when they fit. If guidance is absent or conflicts with a requirement, record the gap and follow the project's decision process. Do not invent universal pixel values, a vendor style, or a framework.

## Spacing and layout

- Align related content and controls so their relationships are easy to scan.
- Use grouping, spacing, dividers, or containers to distinguish sections and related actions. Keep the grouping consistent with the content structure and task flow.
- Consider density in context. A compact data view and a reading-focused page may need different rhythms. Preserve important controls and content when space is limited.
- Follow existing spacing tokens and layout patterns. Add a new value or pattern only when a demonstrated need is not served by the existing system.
- Choose grids, constraints, and breakpoints from content and supported behavior. For screen work, check representative widths and variable content when the project requires responsive behavior. For print and other media, use their own size and safe-area constraints.
- Keep alignment and balance subordinate to reading order, content meaning, and the user's goal. Symmetry is not a requirement by itself.

## Typography

- Use the established type scale and font rules where available. Make a readable hierarchy for primary content, headings, body text, labels, and supporting information.
- Evaluate size, weight, line spacing, line length, and contrast together in the target context. No single size guarantees readability in every medium or language.
- Keep labels and instructions understandable when they are translated, enlarged, or read outside their visual position. Allow content and controls to grow when text expands.
- Check font fallback and glyph coverage when those details are available and relevant. Do not claim text renders correctly in languages or settings that were not reviewed.

## Color

- Assign semantic roles such as surface, text, action, border, focus, success, warning, and error before selecting or changing color values.
- Reuse the project's color tokens and theme behavior. Review the foreground and background pairs used in the states and themes that apply.
- Do not use color as the only signal for status, selection, error, or action. Pair it with text, shape, iconography, position, or another perceivable cue.
- Use the project's accessibility target and applicable standard for contrast checks. A color impression in a screenshot is not a contrast measurement. Record the tool, values, states, and result when a measurement was actually run.

## Visual hierarchy

- Make the primary content and actions recognizable through a coherent order of content, scale, contrast, placement, spacing, and grouping.
- Use emphasis in proportion to importance. Avoid giving unrelated elements equal prominence when the brief defines a primary action or reading order.
- Check whether headings, labels, imagery, controls, and supporting content reinforce the intended sequence. Visual prominence should not contradict semantic or keyboard order.
- Preserve clear distinctions between interactive, selected, disabled, informational, and decorative elements in states the artifact supports.

## Other applicable considerations

Select checks that fit the artifact. For interactive screen designs, consider responsive layouts, focus visibility, keyboard operation, hover or pressed states when supported, reduced motion, and relevant loading or error states. For images, consider crop, purpose, useful text alternatives, and whether the image is decorative. For other platforms, use their current conventions and requirements. Leave behavior or states not exposed by the available evidence unverified.

The principle is a way to assess the design, not a style mandate. Explain a recommendation by connecting it to a stated goal, applicable requirement, existing system, or supported user impact.
