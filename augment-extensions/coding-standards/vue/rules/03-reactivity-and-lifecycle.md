# Reactivity and lifecycle

Use this rule when deriving values, observing changes, extracting stateful logic, or owning work that outlives one render.

## Choose the smallest reactive tool

- Use `ref()` for values and replaceable objects when clear ownership matters. Use `reactive()` when a stable object shape is more readable and consumers do not need to destructure it without `toRefs()`.
- Use `computed()` for values derived from reactive sources. Keep getters free of mutations, I/O, and DOM work.
- Use `watch()` when the source is known and an effect should run when it changes. Use `watchEffect()` when tracking all synchronous reactive reads is simpler and intentional.
- Keep a watcher narrow. Deeply watching a large object can add work and obscure which change triggers the effect. Watch the specific field or getter instead.
- Do not add watchers just to copy one reactive value into another. Derive it with `computed()` unless an independent writable state is required.

## Give effects an owner

Call composables synchronously from `setup()` or `<script setup>` so Vue can associate their watchers and lifecycle hooks with the owning component. Return refs in a plain object when callers may destructure them and still need reactivity.

Register cleanup for timers, listeners, subscriptions, observers, and requests. Use watcher cleanup to abort or invalidate work when a source changes. The callback `onCleanup` argument works with supported watcher APIs; `onWatcherCleanup()` is a Vue 3.5+ alternative and must be called synchronously before an `await`.

Put DOM-specific effects in `onMounted()` and remove them in `onUnmounted()` or the matching scope cleanup. Do not access `window`, `document`, or a mounted element during server rendering or module initialization.

## Avoid stale asynchronous writes

When an input can change while a request is pending, use an `AbortController` when the underlying operation accepts a signal and guard against stale completion when it does not. Set loading and error state for the current request only. Do not allow an older response to overwrite a newer result.

Preserve error context for diagnostics at the boundary. Show a safe user-facing message rather than a raw exception or response body.

## Verify lifecycle behavior

Test that derived values update, effects run for the intended source changes, pending work is cancelled or ignored, and cleanup occurs when a watcher stops or a component unmounts. Composables that register lifecycle hooks need a mounted test host or an equivalent project-supported component test.

## Example: cancel replaced watcher work

The third watcher callback argument registers cleanup for the current run and works without the newer `onWatcherCleanup()` API.

```ts
watch(() => props.query, (query, _previous, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  void loadResults(query, controller.signal)
}, { immediate: true })
```
