# Unit Tests

Use unit tests for logic whose behavior can be observed with controlled inputs and without crossing an important external boundary. Suitable targets often include transformations, validation, calculations, decision branches, and small state transitions.

## Describe the Behavior

For each planned case, state:

- The condition or input that matters.
- The action performed.
- The observable output, state change, or effect.
- The expected result and why it satisfies the requirement.

Include meaningful boundary and invalid inputs when they are part of the contract or risk. Keep each test focused enough that a failure points to the behavior that needs attention.

## Keep Assertions Useful

Assert the result a caller or connected behavior relies on. Avoid tests that only prove a method ran, repeat an identical assertion without a distinct risk, or tie expected behavior to private structure that can change independently.

Use mocks or fakes only where they isolate the behavior under test or represent a boundary. Do not mock away the logic the case is meant to establish. If a unit test cannot prove important wiring, serialization, persistence, or dependency behavior, identify an integration case in [the integration rule](03-integration-tests.md).

Recheck each case against the [coverage matrix](01-scope-and-coverage-goals.md). A unit test is useful evidence for its stated behavior, not evidence that every surrounding integration works.

## Tool-Independent Test Sketch

```text
given: a valid input at the documented boundary
when: the public function processes the input
then: the returned value matches the expected contract
```

Replace this sketch with the consuming project's existing test syntax and add an invalid or neighboring boundary case when the requirement calls for it.
