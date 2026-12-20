# Component contracts and composition

## Make component inputs explicit

In Svelte 5, declare component inputs with $props() and give important inputs clear TypeScript types when the consumer uses TypeScript. Use defaults for optional values whose behavior is stable and visible. Avoid broad any types, implicit object conventions, and passing an entire application store when a component only needs a few values.

Use callback props for component actions, with names that communicate what happened, such as onselect or onsave. Keep callback payloads typed and narrow. Validate external values at runtime even when a TypeScript type describes the expected result.

For maintained Svelte 4 components and Svelte 5 legacy-mode components, export let declares props and createEventDispatcher can create component events. These are legacy component APIs. Svelte 5's ordinary callback props are direct function calls, not CustomEvent objects, so do not carry event-detail assumptions from one model into the other.

## Compose content deliberately

Svelte 5 snippets provide a typed way to pass reusable markup into a component. Use a named snippet when the component needs to render a caller-defined row, label, or empty state. Type snippet parameters with the Svelte Snippet type and document when the component invokes the snippet.

Legacy slot content remains relevant to existing components and migration work. Do not describe snippets as a required upgrade for a Svelte 4 project. Keep slot or snippet contracts small and avoid turning a component into an undocumented template engine.

## Keep state ownership visible

Treat props as parent-owned inputs. Do not mutate an object received from a parent as a hidden communication channel. Use a callback to request a change, or opt into two-way binding with $bindable when shared ownership is genuinely part of the component API.

Bindings such as bind:value are convenient for a small, well-defined form control. Do not make every prop bindable. Document the direction of data flow and ensure the parent remains the source of truth when it needs validation, permissions, or coordinated updates.

Use context for values owned by a component subtree, such as a form controller or a scoped service. Define a stable typed key and make missing-provider behavior explicit. Use a store or an application-selected state layer when state must cross unrelated component trees or integrate with external subscribers.

## Design the public API for consumers

Prefer native HTML attributes and elements where they already provide the needed behavior. Keep accessibility semantics in the component instead of requiring each caller to add a role, keyboard implementation, or hidden label. Avoid leaking internal state names as a permanent public API.

When forwarding attributes or event handlers, inspect which values are accepted and how they combine with component-owned handlers. Do not let a spread object silently override required accessibility, security, or state attributes.

For reusable lists, require stable item identities and document whether callers supply a rendering snippet. Expose only the callbacks, bindings, and slots or snippets that a real consumer needs.

## Related rules

- For state mutation and reactivity, see [Reactivity, runes, and stores](03-reactivity-runes-and-stores.md).
- For labels and keyboard contracts, see [Accessibility and interaction](05-accessibility-and-interaction.md).
