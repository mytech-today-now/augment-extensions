# Sources

Official Svelte, OWASP, and W3C sources checked on 2026-12-19. These references support the version-sensitive framework behavior and security and accessibility practices in this module. The consuming project's installed versions and configured tools remain authoritative.

## Svelte core and TypeScript

- [Svelte overview](https://svelte.dev/docs/svelte/overview): compiler-based UI framework scope and documentation map.
- [Svelte files](https://svelte.dev/docs/svelte/svelte-files): component file structure and compiler expectations.
- [TypeScript](https://svelte.dev/docs/svelte/typescript): TypeScript syntax and project type-checking guidance.
- [Basic markup](https://svelte.dev/docs/svelte/basic-markup): template expressions, DOM event attributes, bindings, and markup behavior.
- [$props](https://svelte.dev/docs/svelte/$props): Svelte 5 component props and defaults.
- [$bindable](https://svelte.dev/docs/svelte/$bindable): explicit two-way binding for component props.
- [Snippets](https://svelte.dev/docs/svelte/snippet): reusable template fragments, typed snippet contracts, and rendering.
- [Context](https://svelte.dev/docs/svelte/context): component-tree context APIs and ownership.
- [Stores](https://svelte.dev/docs/svelte/stores): store contracts and component auto-subscription.
- [Lifecycle hooks](https://svelte.dev/docs/svelte/lifecycle-hooks): Svelte component lifecycle hooks and cleanup.

## Reactivity and version transitions

- [What are runes?](https://svelte.dev/docs/svelte/what-are-runes): rune syntax and compiler role.
- [$state](https://svelte.dev/docs/svelte/$state): reactive state, deep proxies, raw state, and snapshots.
- [$derived](https://svelte.dev/docs/svelte/$derived): pure derived state, synchronous dependencies, and derived calculations.
- [$effect](https://svelte.dev/docs/svelte/$effect): effect timing, cleanup, and external synchronization.
- [Svelte 5 migration guide](https://svelte.dev/docs/svelte/v5-migration-guide): changes to props, events, snippets, and legacy compatibility.
- [Legacy reactive declarations](https://svelte.dev/docs/svelte/legacy-let): legacy reactive declarations in components.
- [Legacy event directives](https://svelte.dev/docs/svelte/legacy-on): legacy DOM and component event syntax.
- [Compiler warnings](https://svelte.dev/docs/svelte/compiler-warnings): compiler diagnostics, including accessibility warnings.

## Security, rendering, and optional SvelteKit

- [Raw HTML](https://svelte.dev/docs/svelte/@html): raw HTML rendering and the risk of cross-site scripting.
- [SvelteKit state management](https://svelte.dev/docs/kit/state-management): server request isolation and state ownership in SvelteKit.
- [SvelteKit loading data](https://svelte.dev/docs/kit/load): optional route data loading and server/client execution boundaries.
- [SvelteKit form actions](https://svelte.dev/docs/kit/form-actions): optional server form processing and progressive enhancement.
- [SvelteKit page options](https://svelte.dev/docs/kit/page-options): optional route-level rendering and prerendering behavior.
- [SvelteKit environment variables](https://svelte.dev/docs/kit/environment-variables): private and public environment values for SvelteKit 3.
- [SvelteKit server-only import diagnostic](https://svelte.dev/e/kit/server_only_import): allowed server-only import boundaries and safe data flow to the browser.
- [OWASP Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html): context-aware output handling and safe URL policy.
- [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html): server-side validation at trust boundaries.

## Accessibility and testing

- [W3C WAI: Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/): visible and programmatic form labels.
- [W3C WAI: Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/): validation and communicating errors.
- [W3C WAI-ARIA Authoring Practices: Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/): keyboard behavior and focus management.
- [WCAG 2.2: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html): motion that can cause vestibular disorders.
- [Svelte testing](https://svelte.dev/docs/svelte/testing): testing tools and component-test boundaries.
