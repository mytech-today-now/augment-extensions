# Test Strategy Workflow

Project-agnostic guidance for selecting, owning, and reviewing a risk-based testing portfolio for a software change.

## Overview

This workflow helps a project decide what evidence it needs, where that evidence should come from, and who plans, creates, reviews, runs, interprets, accepts, and maintains it. It connects requirements and changed behavior to meaningful tests, records why evidence was selected, and makes evidence limits visible.

The module covers unit, integration, end-to-end, contract, and exploratory testing. A change does not automatically need all five. Test names, boundaries, roles, and approval steps vary by project. The consuming project remains authoritative for its architecture, policies, tools, risk tolerance, release decisions, and approval process.

## Relationship to Quality Gates

Test Strategy defines the testing portfolio, its rationale, ownership, and lifecycle. The complementary [Quality Gates workflow](../quality-gates/README.md) helps a project select and record configured checks required before actions such as commit or export. Use each module for its own question. Test Strategy does not duplicate gate policy or decide that a project must block an action.

This module is static guidance. Linking it does not install testing tools, configure CI, add hooks, run checks, enforce a technical block on commits or exports, or approve a release. It does not certify the quality of a consuming project's tests.

## Workflow

1. Read the consuming project's requirements, acceptance criteria, architecture, test policy, and contribution guidance. Identify changed behavior, important integration boundaries, potential impact, and uncertainty.
2. Map important behaviors and risks to evidence. Select the smallest set of test activities that answers the project's questions, and record rationale, assumptions, gaps, and evidence limits.
3. Identify who performs each relevant testing activity and who is accountable for decisions. Follow the consuming project's review and release process.
4. Choose an isolated environment and safe representative data. Obtain explicit authorization before tests that could affect external, destructive, costly, or irreversible state.
5. Run and review checks through the consuming project's own process. Record the actual scope, environment, outcome, and limitations. Revisit the plan when later changes make evidence stale.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/test-strategy
```

Without Augx, read this README and the relevant rules directly. Linking does not run tests or change project configuration.

## Contents

### Rules

- [Plan and select evidence](rules/01-plan-and-select-evidence.md) - Start from project risks and compare the purposes and limits of the five test types.
- [Assign lifecycle ownership](rules/02-assign-lifecycle-ownership.md) - Identify performers and accountable decision makers, including bounded AI agent contributions.
- [Choose safe environments and data](rules/03-safe-environments-and-data.md) - Use isolation, synthetic data, authorization, and clear limits for substitutes.
- [Review evidence and maintain the strategy](rules/04-review-evidence-and-maintain.md) - Record honest outcomes, scope claims, and revisit stale evidence.

### Examples

- [Examples index](examples/README.md) - Explains the fictional examples and how to adapt them.
- [Fictional reservation flow strategy](examples/fictional-reservation-flow.md) - Illustrative risk mapping across test types, owner roles, execution, data, environments, and evidence.

## Usage

Use the rules to prepare a project-owned strategy or to review an existing one. Adapt the [fictional example](examples/fictional-reservation-flow.md) only after replacing its assumptions with the consuming project's requirements, risks, named owners, environments, and evidence policy. Do not treat its sample plan or outcomes as proof about another system.

Search, show, and browse this module with Augx:

```sh
augx search "testing strategy"
augx show workflows/test-strategy README.md
augx gui
```

## Version

Module version: 1.0.0.

## Character Count: 28,455

The count includes module.json and is calculated over every file with the repository's recursive module character-count helper.
