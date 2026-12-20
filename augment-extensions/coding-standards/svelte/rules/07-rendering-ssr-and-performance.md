# Rendering, SSR, and performance

## Keep browser-only work out of server initialization

If the consumer performs server-side rendering or prerendering, component initialization may run without window, document, storage, or other browser globals. Do not read those globals at module scope or during server rendering. Create browser resources after mount and clean them up with the owning component.

Effects do not run during server-side rendering. Do not make required initial content depend on an effect. Render deterministic data first and use client-only behavior for progressive enhancement.

## Keep each server request isolated

In an SSR application, avoid writing user-specific data to a mutable module singleton that can be shared by concurrent requests. Pass request-specific values through the framework's request, load, component, or context mechanisms. In SvelteKit, follow its state-management guidance for server and client execution.

Only serialize data the client is allowed to see. Preserve validation at the server boundary even when a client component already has a typed model.

## Make hydration deterministic

The server-rendered HTML and the client's initial render need compatible output. Avoid generating random IDs, reading the current time, locale, or browser storage differently on the server and client during initial rendering. Pass stable values from the server or perform browser-specific updates after mount.

When a hydration mismatch occurs, identify the differing inputs and render paths. Do not silence the symptom with a broad client-only setting without confirming the SEO, accessibility, and rendering consequences.

## Keep SvelteKit optional

SvelteKit route files, load functions, form actions, page options, adapters, and deployment settings apply only when the consuming project uses SvelteKit. Use the project's official version-specific documentation for those integration points. Do not require client-side rendering or disable SSR to work around a browser-only dependency without assessing the route and application impact.

## Measure before optimizing

The Svelte compiler and fine-grained reactivity do not remove the need to measure. Profile user-visible rendering, data volume, network cost, and bundle size with the consumer's configured tools. Use keyed each blocks for stable repeated items, avoid unnecessary derived work for large data, and virtualize only when measurement shows the DOM volume is a real cost.

Do not add memoization or move state to a global store as a speculative optimization. Compare behavior and performance with representative data and supported devices.

## Related rules

- For state ownership and lifecycle, see [State, lifecycle, and asynchronous flows](04-state-lifecycle-and-async-flows.md).
- For output and secret boundaries, see [Security boundaries](06-security-boundaries.md).
