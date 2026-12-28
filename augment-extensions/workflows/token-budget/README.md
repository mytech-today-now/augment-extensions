# Token Budget Workflow

Project-agnostic guidance for planning AI-assisted work within token, cost, time, and tool-call constraints. It covers estimation, explicit limits, usage records, safe context compaction, scope reduction, and budget-aware review.

## Overview

Use this module to make resource limits visible before work starts and keep enough evidence to finish or hand off safely. It helps distinguish a context window from per-call limits and task budgets, and separates token estimates from measured usage and monetary cost.

The module contains static guidance and templates. It does not read provider meters, count tokens, enforce runtime limits, change billing, or guarantee savings. Apply the consuming project's instructions and the current provider or model documentation when a live limit or price matters.

## Key Benefits

- Reserve effort for acceptance criteria, high-risk review, and required verification.
- Record assumptions and uncertainty instead of presenting estimates as exact counts.
- Preserve decisions, source references, budget state, and next actions when compacting context.
- Stop safely or reduce optional scope when a limit is near or reached.
- Report measured, estimated, unknown, passed, failed, and unverified states separately.

## Installation

```bash
augx link workflows/token-budget
```

No additional setup is required. To browse the module through the CLI or GUI, start with:

```bash
augx search token budgeting
augx show workflows/token-budget README.md
augx gui
```

The CLI is optional. In a project without Augx installed, read the linked rule files directly or copy the task ledger and handoff patterns into the project's existing workflow.

## Usage

1. Read [budget planning and estimation](rules/01-budget-planning-and-estimation.md) and identify which limits are known, estimated, or unspecified.
2. Record the accepted objective, acceptance criteria, budget scope, assumptions, estimates, safety margin, warning point, and stop condition.
3. Track decisions, completed work, verification, and usage evidence in a concise [task ledger](rules/02-usage-ledger-and-task-state.md).
4. Compact early when needed using [safe context compaction](rules/03-safe-context-compaction.md), keeping original source references available.
5. Follow [graceful degradation and review](rules/04-graceful-degradation-and-review.md) when resources tighten, and report incomplete or unverified work plainly.

## Contents

### Rules

- [01-budget-planning-and-estimation.md](rules/01-budget-planning-and-estimation.md) - Separate resource limits, estimate likely and high-case usage, and reserve work by phase.
- [02-usage-ledger-and-task-state.md](rules/02-usage-ledger-and-task-state.md) - Track evidence-backed usage and preserve task state without turning assumptions into facts.
- [03-safe-context-compaction.md](rules/03-safe-context-compaction.md) - Create resumable handoffs that retain constraints, evidence, and budget state.
- [04-graceful-degradation-and-review.md](rules/04-graceful-degradation-and-review.md) - Reduce optional work, stop at hard limits, and prioritize risk-based review.

### Examples

See the [examples index](examples/README.md) for a bounded task plan, a compacted handoff, and a hard-limit stop. All budgets, evidence, project names, and outcomes in those files are fictional illustrations, not universal thresholds or measurements.

## Boundaries

- Treat provider limits and prices as current external facts. Verify them from an authoritative source when the task depends on them.
- A local estimate or sample ledger is not a provider meter and does not prove completion, safety, or savings.
- Do not silently enlarge an accepted hard cap, reset consumed usage, or omit required acceptance criteria to fit a budget.
- Do not put secrets, credentials, or private chain-of-thought in a task ledger or handoff.

## Version

1.0.0

## Character Count

~26,794 characters across all module files, including the manifest.
