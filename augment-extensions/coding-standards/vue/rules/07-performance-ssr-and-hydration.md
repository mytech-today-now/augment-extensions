# Performance, SSR, and hydration

Use this rule when rendering large or frequently updated views, introducing server rendering, or investigating a measured performance problem.

## Measure before optimizing

- Establish the affected user interaction and measure it with the project's profiler or browser tools before adding caching or rendering complexity.
- Keep computed values focused and templates free of avoidable expensive transformations. Move repeated work to a computed value or a memoized boundary only when measurements show value.
- Use stable keys for repeated components so Vue can preserve the intended identity across updates.
- Consider pagination or virtualization for genuinely large collections. Preserve keyboard access, focus, and accessible item context when rendering only part of a collection.
- Avoid deep watchers and broad reactive objects when a smaller tracked source expresses the requirement.

## Make SSR a deliberate architecture choice

SSR, static generation, and hydration are deployment choices, not Vue core requirements. Use the project's existing framework and build pipeline. Nuxt is one optional framework for SSR and application routing; a small client application does not need it by default.

In SSR code, put DOM-only work in client lifecycle hooks. Create application, router, and user-specific store state per request. Do not share user data through module-scope reactive singletons.

## Keep server and client output compatible

Render deterministic markup on the server and during initial client hydration. Avoid time-zone, random, locale, or browser-only values that cause the first client render to differ unless the project has a deliberate client-only boundary.

Use valid HTML nesting. Investigate hydration warnings instead of suppressing them as a general fix. Test the actual server render and hydration path when a change affects both environments.

## Verify the performance claim

Record the relevant baseline and compare the same interaction after a change. Check bundle, render, and hydration costs only when they are relevant to the measured issue. Avoid adding a caching layer, memoization, or SSR requirement without an observed need.

## Example: create state per server request

For an SSR application, call a factory for each request instead of sharing user-specific mutable state through a module singleton.

```ts
import { reactive } from 'vue'

export function createRequestState() {
  return reactive({ currentUser: null as { id: string } | null })
}
```
