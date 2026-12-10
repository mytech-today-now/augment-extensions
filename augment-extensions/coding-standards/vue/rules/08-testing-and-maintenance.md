# Testing and maintenance

Use this rule when selecting checks for a Vue change, debugging an SFC, or planning a dependency or framework upgrade.

## Test user-visible behavior

- Test component output, emitted events, form validation, asynchronous success and failure, empty state, and keyboard interaction that matter to the feature.
- Use the project's configured Vue-aware test environment. Keep each test focused on behavior rather than private component implementation details.
- Test composables that depend on lifecycle hooks within a mounted host component or an equivalent test utility provided by the project.
- Use representative data, including malformed external data and empty responses. Mock network boundaries and keep tests independent of live services.
- For SSR or hydration code, test the server and client path when the change affects both.

## Use the project's tooling

Inspect the package scripts and lockfile before adding or replacing tools. A Vue SFC needs a Vue-aware compiler for its template and script blocks. Run the project's `vue-tsc`, build, lint, and test commands when they are configured; plain TypeScript checking alone may not inspect template expressions.

Use Vue Devtools or framework diagnostics when they are already part of the workflow. Keep source maps and compiler diagnostics available in development where the project supports them.

## Upgrade with evidence

Check the exact compatibility of Vue, TypeScript, the SFC compiler, build plugins, test utilities, and any optional ecosystem libraries as a set. Read migration guides and release notes for the specific target version. Make upgrades in a reviewable change, inspect generated migrations, and run the project's complete relevant checks.

Do not add a dependency to follow a style recommendation. Adopt a library only when it solves a concrete current problem, has an acceptable maintenance and security posture, and fits the application's support matrix.

## Example: test an observable contract

When the project already uses Vue Test Utils, assert user-visible behavior and emitted data rather than private component state.

```ts
await wrapper.get('button[type="submit"]').trigger('click')
expect(wrapper.emitted('submit')).toEqual([[{ query: 'vue' }]])
```
