# Test Review Workflow

## Overview

Project-agnostic guidance for reviewing specific existing or proposed tests, whether written by a person or generated with AI. Assess whether tests cover intended behavior, detect meaningful regressions, behave deterministically, and remain understandable and maintainable.

## Authority and boundaries

The consuming repository remains authoritative for requirements, acceptance criteria, test conventions, severity and status labels, privacy rules, review disposition, approval authority, and release decisions. Apply only the review areas that matter to the test and its risks.

This module provides static guidance only. It does not run tests, review repositories automatically, enforce approvals, block commits, or change a consuming project's policies. AI-generated findings are advisory until the required human review is complete.

## Installation

Link the static guidance in a project that uses Augx:

```sh
augx link workflows/test-review
augx show workflows/test-review README.md
```

Linking provides documentation. It does not run checks or change review requirements.

## Usage

1. Read [the rule index](rules/00-index.md), identify the test and intended behavior, and gather the applicable requirements and local review conventions.
2. Compare relevant coverage and assertions with the behavior and risks. Do not treat line or branch percentages as a measure of test quality.
3. Assess plausible sources of nondeterminism, then check whether any intermittent failure was actually observed.
4. Review test intent, setup, cleanup, isolation, fixtures, substitutes, data, and coupling in context.
5. Separate code inspection from executed results. Record scope and evidence, protect sensitive details, and label uncertainty.
6. Report only findings that are supported and useful. Follow the repository's own terminology and human disposition process.
7. Revisit affected findings after a test or requirement changes. Use the [synthetic review example](examples/synthetic-test-review.md) as an illustration only.

## Contents

- [Rule index](rules/00-index.md)
- [Prepare the review](rules/01-prepare-the-review.md)
- [Coverage and assertions](rules/02-coverage-and-assertions.md)
- [Determinism and flakiness](rules/03-determinism-and-flakiness.md)
- [Maintainability](rules/04-maintainability.md)
- [Evidence and privacy](rules/05-evidence-and-privacy.md)
- [Findings and disposition](rules/06-findings-and-disposition.md)
- [Follow-up and workflow boundaries](rules/07-follow-up-and-boundaries.md)
- [Examples index](examples/README.md)
- [Synthetic test review](examples/synthetic-test-review.md)

## Complementary workflows

- Test Strategy helps select and own a testing portfolio and the evidence it should produce. Test Review assesses the design and quality of specific tests within that portfolio.
- [Code Review](../code-review/README.md) examines changed code against requirements and applicable rules. A code review may notice a test concern, while Test Review focuses on whether the test itself gives useful confidence.
- [Quality Gates](../quality-gates/README.md) concerns configured checks and the consuming project's decisions about required gates. Test Review does not decide which checks block an action.

These workflows can complement one another when their scopes overlap. Each follows the consuming project's existing rules and authority; this module does not establish policy precedence.

## Version

Module version: 1.0.0.

## Character Count: 24,691

The complete module contains 24,691 characters, including `module.json`. The count uses the repository helper with line endings normalized to LF and is maintained in [module.json](module.json).
