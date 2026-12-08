# Dependency injection and lifecycle

Use this rule when creating services, configuring providers, connecting features, or cleaning up work tied to a component's lifetime.

## Choose provider scope deliberately

- Use application-level provisioning for stateless services or shared state that should have one application lifetime.
- Provide a service at a route or component when each route, feature, or component subtree needs an isolated instance. Understand that children inherit that provider while siblings and parents may not.
- Use route providers for route-scoped state and resolver dependencies when that scope matches navigation lifetime.
- Use injection tokens for configuration values, interface-shaped dependencies, or runtime choices. Keep the token and provider contract typed and owned by the feature or library that defines it.
- Avoid registering the same stateful service in root and component providers unless separate instances are intentional.

Why: Angular's hierarchical injectors define both visibility and instance lifetime. A provider in the wrong injector can create duplicate caches or state that disappears earlier than expected.

Verify by testing identity and isolation at the injector boundary that owns the service. Include navigation or component destruction when lifetime matters.

An application-scoped data service can make its lifetime explicit:

```ts
@Injectable({ providedIn: 'root' })
export class CatalogApi {
  private readonly http = inject(HttpClient);
}
```

## Keep service boundaries explicit

- Inject collaborators rather than constructing framework services manually. Prefer `inject()` in a supported injection context or constructor injection consistent with the project.
- Keep data access, caching, orchestration, and domain decisions out of large components when they have independent responsibilities or multiple consumers.
- Keep a service cohesive. Avoid an application-wide service that accumulates unrelated features, navigation behavior, and view formatting.
- Do not depend on service construction as an implicit event. Make actions explicit through methods, signals, or observables.
- Keep browser-only capabilities behind a narrow boundary if code may also run in SSR or non-browser tests.

`inject()` is valid only in an Angular injection context, such as a field initializer, constructor, or provider factory. Calling it in a regular method or after an asynchronous boundary fails at runtime. Keep DI access in a valid context or pass the dependency explicitly.

## Tie subscriptions and effects to their owner

- Prefer `AsyncPipe` or `toSignal` for template-facing observables when their ownership fits the view. They manage subscriptions with the owning view lifecycle.
- For imperative subscriptions, use the cleanup mechanism supported by the project's Angular version, such as `takeUntilDestroyed` or an explicit `DestroyRef` cleanup.
- Cancel timers, event listeners, observers, and third-party resources when their owner is destroyed. Do not assume that all observable sources complete automatically.
- Use lifecycle hooks only for work that depends on that lifecycle phase. Keep hooks small and safe to run according to Angular's documented lifecycle order.
- Clean up manually managed effects and subscriptions. An automatic cleanup context is safer than a detached process-wide effect.

Why: Component instances and their injected providers have different lifetimes. A subscription that outlives its view can update destroyed state, leak resources, or trigger unexpected work.

Verify destruction explicitly in tests for long-lived streams, listeners, timers, and manually managed effects. Check that destruction stops callbacks and releases owned resources.

For an imperative subscription, bind cleanup to the component's lifetime:

```ts
private readonly destroyRef = inject(DestroyRef);

ngOnInit(): void {
  const subscription = this.events.subscribe(event => this.handle(event));
  this.destroyRef.onDestroy(() => subscription.unsubscribe());
}
```
