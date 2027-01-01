# Test Generation Rule Index

Use the rules in order when planning and drafting tests. Apply the consuming project's own architecture, test conventions, tools, commands, and policies throughout.

1. [Scope and coverage goals](01-scope-and-coverage-goals.md): identify what must be demonstrated and map requirements and risks to observable scenarios before writing tests.
2. [Unit tests](02-unit-tests.md): cover isolated behavior with meaningful assertions.
3. [Integration tests](03-integration-tests.md): cover important component boundaries and contracts.
4. [Property-based tests](04-property-based-tests.md): explore broad input domains when a useful invariant or relationship exists.
5. [Test data and isolation](05-test-data-and-isolation.md): make fixtures safe, independent, reproducible, and cleanly removed.
6. [Review and report](06-review-and-report.md): inspect completed tests, run applicable project checks, and report exactly what evidence shows.

## Quick Check

Before drafting, confirm that each acceptance criterion and material risk has at least one planned case or a recorded reason for its gap. Each case should state its scenario, test level, assertion or oracle, and expected result. Use the [coverage-goal rule](01-scope-and-coverage-goals.md) to create that map.

Select the least costly test that proves the behavior. Add a higher-level test when a lower-level test cannot establish an important boundary or contract. Do not require every test type for every change.

The [fictional example](../examples/fictional-text-normalization-plan.md) shows one possible matrix. It is illustrative, not a project requirement.

## Planning Shape

```text
requirement or risk -> observable behavior -> test level -> scenario
                    -> assertion or oracle -> expected result -> gap
```
