# End-to-End Test Orchestration Workflow

Project-agnostic guidance for planning, stabilizing, and maintaining focused end-to-end browser and API suites.

## Overview

This workflow helps a project choose end-to-end scenarios that answer important product questions, prepare safe data and environments, observe meaningful browser and API outcomes, and keep a useful suite reliable over time. It focuses on complete user or system journeys across the boundaries a run actually exercises.

End-to-end tests complement unit, integration, and contract tests. Use them for a small set of high-value assembled workflows and boundary risks. Do not repeat every lower-level branch at end-to-end cost. Browser and API examples in this module are tool-neutral pseudocode, not tests for a particular framework or service.

The consuming project remains authoritative for its requirements, test tools, data rules, environment access, suite ownership, CI triggers, risk tolerance, and release decisions. Linking this module does not install a runner, execute tests, connect to a service, configure CI, quarantine tests, or approve a release.

## Relationship to related workflows

- [Test Strategy](../test-strategy/README.md) helps choose evidence across a project's testing portfolio.
- [Test Review](../test-review/README.md) helps assess the design of specific tests.
- [Flaky Test](../flaky-test/README.md) helps investigate an observed intermittent failure and manage any permitted quarantine.
- [Quality Gates](../quality-gates/README.md) helps a project record configured checks and gate decisions.

These workflows are complementary. Use the one that answers the current question and follow the consuming project's own process.

## Workflow

1. Identify a critical journey, its acceptance criteria, impact, changed boundaries, and uncertainty.
2. Select the smallest set of browser or API scenarios that proves behavior not already covered at lower levels. Record prerequisites, expected outcomes, data, environment, ownership, and evidence.
3. Create isolated, synthetic data and confirm that dependencies and configuration are available before the run.
4. Synchronize on observable application state. Assert meaningful outcomes and capture useful, sanitized evidence when a failure occurs.
5. Clean up test state, classify the result accurately, and report the exact revision, environment, and limits.
6. Review suite value, runtime, failures, and ownership as the product and release process change.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/e2e-orchestration
```

Without Augx, read this README and the relevant rules directly. Linking does not change project configuration or execute tests.

## Contents

### Rules

- [Plan by journey and risk](rules/01-plan-by-journey-and-risk.md) - Choose representative journeys and record the intent, setup, ownership, and evidence.
- [Build reliable browser flows](rules/02-browser-flows.md) - Use accessible selectors, state-based waits, isolated sessions, and meaningful user outcomes.
- [Verify API workflows](rules/03-api-flows.md) - Check contracts, authorization, status and error behavior, persistence, and idempotency where applicable.
- [Isolate data and environments](rules/04-data-and-environments.md) - Use synthetic data, safe configuration, cleanup, and interruption recovery.
- [Diagnose unreliable runs](rules/05-reliability-and-flake-control.md) - Preserve evidence, classify failures, and keep retries and quarantine visible and bounded.
- [Maintain suites in CI](rules/06-maintenance-and-ci.md) - Assign owners, manage runtime and artifacts, and make local gating and retirement decisions.
- [Rule index](rules/00-index.md) - Select the applicable guidance and see how the workflow fits with related modules.

### Examples

- [Examples index](examples/README.md) - Explains the limits of all illustrative material.
- [Test plan template](examples/test-plan-template.md) - A compact record for selecting and maintaining a journey.
- [Fictional browser checkout](examples/fictional-browser-checkout-flow.md) - A tool-neutral browser scenario with isolated setup, observable waits, assertions, and cleanup.
- [Fictional API reservation](examples/fictional-api-reservation-flow.md) - A tool-neutral API scenario for contracts, authorization, persistence, idempotency, and cleanup.
- [Fictional flake triage record](examples/fictional-flaky-test-triage.md) - A synthetic failure record that preserves uncertainty and temporary controls.

## Usage

Use the rules to plan or maintain a project-owned suite. Adapt the [planning template](examples/test-plan-template.md) to local requirements and replace all sample roles, systems, data, and outcomes with verified project details. Do not present illustrative examples as test runs or evidence about another system.

Search, show, and browse the module with Augx:

```sh
augx search "end-to-end testing"
augx show workflows/e2e-orchestration README.md
augx gui
```

## Version

Module version: 1.0.0.

## Character Count: 43,739

The count includes `module.json` and is calculated over every file with the repository's recursive module character-count helper.
