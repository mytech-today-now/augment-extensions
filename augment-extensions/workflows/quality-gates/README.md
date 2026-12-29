# Quality Gates Workflow

Project-agnostic guidance for choosing, running, and recording the automated checks required by a software change before committing or exporting it.

## Overview

This workflow helps an agent connect the requested change to the consuming repository's instructions, configured commands, and observable acceptance criteria. It covers linting, tests, type checking, security scanning, and compliance with applicable project rules.

The module is static guidance. It does not run tools, install scanners, configure CI, add hooks, or technically block Git, Augx, or export operations. Linking it does not make a check run or pass. The consuming repository remains authoritative for required checks, commands, expected results, approvals, and exceptions.

## Key Benefits

- Select gates from repository policy and the actual change scope.
- Record commands, coverage, outcomes, and missing evidence separately.
- Stop before commit or export when a required gate is unresolved.
- Keep results current when later edits affect what was checked.

## Workflow

1. Read the task, repository instructions, contribution policy, and relevant linked modules. Identify changed files, affected behavior, and risks.
2. Find check commands and expected outcomes in project configuration and documentation. Select required checks based on repository policy and change scope. Do not invent commands or tool availability.
3. Run each applicable required gate for the changed behavior and relevant regressions. Use the rules below for lint, tests, type checking, security scanning, and rule compliance.
4. Record the command or other evidence, scope, result, and useful failure details in the repository's established task or review record. The [record example](examples/quality-gate-record.md) is fictional and illustrative.
5. Before commit or export, confirm every applicable required gate has passed, or that an existing repository-approved exception has been recorded. A skipped, unavailable, or unexplained check is not a pass.
6. After further changes, rerun every gate that those changes could affect and update its evidence.

## Gate outcomes

Use the consuming repository's vocabulary when it is defined. Otherwise record one of these outcomes for each gate:

- **PASS**: The required check ran for the recorded scope and its documented success criteria were met.
- **FAIL**: The check ran and reported a failure, unresolved finding, or unmet acceptance criterion.
- **NOT RUN**: The check did not run, including when a required tool or environment was unavailable. This is not a pass.
- **NOT APPLICABLE**: Repository configuration and the change scope show that the gate does not apply. Record the specific reason.

An unavailable required check, incomplete output, unresolved finding, or missing evidence prevents commit or export unless an existing repository process authorizes and records a scoped exception. Do not create an exception path, approve your own exception, or weaken a gate to get a pass.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/quality-gates
```

This does not install tools, configure scans, run checks, or change project policy.

## Usage

1. Read [Plan and Scope](rules/01-plan-and-scope.md) before selecting commands.
2. Follow the applicable rule for each required gate.
3. Record evidence with the repository's task or review process, or adapt the [quality gate record](examples/quality-gate-record.md).
4. Review the record before commit or export and rerun gates made stale by later changes.

Search, show, and browse the module with Augx:

```sh
augx search "quality gates"
augx show workflows/quality-gates README.md
augx gui
```

A project without Augx can read the rule files directly.

## Contents

### Rules

- [Plan and scope](rules/01-plan-and-scope.md) - Read local policy, inspect the change, and identify required checks and their real commands.
- [Lint](rules/02-lint.md) - Run the configured lint and formatting checks for the relevant files.
- [Tests](rules/03-tests.md) - Verify changed behavior and relevant regression and integration coverage.
- [Type checking](rules/04-type-checking.md) - Run configured type checks for affected code.
- [Security scanning](rules/05-security-scanning.md) - Use configured security scans that apply to the change and record their scope.
- [Rule compliance](rules/06-rule-compliance.md) - Turn the request and applicable repository rules into observable acceptance checks.
- [Recording, stopping, and exceptions](rules/07-recording-stop-and-exceptions.md) - Keep evidence current and stop when a required gate has not passed.
- [Quality gate record](examples/quality-gate-record.md) - Fictional record template and outcome example.

## Boundaries

This module provides static guidance only. It does not run tests or scans, add dependencies, change CI configuration, create Git hooks, or enforce a technical block on commit or export. Apply existing project policy and approval paths.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 22450 characters, including module.json. The manifest count is calculated across every module file with CRLF normalized to LF.
