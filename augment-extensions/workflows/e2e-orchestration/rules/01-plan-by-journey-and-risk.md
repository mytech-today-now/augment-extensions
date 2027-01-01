# Plan by Journey and Risk

Select end-to-end tests from product behavior and risk, not from a preferred tool or a goal to test every screen and endpoint.

## Identify the journey

Before writing a scenario, review the consuming project's requirements and acceptance criteria, recent changes, architecture boundaries, prior defects, and release concerns. State the user or system goal in observable terms. Identify the steps that cross real application boundaries and the consequences if they fail.

Useful selection signals include:

- A primary journey that users depend on to complete valuable work.
- A high-impact boundary involving identity, authorization, money, data retention, or externally visible effects.
- A recent integration change whose assembled behavior is not established by lower-level tests.
- A known defect or incident with a meaningful regression path.
- A critical recovery or denial case where incorrect behavior could harm users or lose data.

Prefer a short list of representative journeys. Keep isolated calculations, validation matrices, and exhaustive error branches at lower levels where failures are faster and easier to diagnose. Add an end-to-end scenario when it answers a separate question about assembled behavior.

## Map evidence to the question

| Question | Suitable evidence | End-to-end role |
|---|---|---|
| Does a local rule handle boundary values? | Unit test | Usually unnecessary if the rule is isolated |
| Do components, storage, and adapters work together? | Integration test | Add only if the assembled user path reveals a distinct risk |
| Do separately deployed parts agree on a contract? | Contract test | Complement a journey when contract compatibility is a release risk |
| Can a user complete a critical workflow across configured boundaries? | Browser or API end-to-end test | Exercise the representative path and assert its outcome |
| Is behavior uncertain or difficult to enumerate? | Human exploratory session | Record a charter and actual observations; do not call it automated coverage |

The project may use different test names. Record the real boundaries exercised rather than relying only on a label such as E2E.

## Record a compact plan

For every selected scenario, include:

- Journey, requirement, and expected user or system outcome.
- Risk addressed and reason this belongs at end-to-end level.
- Browser, API, storage, or external boundaries used, including substitutes.
- Preconditions, configuration, synthetic data, environment, and cleanup.
- Scenario owner, accountable reviewer, and CI trigger or manual activity.
- Failure artifacts to collect, privacy limits, runtime target, and result vocabulary.

The [plan template](../examples/test-plan-template.md) provides a reusable record. It describes intended coverage, not a completed run.

## Avoid duplicated and misleading coverage

- Keep most input combinations and domain branches in unit or integration tests.
- Use a browser test for a user interaction sequence and visible response, not as a second way to check every API validation branch.
- Use an API test to exercise a meaningful application workflow through the API boundary, not as a substitute for keyboard, layout, or rendered-state checks.
- If an upstream test already proves a behavior, retain an end-to-end check only when it adds confidence across meaningful integration boundaries.
- State any untested roles, browsers, environments, providers, or failure paths rather than implying complete coverage.

For broader test-level selection and portfolio ownership, see [Test Strategy](../../test-strategy/README.md). For evaluation of a specific test's assertions and maintainability, see [Test Review](../../test-review/README.md).

## Tool-neutral planning sketch

The following is a record shape, not an executable test or a required universal format:

```text
Given: a synthetic user and an isolated environment
When: the user completes the selected critical journey
Then: the promised result is visible and the expected state is observable
Also record: prerequisites, boundaries, owner, cleanup, artifacts, and limits
```
