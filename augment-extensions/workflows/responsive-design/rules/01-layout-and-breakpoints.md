# Layout and Breakpoints

Choose responsive behavior from measured content and interaction needs. Device names can describe test hardware, but they are not evidence that a particular layout fits.

## Find the Pressure

1. Inspect the actual component, text, actions, and supported content states.
2. Identify what fails first as space decreases: a heading wraps, controls collide, a table loses useful context, or an action becomes hard to reach.
3. Identify what changes when space increases: whether regions can sit side by side without making text or controls awkward.
4. Record the smallest useful and largest supported layouts that follow from these observations.

Use existing breakpoint tokens and conventions when they fit. If a token does not fit, propose a project-level adjustment through the project's normal design review. Do not silently introduce a parallel scale. Numeric values in coding examples, including the existing HTML/CSS/JS examples, are illustrative unless the consuming project explicitly adopts them.

## Prefer Fluid and Intrinsic Behavior

Try natural wrapping, flexible containers, responsive images, grid, and flex layouts before adding a media-query override. Use intrinsic sizing such as auto-fit, minmax, min-content, max-content, and min() where supported by the project's browser targets.

~~~css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}

.card {
  min-inline-size: 0;
}
~~~

The card minimum above is only an example. Select any minimum from real content and project conventions. Allow labels and values to wrap when that preserves meaning. Use a breakpoint when the layout relationship or available actions need to change, not merely to match a device category.

Keep fixed widths, fixed heights, and unbreakable strings from forcing unrelated content outside its container. Use project-supported wrapping or scrolling behavior for identifiers, URLs, code, and other long tokens.

## Check Breakpoint Boundaries

For every implemented breakpoint P, review CSS-pixel widths immediately below P, at P, and immediately above P. Observe the transition, not only a representative wide and narrow screen. Also review short viewports and portrait or landscape changes when height or orientation affects navigation, dialogs, sticky controls, or media.

If the project has no existing tokens, begin with the fluid layout and add a threshold only after a reproducible content or interaction failure. Document what pressure P solves and what layouts are expected on either side.

## Pass Conditions

- Each breakpoint corresponds to a stated content or interaction requirement.
- There are no abrupt gaps, overlaps, hidden actions, or overflow at the breakpoint neighbors.
- Repeated content wraps or resizes within its container at intermediate widths.
- Layout tokens remain consistent with the consuming project's design system.
