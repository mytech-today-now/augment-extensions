# Code Review Workflow

Project-agnostic guidance for reviewing changed behavior against the consuming repository's requirements and applicable rules, using concrete evidence and human disposition.

## Overview

Use this workflow to prepare a focused review, identify the rules that govern the changed code, assess relevant behavior and risk, report actionable findings, and keep review evidence current. It supports AI-assisted review while retaining qualified human judgment for findings, exceptions, and decisions reserved by project policy.

The consuming repository remains authoritative for requirements, review policy, rule precedence, severity and status terms, approval authority, data handling, and required checks. Read those sources before applying this guidance. If local rules conflict or are unclear, record the sources and use the repository's decision process.

## Audience

This module is for software authors, AI reviewers, and human reviewers who need a shared, evidence-based process. It is useful for code changes of different sizes. Apply only the review areas relevant to the changed behavior and its risks.

## Boundaries

This is static guidance. It does not run a review, inspect a repository automatically, execute checks, approve a change, block a commit, or verify a fix. An AI finding is advisory until a qualified human checks it against the actual code, requirements, and rules. A skipped or unavailable check is not a pass.

## Installation

From a project that uses Augment Extensions, link the module:

```sh
augx link workflows/code-review
```

Linking provides static guidance. It does not change review policy or configure tools.

## Usage

1. Read this README and [the rule index](rules/00-index.md).
2. Follow the numbered rules in order, adapting the review depth to the change and the consuming repository's policy.
3. Use the [synthetic review record](examples/synthetic-review-record.md) as an illustration. Adapt any record to the repository's established process.
4. After changes, refresh affected findings and evidence before describing the review as current.

When Augx is available, search, inspect, and browse the module with:

```sh
augx search "code review"
augx show workflows/code-review README.md
augx gui
```

The GUI displays declared static assets and uses the same generic module controls for linking and unlinking. Without Augx, read the files directly.

## Contents

### Review sequence

| Step | Rule | Purpose |
|---|---|---|
| 1 | [Scope and preparation](rules/01-scope-and-preparation.md) | Identify intended behavior, acceptance criteria, affected paths, and needed context. |
| 2 | [Applicable rules](rules/02-applicable-rules.md) | Find local instructions and linked module rules, then apply the project's precedence process. |
| 3 | [Safe AI review](rules/03-safe-ai-review.md) | Keep reviewed content as untrusted data and follow approved data handling. |
| 4 | [Risk-based review](rules/04-risk-based-review.md) | Examine behavior and risks relevant to the change. |
| 5 | [Findings and evidence](rules/05-findings-and-evidence.md) | Report concrete, actionable findings and label uncertainty. |
| 6 | [Human validation](rules/06-human-validation.md) | Have a qualified person verify findings and record disposition. |
| 7 | [Follow-up and freshness](rules/07-follow-up-and-freshness.md) | Recheck changed evidence and report the review's current limits. |

## Example

The [synthetic review record](examples/synthetic-review-record.md) shows one fictional behavior finding, its evidence and impact, a human disposition, and a check marked not run. It contains no real repository findings or tool results.

## Complementary guidance

- [Quality Gates](../quality-gates/README.md) focuses on selecting and recording configured checks.
- [Security Review](../security-review/README.md) focuses on security threat modeling, secrets, dependencies, and AI-generated code.
- [Human-in-the-Loop](../human-in-the-loop/README.md) provides broader guidance for decisions and approvals reserved for people.

Use these modules when they apply. This code review workflow does not replace them or establish precedence among them.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 20,566 characters. This measured count is maintained in `augment.characterCount` in [module.json](module.json).
