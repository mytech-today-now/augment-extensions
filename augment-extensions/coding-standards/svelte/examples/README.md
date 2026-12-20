# Svelte examples

These files demonstrate a typed component contract, an explicit snippet composition API, and an accessible asynchronous search interaction. They are complete static source examples for inspection and adaptation, not a standalone application. Augx displays them as text and never executes them.

## Baseline and prerequisites

- Svelte 5 compiler support for runes, typed props, snippets, and current event attributes.
- TypeScript and DOM library types supported by the consuming project's chosen Svelte toolchain.
- A Svelte-aware compiler or editor integration that processes .svelte files.
- No SvelteKit, router, store library, CSS framework, test framework, or live service is required by these files.

These are example prerequisites, not a consumer version mandate. Check the project's lockfile, Svelte compiler settings, browser support, and scripts. The repository does not install a Svelte compiler, so it does not claim these examples compile here.

## Files

- QuantityField.svelte shows typed props, an accessible label, a native numeric input, and opt-in $bindable state.
- ResultList.svelte defines a typed item and caller-provided Snippet contract with keyed rendering.
- SearchPanel.svelte composes ResultList, uses $state and $derived, labels a native form, and demonstrates loading, empty, success, error, cancellation, and stale-result handling with local sample data.

The search sample does not contact a server. Its short delay and the query "error" demonstrate request lifecycle and feedback only. Replace the local loader with the consuming application's validated API adapter when adapting the example.

## Validation in a consuming project

Copy the files into a configured Svelte 5 project and import SearchPanel.svelte from that project. Run the project's configured Svelte-aware check, tests, and build. Common script names are shown only when the project defines them:

    npm run check
    npm test
    npm run build

If the project has an installed svelte-check executable but no wrapper script, use its documented command with that project's TypeScript configuration. Also run focused component or browser tests for accessible names, keyboard submission, cancellation, empty results, and error recovery. No command here downloads dependencies or calls a live service.
