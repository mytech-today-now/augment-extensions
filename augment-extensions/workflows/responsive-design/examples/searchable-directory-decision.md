# Synthetic Example: Searchable Directory Layout

FABRICATED EXAMPLE ONLY. This fictional decision record demonstrates a process. Its measurements and outcomes are not tested product guidance.

## Context

A fictional support directory shows a search field, filter controls, a list of requests, and an action for opening a selected request. Each row has a subject, owner, status, and last-updated value. Subjects and names can be long or translated. Some requests have no owner, and an empty result is possible.

## Content and Interaction Requirements

- Search and filter controls remain available when the request list is narrow.
- A person can identify each request and open it without relying on color or hover.
- Long subjects and translated labels remain readable and do not cover the row action.
- Empty and loading states explain what is happening and preserve the route to search again.
- If request details appear beside the list, both regions retain their headings and reading order.

## Layout Decision

Start with one reading order. Allow the filter controls to wrap and the request rows to use intrinsic space. A side-by-side list and detail layout is considered only after the tested content, actions, and project spacing tokens fit together.

The point where the interface changes is recorded as P for this fictional example. P is selected from measured layout pressure, not from a phone, tablet, or desktop label. Check the actual CSS-pixel widths immediately below P, at P, and immediately above P. Do not copy P into another project.

For a repeated card collection, a fluid grid can be considered if it meets the project's browser targets:

~~~css
.request-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 1rem;
}

.request-card {
  min-inline-size: 0;
}

.request-card__subject {
  overflow-wrap: anywhere;
}
~~~

The 18rem value is a fictional card preference for this example. It is not a breakpoint or a universal minimum. Check actual labels, actions, supported browser behavior, and the project's spacing scale before adopting a similar rule.

## Deliberate Scrolling

If the request table has columns that must stay aligned, preserve the semantic table and put horizontal scrolling on a labelled, keyboard-reachable table region. Keep the surrounding page in its normal reading flow. Show an affordance that more columns are available, and do not use whole-page horizontal scrolling as a substitute for layout review.

## Review Note

This is a decision example only. No page, browser, keyboard, screen reader, or physical device was tested.
