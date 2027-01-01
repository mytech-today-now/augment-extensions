# Property-Based Tests

Use property-based testing when a behavior has a meaningful invariant or relationship that should hold for a broad set of generated inputs. It complements example-based cases; it does not replace explicit tests for important acceptance examples, boundaries, or known failures.

## Define the Property

Before choosing or writing a property test, record:

- **Domain:** valid input shapes, ranges, combinations, and constraints.
- **Generator:** how inputs are constructed and how invalid or boundary cases are represented.
- **Invariant or oracle:** the relationship, expected property, or independently computed result that determines success.
- **Invalid cases:** rejected inputs and expected errors when rejection is part of the contract.
- **Bounds:** limits on generated cases, size, depth, time, or other relevant execution cost, following local policy.

Choose an invariant that can expose a meaningful defect, such as a round-trip relationship, ordering rule, idempotence, conservation property, or equivalence between simple and optimized paths. Avoid tautologies that merely restate the implementation.

## Plan the Property

1. Bound the domain and describe valid generated inputs.
2. State the invariant or independent oracle and relevant invalid cases.
3. Set execution bounds using project policy and tooling.
4. Record how to replay a seed or minimized failing example.

```text
property: normalize(normalize(value)) equals normalize(value)
domain: bounded valid strings accepted by the consuming project
oracle: compare the normalized value with its normalized form
replay: preserve the reported seed or minimized counterexample
```

## Keep Failures Reproducible

Use the consuming project's existing property-testing tool and conventions. Preserve the reported seed or minimized counterexample when supported, along with enough context to replay it. When the tool does not shrink or save seeds, capture the failing input through the project's accepted test workflow.

Do not add a dependency only to use property-based testing without establishing the need and following local dependency policy. If no suitable tool is configured, use project-approved example or table-driven tests for the known cases and record the broader invariant as an unverified gap.

The [fictional example](../examples/fictional-text-normalization-plan.md) shows how one bounded domain and invariant can complement unit and integration cases.
