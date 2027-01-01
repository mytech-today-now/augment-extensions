# End-to-End Orchestration Rule Index

Use these rules to plan and maintain a focused suite of complete browser and API journeys. Follow local requirements, tools, data controls, and release policy. Read only the areas that apply to the current work.

## Rule sequence

1. [Plan by journey and risk](01-plan-by-journey-and-risk.md) identifies what should be tested end to end and what belongs at a lower level.
2. [Build reliable browser flows](02-browser-flows.md) covers selectors, waits, isolated sessions, visible outcomes, and relevant input modes.
3. [Verify API workflows](03-api-flows.md) covers request and response behavior, authorization, state, and safe cleanup.
4. [Isolate data and environments](04-data-and-environments.md) covers preconditions, synthetic data, configuration, cleanup, and recovery.
5. [Diagnose unreliable runs](05-reliability-and-flake-control.md) covers evidence, classification, bounded retries, and visible quarantine.
6. [Maintain suites in CI](06-maintenance-and-ci.md) covers ownership, runtime, artifacts, gating, and retiring stale coverage.

## Start with a short plan

Before adding a scenario, record enough context to make its purpose and result understandable:

```text
Journey and requirement:
Risk or user impact:
Browser, API, or combined boundary:
Prerequisites and configuration:
Synthetic data and isolation key:
Expected outcome and failure behavior:
Environment and dependency substitutions:
Owner and accountable reviewer:
Cleanup and interruption recovery:
Failure evidence and privacy limits:
CI trigger, runtime target, and gate decision:
```

Use the [test plan template](../examples/test-plan-template.md) for a more complete example. The record describes an intended scenario until a run actually occurs.

## Apply the right level of evidence

- Use unit tests for isolated rules, calculations, and validation branches.
- Use integration tests for interactions among components, storage, adapters, or controlled dependencies.
- Use contract tests for explicit compatibility expectations between separately developed parts.
- Use end-to-end tests for selected assembled journeys where the combined behavior matters.
- Use exploratory work for uncertain behavior that benefits from human investigation, and record who performed it.

Do not mirror the entire lower-level test suite at end-to-end cost. Cover a critical happy path and selected high-impact boundary, denial, or recovery cases that answer a distinct question. The consuming project's [Test Strategy](../../test-strategy/README.md) guidance covers broader portfolio choices.

## Keep claims within evidence

For each result, state what ran, what did not, and which boundaries were real or substituted. A browser check against a local stub does not prove a live provider works. An API health response does not prove a user journey. A green retry does not erase the original failure. Link observed failures to the [reliability rule](05-reliability-and-flake-control.md) and [Flaky Test](../../flaky-test/README.md) guidance.
