# Project baselines and component boundaries

## Read the consumer project first

Before changing a Svelte component, identify the versions of Svelte, its compiler and adapter, TypeScript if used, the bundler or framework, and the supported browsers from the project's manifest, lockfile, configuration, and scripts. The compiler and tooling must agree about how .svelte files are transformed and checked. A plain JavaScript or TypeScript runner does not automatically compile Svelte templates.

Do not upgrade dependencies, replace build tools, change the application architecture, or introduce a new state, routing, styling, form, or testing package just because an example uses a capability. Use APIs supported by the consumer's declared range and follow its existing conventions.

## Keep Svelte concerns in their file boundary

A .svelte file defines one component with a script, markup, and optional styles. Keep the script responsible for component state and event logic, markup responsible for semantic structure and rendering, and styles scoped to the visual component when the project uses component styles. Move reusable domain logic into ordinary JavaScript or TypeScript modules when it does not depend on the Svelte compiler or component lifecycle.

Svelte 5 also supports rune-enabled .svelte.js and .svelte.ts modules when the configured compiler processes them. They are not ordinary TypeScript files that any tool can consume without Svelte-aware transformation. Check the project's compiler setup before placing runes in a shared module.

Keep components focused on one UI boundary. Split a component when it owns a distinct interaction, state lifecycle, or public contract. Avoid splitting solely to reduce line count when it obscures a simple flow. Keep domain types and validation rules independent of markup where practical.

## Separate framework and application scope

Svelte core provides component syntax, compiler behavior, rendering, reactivity, lifecycle APIs, context, and stores. SvelteKit adds routing, server and client load functions, form actions, adapters, and deployment conventions. Those features are optional integrations. A Svelte component library or client-rendered application does not have to use SvelteKit.

When a project does use SvelteKit, apply its route and server rules only to files that run in that application context. Do not import SvelteKit-only modules from a reusable component package unless that package explicitly targets SvelteKit.

## Keep compatibility explicit

The module does not impose a minimum consumer version. Its examples use Svelte 5 syntax. Existing Svelte 4 projects and Svelte 5 components in legacy mode may use export let, $: declarations, on:event, component events, and slots according to their configured version. These forms are not interchangeable with Svelte 5 runes and callback props.

When a feature crosses a version boundary, confirm it in the current official docs and migration guide, then either preserve the supported old form or make a deliberate migration with compiler, type-check, and behavior coverage. Do not rewrite all components during an unrelated feature change.

## Related rules

- For component inputs and composition, see [Component contracts and composition](02-component-contracts-and-composition.md).
- For syntax-model differences, see [Reactivity, runes, and stores](03-reactivity-runes-and-stores.md).
- For route-specific server behavior, see [Rendering, SSR, and performance](07-rendering-ssr-and-performance.md).
