# Execution Limits and Security

Treat every GraphQL document, variable, alias, fragment, and batch as untrusted input. GraphQL validation proves that an operation is valid for the schema; it does not prove that the operation is cheap or authorized.

## Apply demand controls before expensive work

Use controls that match the server's actual parse, validation, planning, and resolver execution pipeline. Depending on that pipeline, enforce document bytes, parse time, validation work, operation count, depth, breadth, list size, total estimated cost, resolver time, concurrency, and response size.

- Depth limits help with recursive paths but do not bound wide documents or repeated aliases.
- Count fields and aliases after fragment expansion or account for their expansion in the cost model. A fragment can be reused many times.
- Weight expensive fields and multiply nested-list cost by the maximum page size or another conservative bound.
- Rate-limit by an authenticated principal or tenant where possible, and use a safe unauthenticated policy before identity is known.
- Set request deadlines and propagate cancellation. A client disconnect does not automatically cancel database or downstream work in every server.
- Bound HTTP body, variable, list, and subscription event sizes at the applicable layers.

Depth alone is not a query-complexity policy. Complexity estimates are approximations and should be checked against representative resolver behavior and production-safe telemetry.

## Choose persisted operations and introspection policy deliberately

Persisted or allowlisted operations can reduce arbitrary-document exposure and improve cacheability. They require a registration, deployment, rollback, and client-compatibility process. They do not replace authorization, variable validation, resource limits, or safe resolver design.

Introspection is part of GraphQL tooling and is useful for IDEs, code generation, and schema review. Decide whether it is available in each environment based on operational and information-disclosure needs. Disabling it does not prevent schema inference and should not be treated as a substitute for authentication, authorization, or query controls.

If HTTP GET is enabled, apply the selected GraphQL over HTTP specification and the application's cache and CSRF policy. Never route a state-changing mutation through a safe or cacheable GET path.

## Test adversarial operation shapes

Include deep nested lists, many top-level fields, repeated aliases, repeated fragments, large variables, high page sizes, expensive sort/filter combinations, and batched operations if batching is supported. Confirm rejection or throttling occurs at the intended stage and does not leave a partially committed side effect.
