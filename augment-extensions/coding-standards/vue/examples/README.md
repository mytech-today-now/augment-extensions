# Vue examples

These files demonstrate a component contract, a lifecycle-owned composable, and an accessible asynchronous form. They are complete source examples, not a runnable application. Augx displays them as static text and does not execute them.

## Baseline and dependencies

- Vue 3.3 or later for the SFC and Composition API syntax used here.
- TypeScript and a Vue-aware SFC compiler/type checker supported by the consuming project's pinned Vue toolchain.
- Browser `AbortController` and DOM types for the client-side asynchronous search flow.
- No Nuxt, Pinia, Vue Router, test framework, CSS library, live API, or example-specific runtime dependency is required.

The Vue and TypeScript versions are an example baseline only. Check the consumer's lockfile, package peer ranges, build configuration, and supported browsers. The search form receives a loader function from its parent. A real API adapter must validate untrusted response data at runtime before returning typed records.

## Files

- `SelectableList.vue` makes its item, model, event, and optional details-slot contract explicit.
- `use-search.ts` cancels replaced work, ignores stale completion, models idle/loading/empty/success/error states, and aborts active work when its owning Vue scope is disposed.
- `AccessibleSearchForm.vue` uses a labelled native form, minimum input validation, keyboard-operable controls, and visible asynchronous status and errors.

## Validation in a consuming project

Copy the examples into a Vue 3.3+ project whose installed `vue`, TypeScript, SFC compiler, and `vue-tsc` versions are compatible. Use the project's configured TypeScript settings, then run:

```sh
vue-tsc --noEmit -p tsconfig.json
```

Also run the project's configured build, lint, component tests, and browser checks. The exact test commands vary by project. No server or network call is made by these examples themselves. This repository has no installed Vue compiler, so it does not claim that these SFCs were compiled here.
