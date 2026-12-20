# State, lifecycle, and asynchronous flows

## Put state at the narrowest owner

Keep state local to the component that owns the interaction. Lift it to a parent when siblings need coordinated updates. Use context for a scoped component subtree and the project's chosen store or state library for app-wide or externally subscribed state. Avoid mutable module-level UI state when requests or users must remain isolated.

Keep server data, draft form input, derived presentation, and request status distinct. Model multi-step asynchronous work with an explicit state such as idle, loading, success, and error. Use $derived for labels or summaries calculated from that state instead of keeping duplicate strings in sync.

## Give resources an owner and cleanup path

Subscriptions, timers, DOM listeners, observers, and imperative widgets need cleanup at the boundary that created them. Use $effect cleanup for a reactive external integration. Use Svelte lifecycle APIs such as onMount and onDestroy when setup or teardown belongs to the component lifetime. Keep lifecycle hooks at component initialization as required by the API.

An onMount callback runs only in the browser. Do not use it to hide a server-rendering bug when the component can be designed without a browser global during initialization. For browser-only work, create the resource after mount and return its cleanup.

## Make asynchronous work race-safe

Start request work from an explicit event handler or the framework-specific data API selected by the consuming project. Pass an AbortSignal when the underlying operation supports cancellation. Abort replaced work when appropriate and abort component-owned work during teardown.

Cancellation alone is not always enough. Track a request generation or compare the active controller before applying a result so an older response cannot overwrite a newer search. Treat abort as normal control flow, but surface real failures with a useful recovery path. Never show raw server exceptions or response bodies as trusted markup.

## Treat forms as user-facing workflows

Prefer native form, label, input, button, and browser validation semantics. Keep the input value, validation result, submission status, and returned data explicit. Disable or otherwise guard duplicate submissions while a request is active, and preserve entered values when a recoverable error occurs.

Client validation gives quick feedback but does not establish trust. Validate and authorize submitted data again at the server or API boundary. For server-backed forms, follow the application's chosen framework and its security model. SvelteKit form actions are optional and are not a Svelte core requirement.

Always design loading, empty, success, and error states. Make status changes available to assistive technology, explain how to recover from an error, and keep focus predictable after validation or a dialog transition.

## Related rules

- For pure derivation and external synchronization, see [Reactivity, runes, and stores](03-reactivity-runes-and-stores.md).
- For semantic form structure and focus, see [Accessibility and interaction](05-accessibility-and-interaction.md).
- For trust boundaries and server-rendered output, see [Security boundaries](06-security-boundaries.md).
