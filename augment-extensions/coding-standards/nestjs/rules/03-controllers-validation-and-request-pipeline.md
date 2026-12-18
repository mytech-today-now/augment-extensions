# Controllers, Validation, and the Request Pipeline

Treat each Nest route as an explicit boundary between untrusted transport input and application behavior. Use the part of the Nest request lifecycle that matches the job instead of collecting unrelated behavior in a global interceptor or middleware.

## Define controller contracts

Keep controllers small. Bind routes, read validated parameters, call an application provider, and return a documented response. Put authorization policy and business invariants in the appropriate guard or provider, not in a route's incidental branching. Avoid injecting the raw platform response object unless the route intentionally takes ownership of the response lifecycle.

Use concrete DTO classes when a runtime pipe needs reflected class metadata. TypeScript interfaces, generics, and type-only imports are erased and cannot serve as runtime validation schemas. Keep request DTOs separate from persistence models and response DTOs so adding an internal field does not silently expand the public API.

## Validate at ingress

Use the validation approach already supported by the project. Nest's `ValidationPipe` can use class-based rules with `class-validator`; current Nest documentation also describes a Standard Schema pipe for compatible schema libraries. The latter is version-sensitive. These libraries are optional choices, not module dependencies.

Decide and test whether unknown fields are rejected or stripped. Enable transformation only when the selected validators and DTO types define the intended conversions. Path and query values arrive as strings; use explicit parsers or validated DTOs for numeric, boolean, enum, and identifier values. A TypeScript annotation alone does not validate a request.

For updates, distinguish an omitted property from `null` when that distinction affects state. Some optional validation decorators skip both. Test missing, null, malformed, boundary, and unknown fields. Validate nested structures with the required runtime type metadata or schema. Avoid coercions that make malformed inputs appear valid.

Input validation is not authorization or a business invariant. A DTO can prove that a quantity is a positive integer; an application provider must still check inventory, ownership, and transition rules using trusted state.

## Assign pipeline responsibilities

Nest's HTTP request flow proceeds through middleware, guards, interceptors, pipes, and the route handler, with interceptors wrapping the return path. Uncaught failures pass to the exception layer. Global, controller, and route bindings have ordering rules documented by Nest, so verify the precise order when behavior depends on multiple bindings.

| Component | Use it for | Do not use it as |
| --- | --- | --- |
| Middleware | Adapter-level work before a route is selected, such as low-level request decoration | Route authorization or DTO validation |
| Guard | Decide whether the current execution context may invoke a handler | Parsing or transforming every request field |
| Interceptor | Cross-cutting work around handler execution, such as tracing or deliberate response mapping | A substitute for input validation or access policy |
| Pipe | Validate or transform a handler argument before invocation | Business workflow orchestration |
| Exception filter | Map an uncaught exception to the appropriate transport response | A handler for arbitrary work that fails outside the request chain |

Use global bindings for behavior that truly applies to the entire application. Prefer module provider tokens such as `APP_GUARD` or `APP_PIPE` when the global component needs dependency injection. Route-level bindings make a policy local and visible. Keep adapters in mind: middleware signatures and raw request/response types may differ across Express, Fastify, and other supported platforms.

## Make authentication and authorization explicit

Authentication establishes a principal. Authorization decides whether that principal can perform this operation on this resource. Implement those checks with the application's chosen strategy and Nest guards or equivalent documented integration. Do not assume that a decoded token proves ownership, current account state, or permission for a particular record.

Test unauthenticated and forbidden requests separately, including resource identifiers supplied in a route. Keep public routes explicit and verify that a global guard does not accidentally make an intended private route public. Treat WebSocket, GraphQL, and microservice execution contexts according to their own authentication boundary rather than assuming HTTP request fields exist.
