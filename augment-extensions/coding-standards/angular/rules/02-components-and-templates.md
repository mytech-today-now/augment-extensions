# Components and templates

Use this rule when designing component APIs, moving logic between TypeScript and HTML, or reviewing directives and pipes.

## Keep components focused

- Give a component one visible responsibility and a clear public contract. Split a component when it coordinates unrelated features, owns too many independent states, or becomes hard to test as a unit.
- Keep presentation decisions in the component and template. Put reusable business rules and data operations in a service or feature model when they have callers beyond one view or require an independent test boundary.
- Keep template expressions short, deterministic, and cheap. Move multi-step transformations into a computed value, pure function, or pipe with a clear use case.
- Avoid state changes, HTTP calls, navigation, or DOM mutation in template expressions, getters, and lifecycle hooks that may run repeatedly.

Why: Angular may reevaluate bindings during rendering. Hidden work or mutation makes rendering order observable and makes change detection harder to reason about.

Verify by checking that repeated evaluation of a template expression has no side effects and does not perform expensive work.

For a new component on the supported example baseline, keep the required input read-only and let the parent own its value:

```ts
import { Component, input } from '@angular/core';

@Component({ selector: 'app-title', template: '<h1>{{ title() }}</h1>' })
export class TitleComponent {
  readonly title = input.required<string>();
}
```

## Treat component inputs and outputs as APIs

- Declare the smallest input surface the view needs. Use required inputs when the component cannot work without the value, and choose signal inputs for new code when supported by the project's version.
- Treat input values as parent-owned. Derive view state with `computed` rather than mutating an input or copying it into a second writable value without a synchronization contract.
- Use outputs for intent and events. Emit an action such as `saved` or `selectionChanged` rather than exposing internal service methods or mutable implementation details.
- Keep input transforms pure and predictable. Use aliases only when they improve a stable public API or preserve compatibility.
- Retain decorator-based `@Input` and `@Output` where the project contract or supported version requires them. Do not rewrite a stable API without a migration plan.

Why: A component boundary is an API boundary. Clear ownership prevents two-way state drift and keeps the component replaceable.

Verify public inputs with template type checking and test that outputs represent user intent rather than incidental implementation steps.

## Use directives and pipes for reusable template behavior

- Use a directive when the same DOM behavior or interaction belongs on multiple host elements. Keep the directive's host effects and required inputs explicit.
- Use a pure pipe for a reusable, deterministic display transformation. Use an impure pipe only with evidence that its repeated work is bounded and needed.
- Prefer built-in template control flow such as `@if`, `@for`, and `@switch` when supported by the project's Angular baseline. Provide stable tracking for repeated lists using an identity that remains unique across refreshes.
- Keep conditional, repeated, and accessibility structure readable. Extract a child component when it clarifies ownership, reuse, or testing, not simply to shorten a template.

Common failures include tracking a list by its changing index when items can be reordered, using a pipe as a data-fetching layer, and hiding important interaction behavior in broad directives.

Verify add, remove, reorder, empty, and loading states in component tests. Inspect the rendered DOM to confirm semantic elements and stable focus behavior.

## Use Angular rendering APIs before direct DOM access

Prefer template bindings, host bindings, Angular CDK APIs when already present, and framework-supported rendering mechanisms. Direct element access is a boundary for legitimate integration needs, such as a focused third-party widget. Keep such access narrow, lifecycle-aware, and tested in the environments where it runs.

Direct DOM mutation can bypass binding safety, break server rendering, and produce hydration mismatches. Do not use `innerHTML` or `outerHTML` to update Angular-owned content. See [Security and DOM Boundaries](07-security-and-dom-boundaries.md) and [Testing, Performance, and Rendering](08-testing-performance-and-rendering.md).
