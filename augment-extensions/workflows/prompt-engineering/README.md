# Prompt Engineering Workflow

Project-agnostic guidance for designing, evaluating, versioning, and maintaining prompts and multi-tool rule sets for AI coding agents.

## Overview

Use this workflow to turn a user goal into a testable prompt contract, preserve a representative evaluation set, compare a changed prompt with a retained baseline, and decide whether the change is ready to adopt. It covers prompt content and the rule adapters that distribute shared instructions to different tools.

Evaluation evidence describes only the prompt, model, tool configuration, dataset, and date recorded for that evaluation. It may not transfer to another model or tool version. Static guidance, a passing fixture, or a single favorable response does not guarantee safety, quality, compatibility, or production readiness.

## Key Benefits

- Make scope, allowed actions, assumptions, acceptance criteria, output contracts, and safe fallbacks explicit.
- Turn each acceptance criterion into observable evaluation cases, including ambiguous, adversarial, and failure paths.
- Retain a comparable baseline and a rollback path when prompt behavior changes.
- Keep canonical instructions separate from tool-specific file placement and syntax.
- Preserve privacy and report exactly which evaluation methods ran.

## Installation

Link the static workflow guidance in the consuming project:

~~~bash
augx link workflows/prompt-engineering
~~~

No provider, runtime, package, or credential setup is required. To find or browse the module, use:

~~~bash
augx search "prompt evaluation"
augx show workflows/prompt-engineering README.md
augx gui
~~~

## Usage

1. Read [prompt contracts](rules/01-prompt-contracts.md) and fill in the [prompt contract template](templates/prompt-contract.md).
2. Link each acceptance criterion to cases and pass conditions using [evaluation and regression](rules/02-evaluation-and-regression.md).
3. Record the prompt identity, behavior change, compatibility impact, evidence, adoption decision, and rollback reference using [versioning and change control](rules/03-versioning-and-change-control.md).
4. Keep the shared instruction canonical and review each target adapter using [multi-tool rule sets](rules/04-multi-tool-rule-sets.md).
5. Check [security, privacy, and evidence](rules/05-security-privacy-and-evidence.md) before storing prompts, fixtures, outputs, or results.
6. Compare the method with the [prompt change example](examples/prompt-change-and-evaluation.md) and [multi-tool adaptation example](examples/multi-tool-adaptation.md). Both are fictional illustrations.

For broader agent lifecycle and tool contracts, see [Agent Engineering](../agent-engineering/README.md). For context and usage constraints, see [Token Budget](../token-budget/README.md). For Augx export and mirror mechanics, see [Cross-Platform Distribution](../cross-platform/README.md).

## Contents

### Rules

- [01-prompt-contracts.md](rules/01-prompt-contracts.md) defines the goal, trust boundaries, inputs, tools, constraints, acceptance criteria, output, and fallback behavior.
- [02-evaluation-and-regression.md](rules/02-evaluation-and-regression.md) builds retained cases, separates evaluation methods, and gates adoption on comparable evidence.
- [03-versioning-and-change-control.md](rules/03-versioning-and-change-control.md) identifies prompt artifacts and records behavior changes, compatibility, results, and rollback.
- [04-multi-tool-rule-sets.md](rules/04-multi-tool-rule-sets.md) maintains canonical guidance, scoped adapters, and a repeatable drift review.
- [05-security-privacy-and-evidence.md](rules/05-security-privacy-and-evidence.md) sets trust, privacy, safe-stop, and evidence reporting boundaries.

### Template

- [prompt-contract.md](templates/prompt-contract.md) is a reusable brief and contract for one prompt or shared instruction set.

### Examples

- [Examples index](examples/README.md) links a complete illustrative prompt change, evaluation case set, result record, and multi-tool adaptation.

## Boundaries and Limitations

- This module is static guidance. It does not run prompts, call model providers, execute evaluation suites, distribute tool rules, or approve changes.
- An evaluation result applies only to the exact prompt version, adapters, model and tool configuration, data, method, and date that were recorded.
- Deterministic checks can verify fixed contracts and formats. Human review and model-judged rubrics answer different questions and have their own limits.
- A favorable result does not prove all future inputs are safe or correct. Keep unresolved cases visible and block adoption when a required acceptance criterion fails.
- Follow the consuming project's higher-priority instructions, security requirements, privacy rules, and tool permissions.

## Version

1.0.0

## Character Count

37,680 characters across all module files, including the manifest.
