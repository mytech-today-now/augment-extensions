# Coverage Enforcement Workflow

## Overview

Project-agnostic guidance for measuring line, branch, and mutation coverage and deciding how those results should affect a consuming project's verification process.

Coverage measures answer different questions. Line coverage records which instrumented lines ran. Branch coverage records which measured decision outcomes ran and can expose paths that line coverage alone misses. Mutation testing changes selected code in controlled ways and checks whether selected tests detect those changes. None of these measures proves that the software is correct or that the tests make meaningful assertions.

## Workflow

1. Define the behavior, code scope, risk, and decision the evidence should inform.
2. Inspect the selected tool's instrumentation, test selection, source scope, denominator, generated-code behavior, and report format.
3. Measure a known baseline before choosing project-owned thresholds.
4. Set separate targets for the metrics and scopes that matter to the project. Do not copy a percentage without evidence.
5. Connect the consuming project's existing coverage tools to its normal verification or CI process and define clear failure behavior.
6. Review exclusions, threshold changes, exceptions, and reports so that the results remain comparable and trustworthy.

## Contents

### Rules

- [Measurement and scope](rules/01-measurement-and-scope.md) - Interpret each metric and verify what the selected tool counts.
- [Select thresholds](rules/02-select-thresholds.md) - Choose project-owned targets from baseline, risk, and maturity.
- [Enforce and report](rules/03-enforce-and-report.md) - Connect checks to the consuming project's normal gate and handle missing or stale evidence.
- [Mutation measurements](rules/04-mutation-measurements.md) - Interpret mutation outcomes, costs, and score limits.
- [Exclusions and metric integrity](rules/05-exclusions-and-metric-integrity.md) - Keep scope changes and test quality reviewable.
- [Policy changes and exceptions](rules/06-policy-changes-and-exceptions.md) - Record threshold revisions, reports, exceptions, and reconsideration.

### Examples

- [Examples index](examples/README.md) - Explains the example record and blank template.
- [Policy record template](examples/coverage-policy-record-template.md) - A tool-neutral outline for a consuming project's policy and evidence.
- [Synthetic policy record](examples/synthetic-coverage-policy-record.md) - A fictional example with illustrative values and explicit limits.

## Related modules

Use `workflows/mutation-testing` for deeper guidance on planning mutation runs, classifying mutants, and investigating survivors. Use `workflows/quality-gates` for broader guidance on required checks, gate outcomes, stopping, and exception process. This module focuses on coverage measurement and policy.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/coverage-enforcement
```

## Usage

Read the rules relevant to the measurement and gate decision. Search, display, and browse the module with the existing Augx commands:

```sh
augx search "coverage thresholds"
augx show workflows/coverage-enforcement README.md
augx gui
```

The consuming project remains responsible for tool selection, thresholds, CI configuration, approvals, exceptions, and release decisions.

## Boundaries

This module is static guidance. Linking or viewing it does not install a coverage or mutation tool, run tests, inspect a consuming project, edit CI, enforce a threshold, or approve a release. Follow the consuming project's own policies and the selected tool's current documentation.

## Version

Module version: 1.0.0.

## Character Count: 32093

The count includes `module.json` and every declared file and is calculated with the repository's recursive module character-count helper.
