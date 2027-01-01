# Performance Testing Workflow

Project-agnostic guidance for planning, running, evaluating, and recording performance tests with measurable criteria and defensible decisions.

## Overview

This workflow helps teams answer a performance question with a controlled scenario and evidence that matches the question. It covers load tests at expected demand, stress tests beyond expected demand, and soak tests that sustain an agreed workload to reveal degradation. It also explains how to define criteria from project decisions, compare a candidate with a suitable baseline, stop an unsafe run, and report uncertainty honestly.

The consuming project owns its service objectives, capacity expectations, approval process, risk limits, tool choices, and release decisions. This module does not set universal latency or throughput targets.

## Who this is for

Use these rules when a service or other system needs a performance evaluation. They are for the people who define the question and workload, operate or observe the run, own the system, approve risk, and review the evidence. One person may fill more than one role, but ownership and approval must be explicit when a run can affect others.

## Select the test type

| Test | Question it answers | What the result means |
|---|---|---|
| Load | Does a representative workload meet project criteria at expected and agreed peak demand? | Evidence about normal-load acceptance under the recorded conditions. |
| Stress | Where does capacity behavior change as demand moves beyond expected levels, and how does the system recover? | Evidence about a boundary, degradation, failure behavior, and recovery. It does not establish normal-load acceptance. |
| Soak | Does an agreed workload remain stable when sustained long enough to reveal degradation? | Evidence about time-related behavior such as resource growth, leaks, queue accumulation, or instability. |

A project may need more than one test type. Choose each scenario to answer a stated question, and keep its acceptance criteria separate from other scenarios.

## Workflow

1. Read the applicable rules and state the system behavior, risk, test question, owner, approver, and scope.
2. Define a representative or intentionally bounded workload, valid environment, safe data, instrumentation, comparison conditions, and project-approved thresholds.
3. Confirm authorization, monitoring, load limits, stop conditions, and cancellation and recovery steps before generating load.
4. Run only the approved scenario. Observe the system and dependencies, stop when a guardrail is reached, then restore and check system health.
5. Compare results only when baseline conditions are materially consistent. Record the evidence and choose pass, fail, inconclusive, or not run for the stated objective.
6. Review and retain the scenario and result according to the consuming project's approved process. Revisit stale scenarios when the system or its objectives change.

## Contents

### Rules

- [Plan the question and authorization](rules/01-plan-and-authorize.md) - Select test scope, owner, approval, boundaries, and the right test type.
- [Define the scenario and instrumentation](rules/02-scenario-and-instrumentation.md) - Make the workload reproducible and measurements interpretable.
- [Set criteria and dispositions](rules/03-criteria-and-outcomes.md) - Use project-owned thresholds and distinct result states.
- [Run, observe, and recover](rules/04-run-and-recover.md) - Bound execution and handle cancellation, cleanup, and health checks.
- [Compare a baseline and detect regressions](rules/05-baseline-and-regression.md) - Account for comparability, repeats, noise, and drift.
- [Record, review, and maintain evidence](rules/06-record-and-maintain.md) - Keep a useful decision record and refresh stale scenarios.

## Example

The [synthetic performance run record](examples/synthetic-performance-run-record.md) shows a normal-load pass, a normal-load failure, stress capacity discovery, an inconclusive soak comparison, and a test that was not run. Every invented value is labeled synthetic. The record is a format illustration, not a target or recommendation.

## Safety and boundaries

Default to an approved, isolated non-production environment with synthetic or otherwise approved test data. A test that could affect production, shared infrastructure, a third-party service, or other users requires explicit authorization and bounded execution. Automation does not make a run safe by itself.

This module is static guidance. Linking it does not install a load generator, start a workload, configure monitoring or CI, authorize a test, validate an SLO, or guarantee that a release is safe.

## Installation

Link the module into a consuming project:

```sh
augx link workflows/performance-testing
```

## Usage

Read the README and the rules relevant to the scenario. Without Augx, use these files directly. Search for the module or browse its static assets with the existing Augx commands:

```sh
augx search "performance testing"
augx show workflows/performance-testing README.md
augx gui
```

The consuming project remains the source of truth for tools, criteria, permissions, operational limits, and final decisions.

## Version

Module version: 1.0.0.

## Character Count: 33639

The count includes `module.json` and is calculated over every file with the repository's recursive module character-count helper.
