# Reactivity, runes, and stores

## Use the Svelte 5 model intentionally

Runes are compiler-recognized syntax used in Svelte components and rune-enabled .svelte.js or .svelte.ts files. They are not ordinary function calls that make any JavaScript file reactive.

Use $state for values that component logic and markup must observe. For arrays and simple objects it creates deep reactive proxies, so property assignment and array methods can trigger updates. Use $state.raw when deep proxy behavior is unnecessary and replacement is the intended update pattern. Keep state as narrow as the user interaction requires.

Use $derived or $derived.by for values computed from other state. Keep the computation free of side effects. Filtering, totals, labels, and validation summaries are derived values, not copies that must be synchronized with an effect.

## Reserve effects for external synchronization

Use $effect to synchronize a component with an external system that cannot be expressed as a derived value or a direct event handler. Examples include connecting an imperative chart to the DOM, or subscribing to a browser API whose lifetime follows reactive inputs. Return cleanup for listeners, timers, observers, or subscriptions, and avoid touching browser globals before the component runs in the browser.

Do not use an effect as the default place to copy one state variable into another, calculate display values, or handle a button click. Put user-triggered work in the event handler. Put pure calculations in $derived. This keeps the dependency and cleanup behavior visible and avoids state-update cycles.

## Keep legacy reactivity distinct

Svelte 4 uses assignment-based reactivity, including $: reactive declarations. Svelte 5 supports legacy-mode components for compatibility. In that model, use the project's existing export let, $:, and on:event conventions consistently.

Svelte 5 runes make reactive declarations explicit with $state, $derived, and $effect. Do not translate $: mechanically into $effect: a reactive calculation usually becomes $derived, while an effect is intended for external synchronization. Do not assume that a rune is supported by an older Svelte compiler.

## Keep stores interoperable without duplicating authority

Svelte stores remain supported and useful for shared subscriptions, external streams, and existing libraries. Components can auto-subscribe to a store with the $store syntax, and Svelte manages that subscription with the component lifecycle. Use the store contract and its subscribe, set, or update methods as designed.

Runes are the Svelte 5 component reactivity model; they do not make stores obsolete. Keep one authoritative source for each value. Avoid copying a store into $state and synchronizing both directions unless the boundary has an explicit lifecycle and consistency rule. For existing Svelte 4 code, preserve its store and subscription conventions unless a scoped migration is required.

## Related rules

- For props, bindings, snippets, and context ownership, see [Component contracts and composition](02-component-contracts-and-composition.md).
- For asynchronous effects and cleanup, see [State, lifecycle, and asynchronous flows](04-state-lifecycle-and-async-flows.md).
