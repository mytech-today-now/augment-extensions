# Testing and maintenance

## Use the tools already configured

Read the consuming project's package scripts and lockfile before choosing a test command. If available, use the project's Svelte-aware type checker and compiler diagnostics, then run its build and tests. A normal TypeScript check may not type-check component markup unless the project configures Svelte support.

Component tests should cover the observable contract: accessible names, keyboard interaction, validation, loading and error states, callbacks, bindings, and stale or cancelled asynchronous results. Use the project's existing component testing library and DOM or browser environment. Do not add a testing framework just to adopt this module.

Test server rendering and hydration when the product uses them. Test authorization and server validation at the server boundary rather than trusting a component-only unit test. Use browser automation for flows where focus, native validation, or rendered behavior matters and the project already has a supported setup.

## Treat compiler warnings as actionable evidence

Run the Svelte compiler or configured check command after changing templates, props, event handlers, or accessibility markup. Resolve new errors and investigate warnings. Keep any narrowly suppressed warning documented with a focused regression check.

Debug reactive flows by identifying their state owner, dependencies, and cleanup path. Prefer a minimal component reproduction and the compiler's diagnostics over adding effects or subscriptions until a symptom disappears.

## Upgrade with a bounded migration

Before upgrading Svelte or its compiler, review the official migration guide, package peer ranges, changelog, and application-specific integration notes. Svelte 5 can run legacy components, but legacy $: reactivity and on:event syntax are not the rune model. Convert related components in small, tested changes and verify event ordering, bindings, callback payloads, snippets, lifecycle behavior, and stores.

Do not apply SvelteKit migration steps to a Svelte core project. If SvelteKit is in use, treat its routing, server APIs, adapters, and deployment changes as a separate framework compatibility review.

## Record what was actually checked

Use only commands present in the consumer project or tools already installed there. Capture the package versions and exact checks used when a new capability depends on a particular compiler or browser. Distinguish type checking, component tests, build output, server rendering, and manual assistive-technology checks.

## Related rules

- For version baselines, see [Project baselines and component boundaries](01-project-baselines-and-component-boundaries.md).
- For current official compiler and testing references, see [Sources](../sources.md).
