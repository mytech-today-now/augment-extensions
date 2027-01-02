# Test Debt Workflow

Project-agnostic guidance for finding, prioritizing, and reducing evidence-backed test debt while preserving useful test signal.

## Overview

Test debt is an observed or suspected gap in a project's test protection or feedback process. It can include important behavior with no meaningful coverage, brittle or weak tests, intermittent failures, slow feedback, ignored failures, and checks that no longer match supported behavior. Record what is known, what is suspected, and what evidence is missing.

This workflow connects debt identification to a bounded improvement cycle. It helps a team establish a baseline, describe candidates, prioritize them using local risk, select a small remediation, verify its effect, and keep unresolved items visible. It does not require every candidate to be fixed immediately.

## Scope and authority

Use the consuming project's requirements, test policy, risk tolerance, tracker, ownership model, and release process. This module does not prescribe a language, test framework, CI vendor, coverage target, universal score, or organization-specific process.

Coverage percentage can help locate unexecuted code, but it does not prove behavior is adequately tested. A passing suite does not show that no debt exists. Missing measurements leave uncertainty; they are not evidence that a problem is absent.

This is static guidance. Linking or browsing the module does not scan a repository, run tests, change CI, enforce policy, or approve a release.

## Complementary workflows

- [Test Strategy](../test-strategy/README.md) covers portfolio choices, ownership, and evidence planning.
- [Test Generation](../test-generation/README.md) maps requirements and risks to concrete test cases.
- [Test Review](../test-review/README.md) assesses specific test design, assertions, determinism, and maintainability.
- [Flaky Test](../flaky-test/README.md) provides the detailed process for investigating intermittent failures and any policy-permitted quarantine.
- [Performance Testing](../performance-testing/README.md) concerns workload performance of a system under test. Use it when the debt question is about product performance rather than test feedback time.
- [Test Data Management](../test-data-management/README.md) covers data authority, synthetic fixtures, isolation, transformation, and cleanup.
- [Quality Gates](../quality-gates/README.md) covers project-configured checks and their use in pre-action decisions.

Use only the adjacent guidance relevant to the selected item. Those modules keep their own scope and authority.

## Workflow

1. Read [the rule index](rules/00-index.md) and the consuming project's test policy, requirements, architecture, contribution guidance, and available results.
2. Establish a baseline where evidence is available. Find candidate debt and record concrete sources, evidence limits, and uncertainty.
3. Classify each candidate and prioritize it with the project's existing risk and tracking process.
4. Select one bounded item. Address the observable contract or demonstrated cause without removing useful protection.
5. Run the narrowest relevant checks, then broader checks when the change warrants them. Compare results with the baseline where possible.
6. Record what changed, what was actually verified, what remains uncertain, and who will revisit unresolved debt.

## Contents

### Rules

- [Rule index](rules/00-index.md) - Navigate the workflow and select the relevant guidance.
- [Find and record debt](rules/01-find-and-record-debt.md) - Establish a baseline, identify candidates, cite evidence, and state limits.
- [Classify and prioritize](rules/02-classify-and-prioritize.md) - Describe candidates with local risk factors and an existing tracker.
- [Reduce missing coverage and fragility](rules/03-reduce-coverage-and-fragility.md) - Add behavior-focused protection and strengthen brittle or weak tests.
- [Investigate flaky tests](rules/04-investigate-flaky-tests.md) - Reproduce and investigate intermittent failures without hiding them.
- [Improve feedback time](rules/05-improve-feedback-time.md) - Profile slow test feedback before making safe, measurable changes.
- [Verify and revisit](rules/06-verify-and-revisit.md) - Review outcomes, report gaps, and maintain the backlog.

### Examples

- [Examples index](examples/README.md) explains how to adapt the examples.
- [Debt record template](examples/debt-record-template.md) is an optional, adaptable record shape.
- [Synthetic test-debt backlog](examples/synthetic-test-debt-backlog.md) demonstrates evidence, prioritization, and bounded next actions. All example details are fictional.

## Installation

Link the static guidance in a consuming project:

```sh
augx link workflows/test-debt
```

## Usage

Search, inspect, or browse the module with Augx:

```sh
augx search "test debt"
augx show workflows/test-debt README.md
augx gui
```

Without Augx, read this README and the relevant rule files directly. Replace example assumptions with the consuming project's verified behavior, evidence, and processes.

## Version

Module version: 1.0.0.

## Character Count

The count includes `module.json` and every other module file, calculated with the repository's recursive module character-count utility.
