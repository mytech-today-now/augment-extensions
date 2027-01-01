# Integration Tests

Use integration tests when correct behavior depends on two or more components working together or on a boundary contract that an isolated unit test cannot establish.

## Name the Boundary

1. Identify which components or systems participate, such as an API adapter, storage layer, message consumer, filesystem, configuration loader, or dependency interface.
2. State which dependencies are real and which are substituted.
3. Choose the narrowest integration that establishes the behavior and can run safely under project conventions.

Cover a representative success case and material failure paths. Consider invalid or missing data, rejected operations, dependency errors, serialization, persistence, and recovery when they are relevant to the changed behavior. Assert the contract visible at the boundary, not private details of the components.

```text
boundary: request adapter -> service -> disposable storage
success: accepted request is stored and returned using the public shape
failure: rejected request has the documented status and error contract
substitution: name any dependency replaced by a fake or simulator
```

## Keep Evidence Proportionate

Do not repeat unit cases at an integration level unless the interaction creates a separate risk. Use a real dependency or disposable service when project policy and available infrastructure support safe evidence. If a mock, fake, simulator, or fixture replaces a production boundary, state the substitution and do not claim evidence about behavior it did not exercise.

Map each case to its requirement and expected result in the [coverage matrix](01-scope-and-coverage-goals.md). For isolated logic within the boundary, see [unit tests](02-unit-tests.md). For cases generated across an input domain, see [property-based tests](04-property-based-tests.md).
