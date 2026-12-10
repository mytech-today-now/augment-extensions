# Sources

Official Vue and W3C sources checked on 2026-12-10. These links support the described API behavior and practice. Check the consuming project's pinned Vue and toolchain versions before applying version-sensitive guidance.

## Vue core and TypeScript

- [Single-File Components](https://vuejs.org/guide/scaling-up/sfc.html): SFC block structure and build-tool requirement.
- [TypeScript Overview](https://vuejs.org/guide/typescript/overview.html): TypeScript configuration and Vue-aware type checking.
- [TypeScript with Composition API](https://vuejs.org/guide/typescript/composition-api.html): typed props, emits, slots, and reactive values.
- [Props](https://vuejs.org/guide/components/props.html): one-way props, runtime declarations, and version-specific destructuring behavior.
- [Component Events](https://vuejs.org/guide/components/events.html): declaring and handling component events.
- [Slots](https://vuejs.org/guide/components/slots.html): named and scoped slot contracts.
- [Component `v-model`](https://vuejs.org/guide/components/v-model.html): model props and update events, including version-specific macros.
- [Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html): refs, reactive objects, and template unwrapping.
- [Computed Properties](https://vuejs.org/guide/essentials/computed.html): derived state and computed values.
- [Watchers](https://vuejs.org/guide/essentials/watchers.html): side effects, cleanup, cancellation, and version notes for `onWatcherCleanup()`.
- [Composables](https://vuejs.org/guide/reusability/composables.html): stateful logic reuse, lifecycle ownership, and SSR-safe side effects.
- [Form Input Bindings](https://vuejs.org/guide/essentials/forms.html): native form controls and model bindings.
- [State Management](https://vuejs.org/guide/scaling-up/state-management.html): state ownership and optional state-management approaches.
- [Routing](https://vuejs.org/guide/scaling-up/routing.html): routing as an application-level concern.
- [Tooling](https://vuejs.org/guide/scaling-up/tooling.html): Vue-aware editor and project tooling.

## Security, performance, rendering, and tests

- [Security](https://vuejs.org/guide/best-practices/security.html): trusted templates, escaping, HTML and URL risks, and SSR concerns.
- [Performance](https://vuejs.org/guide/best-practices/performance.html): measure and target rendering or bundle costs.
- [Server-Side Rendering](https://vuejs.org/guide/scaling-up/ssr.html): per-request state, browser-only effects, and hydration mismatch behavior.
- [Testing](https://vuejs.org/guide/scaling-up/testing.html): component, composable, and application test boundaries.

## Accessibility

- [W3C WAI: Labeling Controls](https://www.w3.org/WAI/tutorials/forms/labels/): visible labels and programmatic control relationships.
- [W3C WAI: Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/): input validation and communicating errors.
- [W3C WAI: Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/): introductory keyboard, focus, form, and error checks. These checks are not a full conformance evaluation.
