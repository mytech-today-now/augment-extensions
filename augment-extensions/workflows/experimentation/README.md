# Experimentation Workflow

## Overview

Project-agnostic guidance for comparing prompts, agent strategies, and rule sets with clear hypotheses, controlled variants, and evidence-aware decisions.

This module is static guidance. It does not run experiments, authorize production exposure, install tools, or collect telemetry. The consuming project remains responsible for execution, access, user protections, security, and retention.

## Who this is for

Use this workflow when a team needs to decide whether a prompt, agent approach, or rule set improves a defined task set. It works with different products, providers, risk levels, and evaluation budgets. Adapt the method to the consuming project's policies and the strength of evidence the decision requires.

## Contents

Start with the [rule index](rules/00-index.md), then read the rules that match the planned evaluation:

- [01. Decision, hypothesis, and protocol](rules/01-decision-and-protocol.md)
- [02. Variants and change control](rules/02-variants-and-change-control.md)
- [03. Assignment and execution](rules/03-assignment-and-execution.md)
- [04. Outcomes, review, and uncertainty](rules/04-outcomes-review-and-uncertainty.md)
- [05. Safety, privacy, and operations](rules/05-safety-privacy-and-operations.md)
- [06. Analysis, decision, and rollout](rules/06-analysis-decision-and-rollout.md)
- [Illustrative example index](examples/README.md)
- [Synthetic prompt comparison](examples/synthetic-prompt-comparison.md)

The rules cover the lifecycle from a decision question to a recorded outcome. They distinguish exploratory learning from evidence intended to support rollout and explain where offline, shadow, and live evaluations differ.

## Character Count

The manifest records the recursive character count for the module files. Recalculate that field with the repository's Augx validation and catalog workflow after changing the module.

## Installation

The guidance has no runtime or external tool dependency. Read it directly from a repository checkout, or link it when the Augx CLI is already available:

```bash
augx link workflows/experimentation
```

Linking makes the static rules available to a consuming project. It does not install the Augx CLI, run experiments, or authorize user exposure.

## Practical use

1. Define the decision and intended task population before choosing metrics.
2. Record a baseline, candidate variants, conditions, primary outcome, guardrails, and decision criteria.
3. Preserve exact variant and run versions. Use the least risky evaluation that can inform the decision.
4. Review the evidence, uncertainty, tradeoffs, and limits. Record inconclusive results without changing criteria after seeing them.
5. If a variant is worth advancing, follow the consuming project's separate approval, staged rollout, monitoring, stop, and rollback processes.

For a small, fabricated offline study, see the [synthetic example](examples/synthetic-prompt-comparison.md). Its values and decision are illustrative and are not universal thresholds or statistical guidance.

## Boundaries

- Do not use live users or production data without authorization and required protections from the consuming system.
- Do not bypass existing access, security, safety, privacy, consent, or policy controls.
- Avoid collecting personal data, secrets, or unnecessary model inputs and outputs. Follow the consuming project's retention rules.
- A metric, reviewer score, or statistical result does not by itself prove that a variant is correct, safe, or ready to roll out.
- Keep assignment, eligibility, execution, and production exposure in the application or organization that owns those controls.

## Usage

The module can be read directly from a repository checkout. When the Augx CLI is available, discover, open, browse, and link its static guidance with:

```bash
augx search prompt experiment
augx show workflows/experimentation README.md
augx gui
augx link workflows/experimentation
```

Unlink the guidance with `augx unlink workflows/experimentation`. Linking does not run experiments or install external tools. See the rule index for the document to read before each phase.
