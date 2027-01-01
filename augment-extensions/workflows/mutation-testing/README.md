# Mutation Testing Workflow

Project-agnostic guidance for assessing how well a selected test suite detects representative behavior-changing mutations in a chosen code scope.

## Overview

Mutation testing makes controlled changes to selected code and checks whether the chosen tests detect them. Use it to investigate a defined question about test effectiveness. Results depend on the selected code, generated mutations, test oracles, tool behavior, and execution conditions.

The workflow starts with scope and a passing baseline, then selects and configures a suitable tool, runs mutations in an isolated environment, classifies every outcome, reviews survivors, and records evidence for a follow-up decision. Focus a run on code and behavior that matter to the decision. Expand the scope when broader evidence is useful and affordable.

A mutation score describes only the selected mutants and the tool's documented calculation. It does not prove correctness, replace code coverage, measure every possible defect, or guarantee production quality. Do not set a universal passing threshold, hide exclusions, or treat every survivor or kill as a complete quality judgment.

## Workflow

1. Define the behavior, decision, and risk-based scope in [rule 01](rules/01-question-and-scope.md).
2. Confirm that the relevant unmodified tests pass in a repeatable environment as described in [rule 02](rules/02-baseline.md).
3. Choose a compatible tool and record its configuration using [rule 03](rules/03-tool-selection-and-configuration.md).
4. Isolate the run and size it to the question with [rule 04](rules/04-safe-execution.md).
5. Keep the tool's raw categories distinct as explained in [rule 05](rules/05-classify-outcomes.md).
6. Report the documented score calculation and its limits using [rule 06](rules/06-score-and-evidence.md).
7. Investigate meaningful survivors and verify focused improvements with [rule 07](rules/07-investigate-and-improve.md).
8. Record, compare, and repeat evidence under [rule 08](rules/08-report-and-repeat.md).

## Contents

### Rules

- [Rule index](rules/00-index.md) - Navigate the workflow and its evidence boundaries.
- [Question and scope](rules/01-question-and-scope.md) - Define the decision, behavior, and risk-based target.
- [Baseline](rules/02-baseline.md) - Establish trustworthy tests and repeatable conditions before mutation.
- [Tool selection and configuration](rules/03-tool-selection-and-configuration.md) - Choose a suitable existing tool and record its behavior and scope.
- [Safe execution](rules/04-safe-execution.md) - Isolate source, side effects, and run budgets.
- [Classify outcomes](rules/05-classify-outcomes.md) - Preserve tool-defined categories and inconclusive results.
- [Score and evidence](rules/06-score-and-evidence.md) - Explain denominators, context, and limits.
- [Investigate and improve](rules/07-investigate-and-improve.md) - Review survivors and verify behavior-focused follow-up.
- [Report and repeat](rules/08-report-and-repeat.md) - Preserve reproducible evidence and compare only suitable runs.

### Examples

- [Examples index](examples/README.md) - Explains how to adapt the synthetic record and run template.
- [Synthetic run record](examples/synthetic-run-record.md) - Illustrates raw categories, a tool-specific denominator, limitations, and a follow-up decision. No mutation run was performed.
- [Run record template](examples/run-record-template.md) - A project-neutral checklist for recording a real, project-authorized run.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/mutation-testing
```

Without Augx, read this README and the relevant rules directly. Choose tools, commands, tests, and environments under the consuming project's own requirements and policies.

## Usage

Start with the decision and baseline rules. Select a tool supported by the consuming project's language, runtime, test framework, security policy, and data-handling constraints. Verify its current documentation for outcome and score semantics before interpreting a result.

Search or display the module with Augx:

```sh
augx search "mutation score"
augx show workflows/mutation-testing README.md
augx gui
```

## Boundaries

This module is static guidance. Linking or viewing it does not install a mutation-testing tool, execute tests, inspect a consuming project, enforce a quality gate, or approve a release. The consuming repository's requirements, test policy, security rules, data-handling constraints, and approval authority remain in effect.

## Version

Module version: 1.0.0.

## Character Count: 25,496

The count includes `module.json` and is calculated over every module file with the repository's recursive character-count helper.
