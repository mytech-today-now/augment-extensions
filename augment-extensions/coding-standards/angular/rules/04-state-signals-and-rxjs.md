# State, signals, and RxJS

Use this rule when storing UI state, combining user input with asynchronous work, or bridging observables and signals.

## Give each value one owner

- Decide whether state belongs to a component, route, feature service, form model, or server. Keep the authoritative writable value at that owner.
- Use signals for synchronous state that Angular templates or computed values read. Expose read-only signals when consumers should observe but not write.
- Use RxJS for asynchronous streams, event composition, time operators, cancellation, and APIs that already return observables.
- Avoid parallel writable copies of the same value in a signal, form, service cache, and component field. If a cache is intentional, define invalidation and freshness rules.
- Use immutable updates for objects and collections stored in signals. Mutating an existing object or `Set` without writing a new reference may not notify consumers.

Why: Two sources of truth drift when they receive different updates or have different lifetimes. A single owner makes update and persistence rules visible.

## Derive state instead of synchronizing it

- Use `computed` for values that are fully derived from signals. Keep the calculation pure and avoid reading unrelated state as a hidden dependency.
- Use RxJS operators to derive observable state. Avoid subscribing only to copy each emitted value into a second observable or signal with no added lifecycle or presentation value.
- Use an effect for an external side effect that responds to state, such as writing to browser storage behind a browser-only boundary. Do not use effects to keep two signals synchronized or to derive values.
- Model loading, success, empty, and error outcomes explicitly when the view needs to distinguish them.

Common failures include copying inputs into local writable state without defining synchronization, feeding effect writes back into the same dependency graph, and hiding failed requests as empty success values.

Verify that each derived value has one definition and that tests cover its source changes, including empty and error cases.

Use a computed value instead of writing a second synchronized state variable:

```ts
readonly quantity = signal(1);
readonly unitPrice = signal(12);
readonly total = computed(() => this.quantity() * this.unitPrice());
```

## Bridge APIs with clear ownership

- Use `toSignal` when a component or service needs a stable signal view of an observable. Create it once in the owning injection context, provide an initial value when consumers require one, and do not call it repeatedly from a getter.
- Use `toObservable` when an API expects a stream derived from signal state. Keep the bridge near the boundary and avoid storing another writable copy.
- Understand how the bridge uses its injector and lifetime. Configure cleanup only when its default ownership is not the intended one.
- Preserve error semantics. A signal created from a failing observable may surface an error when read; map the failure into an explicit state when the UI needs to render it.

Version note: The examples assume the supported Angular 21 baseline. Check the project's Angular and RxJS versions before using interoperation APIs in older applications.

## Make cancellation and concurrency visible

- Use `switchMap` when a newer input makes prior read work obsolete, such as typeahead search. Unsubscribing from an in-flight `HttpClient` observable aborts that request.
- Use `concatMap` when operations must run in order, `mergeMap` when concurrent independent work is safe, and `exhaustMap` when repeated triggers should be ignored until one operation finishes.
- Do not use `switchMap` for a write that must complete or must not be replaced. Choose the operator based on the effect and server contract.
- Add debounce and distinctness where they fit user experience and server capacity. Do not add arbitrary delays to compensate for unclear state.

Verify with deterministic observable tests that stale results cannot replace newer state and that write operations follow the intended concurrency policy.
