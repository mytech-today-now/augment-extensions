# Project baselines and SFC boundaries

Use this rule before changing project configuration, creating a Vue feature, or reviewing a single-file component.

## Establish the project's actual baseline

- Read the lockfile and package scripts for the exact `vue`, TypeScript, SFC compiler, build, test, and lint versions already selected.
- Check the project's documented browser and runtime support, compiler options, aliases, CSS processing, and deployment mode before using syntax or browser APIs.
- For a library, check every declared peer range and test the oldest supported combination. For an application, follow its pinned dependency set and CI matrix.
- Do not infer the consumer's baseline from the latest online documentation, a global CLI, or a module example.
- Treat Nuxt, Pinia, Vue Router, VueUse, UI libraries, and build tools as optional. Recommend one only when the project has a concrete requirement and the tool fits its current stack.

Vue documentation is a moving reference. Verify availability from the exact project version before using newer compiler macros or APIs. For example, `toValue()` and typed slot declarations require Vue 3.3 or later; `defineModel()` requires Vue 3.4 or later; reactive destructuring of `defineProps()` and `onWatcherCleanup()` require Vue 3.5 or later. The examples avoid depending on the latter two APIs.

## Keep each SFC block focused

- Keep template markup declarative and concerned with rendering and event wiring. Move nontrivial transformations and request logic to named functions or composables.
- Keep `<script setup>` or `setup()` focused on component state, contracts, and composition. Keep styles scoped only when the component's visual rules truly belong to it.
- Use one component per SFC. Extract a child when it has an independent contract, meaningful reuse, or a distinct rendering responsibility, not to satisfy an arbitrary line limit.
- Keep names, file placement, imports, and public exports consistent with the surrounding repository. Avoid creating wrapper directories that add no ownership boundary.
- Put stable keys on repeated stateful elements. Use a domain identifier, not an array index, when entries can be inserted, deleted, or reordered.

## Respect the codebase's API style

Composition API with `<script setup>` is a concise choice for new Vue 3 components where the project supports it. Options API remains valid and may be the clearer choice in an established codebase. Do not migrate a component solely to make it match an example.

Treat an SFC as source input to the project's compiler, not as a browser-native file. Run the configured Vue-aware type check and build when changing compiler macros, template expressions, transforms, or SFC options. Plain `tsc` does not type-check Vue templates unless the project has configured Vue-aware tooling.

## Verify a boundary change

Trace data from its source to the component that owns it and then to the template. Confirm compiler, type-check, lint, and test commands are the ones configured by the project. For SSR projects, also verify server and client builds where the change affects both.

## Example: record the consumer's baseline

The placeholders below stand for values read from one consumer's package manifest and lockfile. They are not version requirements for every project.

```json
{
  "dependencies": { "vue": "<locked version>" },
  "devDependencies": {
    "typescript": "<locked version>",
    "@vue/compiler-sfc": "<locked version>"
  }
}
```
