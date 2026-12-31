# Responsive Design Rule Index

Use these rules when building or reviewing a layout that must work across available space, text sizing, content variation, and input modes. Follow the consuming project's browser support, design tokens, semantics, accessibility policy, and review process.

## Rules

1. [Layout and breakpoints](01-layout-and-breakpoints.md): identify pressure from content and use fluid layout before adding a breakpoint.
2. [Components and content](02-components-and-content.md): preserve access to actions and information as common components adapt.
3. [Accessibility and interaction](03-accessibility-and-interaction.md): preserve semantic order, keyboard access, reflow, orientation, zoom, and touch access.
4. [Verification and failure modes](04-verification-and-failure-modes.md): check boundary widths, realistic content, interaction, and observable pass conditions.

## Application Sequence

1. Identify the changed regions, essential actions, supported browser targets, project tokens, and accessibility requirements.
2. Review the real content, including long labels, translated text, user-generated values, empty states, loading states, and errors.
3. Try a fluid or intrinsic layout. Add breakpoint-specific behavior only where a measured content or interaction requirement calls for it.
4. Review each changed component and its semantics, keyboard order, focus behavior, and touch operation.
5. Test representative viewport and content states, including widths around each breakpoint that is actually used.
6. Record what was automated, what was visually or interactively reviewed, and what remains unverified.

## Terms

- A viewport is the browser's available layout area, measured in CSS pixels for web layout.
- A breakpoint is a project-defined condition that changes layout or behavior when the available space or another relevant condition crosses a threshold.
- Layout pressure is evidence that content, spacing, controls, or reading order no longer fit the intended layout.
- Intentional horizontal scrolling is a contained interaction for content that needs two-dimensional comparison, such as a data table. It is labelled, operable, and distinct from accidental page overflow.

These terms do not prescribe a breakpoint scale or guarantee conformance. Use the project requirement that applies.
