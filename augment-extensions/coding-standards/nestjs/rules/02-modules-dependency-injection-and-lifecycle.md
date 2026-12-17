# Modules, Dependency Injection, and Lifecycle

Nest uses a module graph to construct providers and make exported providers visible to importing modules. Keep that graph explicit, small, and aligned with ownership.

## Provider ownership and exports

- Register a provider in the module that owns its behavior and dependencies.
- Put an imported module in `imports` when its exported provider is needed. Do not put a provider class in `imports`.
- Export only providers that are part of the module's intended public interface.
- Import a shared owner module instead of listing the same provider again in several modules. Duplicate registration creates separate instances and can split state or resources.
- Keep controllers in the module that owns their routes. A controller is a transport adapter, not a service locator for other modules.

Prefer constructor injection. Use the narrowest useful dependency so a provider's responsibilities are visible in its constructor. Avoid resolving dependencies manually except at a deliberate framework boundary.

## Choose runtime injection tokens

TypeScript interfaces and type aliases disappear at runtime. If an abstraction is an interface, bind an explicit class, string, or `Symbol` token and inject that token with `@Inject()`. Put a shared token in a direct-import file rather than a barrel that can create import cycles.

```ts
import { Inject, Injectable } from '@nestjs/common';

interface Order {
  id: string;
}

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderRepository {
  findById(id: string): Promise<Order | undefined>;
}

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly orders: OrderRepository,
  ) {}
}
```

Use an abstract class as both contract and token only when runtime inheritance is intended. Keep token identity consistent by importing the same exported symbol wherever it is registered and injected. Do not use `import type` for a class that Nest needs as a runtime injection token or for a DTO class consumed by runtime validation.

Use `useClass`, `useValue`, `useFactory`, or `useExisting` when the dependency boundary needs substitution, configuration, or shared identity. Keep factory dependencies declared through the provider definition so Nest can resolve them and tests can replace them.

## Select provider scope deliberately

The default provider scope is application-wide singleton. This is usually correct for stateless services and shared clients. Store request data in method arguments, not mutable fields on a singleton provider.

Use request scope only when an instance truly must be isolated for one request, such as request-local state that cannot be represented by an explicit argument or an established request-context mechanism. Request scope can propagate through dependent providers and adds work to request creation. Measure the effect and test how it behaves in the actual application context. Transient scope is for providers that require a new instance per consumer, not a general isolation switch.

## Avoid routine cycles

Break cycles by moving shared behavior behind a third provider, inverting one dependency to an interface token, or communicating through an application event where synchronous ownership is not needed. Also check for accidental TypeScript import cycles caused by barrel files.

If a genuine provider or module cycle remains, Nest documents `forwardRef()` on both sides of the relationship. Provider construction order is indeterminate, and request-scoped cycles can resolve with undefined dependencies. Do not make a design depend on which constructor happens first. Consider `ModuleRef` only for a documented late lookup boundary, not to conceal ordinary dependency structure.

## Use dynamic and global modules for a clear reason

A dynamic module is useful when an integration's provider graph or options are supplied by the importing application. Prefer the documented `register`, `forRoot`, or asynchronous variant supported by the installed package. Keep reusable modules responsible for their own defaults and document which configuration they require.

Global modules are appropriate for a narrow, stable foundation such as a shared configuration or telemetry provider when repeated explicit imports add no useful boundary. Import one global module once, and still export its public providers. Avoid making feature modules global merely to shorten `imports` arrays.

## Use lifecycle hooks for owned resources

Use Nest lifecycle hooks for initialization and cleanup that belong to a provider, such as closing a client created by that provider. Hooks are called only at the lifecycle points Nest documents. Shutdown signal hooks require application opt-in. Initialization that must succeed before listening should be awaited and should fail startup clearly when required resources are unavailable.

Do not create background work from a constructor. Define who starts, observes, stops, and reports failures for long-running work. A Nest hook does not replace the consuming platform's process supervision or its documented signal behavior.
