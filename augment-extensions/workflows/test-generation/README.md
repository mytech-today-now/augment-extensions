# Test Generation Workflow

Project-agnostic guidance for planning and drafting observable unit, integration, and property-based tests from a consuming project's requirements and risks.

## Overview

Use this workflow to connect acceptance criteria and material risks to test cases before writing them. Each planned case names the behavior, test level, scenario, assertion or oracle, and expected result. This makes coverage goals reviewable and helps agents produce tests that detect meaningful regressions.

The guidance applies across languages, frameworks, and test runners. Inspect the consuming repository's architecture, contribution rules, test conventions, configured commands, and property-testing support. Do not assume a particular library or introduce a dependency solely to use property-based testing.

## Relationship to Other Workflows

- Follow the consuming project's test strategy to choose and own its testing portfolio. Test Generation turns selected requirements and risks into concrete scenarios and test drafts.
- Follow the consuming project's test-review process, including any separate review guidance it has linked, to assess whether generated tests are meaningful, maintainable, and supported by their evidence.
- [Quality Gates](../quality-gates/README.md) helps identify configured checks and pre-action policy. This module does not define or enforce those gates.

## Workflow

1. Read the consuming project's acceptance criteria, architecture, changed behavior, test policy, and existing commands.
2. List material requirements, risks, important branches, state transitions, boundaries, and failure conditions.
3. Before writing tests, map each item to an observable scenario, a suitable test level, an assertion or oracle, and an expected result.
4. Select unit tests for behavior that can be proven in isolation. Add integration tests for important boundaries that isolated tests cannot establish.
5. Use property-based tests when a bounded input domain and useful invariant support broad input exploration.
6. Use safe data and isolated fixtures. Control relevant time, randomness, concurrency, and external side effects.
7. Review the completed tests against the matrix, run the consuming project's appropriate checks when authorized and available, and report results and gaps accurately.

## Boundaries

This is static guidance. Linking or browsing it does not run tests, generate test code automatically, add a test tool, configure CI, enforce coverage, or approve a release. The consuming project owns its tools, policies, acceptance decisions, and thresholds.

Coverage metrics can help find untested areas, but a percentage alone does not prove that tests protect behavior. Follow thresholds already defined by the project. Do not invent universal percentage goals or weaken configured thresholds to pass.

## Contents

### Rules

- [Rule index](rules/00-index.md) - Follow the workflow in order and choose only applicable guidance.
- [Scope and coverage goals](rules/01-scope-and-coverage-goals.md) - Map criteria, risks, branches, boundaries, and failures to testable scenarios before implementation.
- [Unit tests](rules/02-unit-tests.md) - Test isolated observable behavior with clear setup, action, assertion, and result.
- [Integration tests](rules/03-integration-tests.md) - Check important component boundaries, contracts, and representative failures.
- [Property-based tests](rules/04-property-based-tests.md) - Define domains, generators, invariants, bounds, and reproducibility.
- [Test data and isolation](rules/05-test-data-and-isolation.md) - Keep fixtures safe, independent, deterministic where practical, and cleanly removed.
- [Review and report](rules/06-review-and-report.md) - Recheck traceability, use metrics carefully, and state evidence limits.

### Example

- [Examples index](examples/README.md) explains how to adapt examples.
- [Fictional text-normalization plan](examples/fictional-text-normalization-plan.md) demonstrates a coverage matrix across test levels. It describes a plan only; no tests in the example were run.

## Installation

Link the static guidance in a consuming project with:

```sh
augx link workflows/test-generation
```

Without Augx, read this README and the applicable rule files directly.

## Usage

Find and inspect the module with Augx:

```sh
augx search "coverage matrix"
augx show workflows/test-generation README.md
augx gui
```

Adapt the example only after replacing its fictional behavior with the consuming project's verified requirements, risks, tools, and expected results.

## Version

Module version: 1.0.0.

## Character Count: 26,546

The count includes module.json and every other module file, calculated by the repository's canonical recursive module character-count utility.
