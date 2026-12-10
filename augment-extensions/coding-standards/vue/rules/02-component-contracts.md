# Component contracts

Use this rule when creating a reusable component, changing parent-child communication, or supporting a public component API.

## Keep inputs and outputs explicit

- Treat props as parent-owned inputs. Do not mutate an object or array prop in place to communicate a change back to its owner.
- Declare the events a component emits. Use event names that describe completed user intent or a clear state transition.
- Define the value and update event for a component `v-model` contract. Use a named model only when the component has distinct independently controlled values.
- Use slots for caller-owned content or deliberate layout extension. Document the slot's purpose and any values it exposes.
- Keep component attributes and event fallthrough intentional. Declare emitted events so listeners have an unambiguous component contract.

For `<script setup>`, typed `defineProps` and `defineEmits` declarations provide compile-time assistance. They do not validate JSON, URL parameters, browser storage, or another runtime boundary after TypeScript is erased. Parse and validate external data at the boundary before passing it into a component.

## Keep the surface small

- Add a prop when a parent needs to configure a stable behavior or value. Prefer a clear default when the component can operate without it.
- Avoid Boolean prop combinations that permit contradictory states. Prefer a discriminated value or separate components when states have different contracts.
- Emit a value needed by the parent instead of reaching into parent state or mutating shared objects.
- Expose only the methods or elements a caller genuinely needs. A component instance is not a general service locator.
- Preserve existing public APIs unless there is a reviewed migration path. For a published component library, test compatibility against its supported Vue and TypeScript ranges.

## Choose Composition and Options APIs deliberately

Composition API is useful for grouping related stateful logic and extracting composables. Options API can keep instance data, computed values, methods, and lifecycle hooks visible in one place. Use the style already established by the application when it remains clear.

Do not mix APIs arbitrarily within one component. When composing a feature from a different API style, define one clear boundary and pass values through documented props, events, or setup bindings.

## Slots and fallthrough attributes

- Use named slots when a component has more than one distinct content area.
- Use scoped slot values only when the caller needs component-owned data to render that area.
- Preserve consumer-provided attributes and classes where appropriate. If a component has multiple root elements or custom event handling, test where attributes and listeners land.
- Avoid using slots as hidden state channels or implicit event systems.

## Verify the contract

Test the rendered result, event payloads, disabled states, defaults, and boundary validation. A type-only compile does not prove that a component emits the right value or renders a safe state.

## Example: declare a typed component contract

This `<script setup>` example uses typed emits available in the Vue 3.3 example baseline.

```vue
<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function updateValue(value: string): void {
  emit('update:modelValue', value)
}
</script>
```
