# Agent Observability Workflow

Project-agnostic guidance for recording useful run events, material agent decisions, and usage or cost data while limiting sensitive collection.

## Overview

Use this workflow when an AI agent or long-running harness needs a lightweight record of what happened, how important choices were made, and what usage data is available. The guidance is provider-neutral and leaves event formats and operational policies to the project that owns the agent or harness.

This module is static written guidance. Linking or browsing it does not collect telemetry, enforce schemas, connect to providers, run agents, install tools, or automatically monitor a system.

## Who this is for

This module is for engineers, platform teams, and agent developers designing run records for background jobs, multi-step agents, evaluations, or tool-enabled workflows. Use only the rules relevant to the system and data being handled.

## Contents

Start with the [rule index](rules/00-index.md), then use the focused guidance:

- [01. Structured events](rules/01-structured-events.md) - Lifecycle events, stable names, useful fields, bounded attributes, and sampling.
- [02. Decision traces](rules/02-decision-traces.md) - Concise, auditable summaries that do not store hidden chain-of-thought.
- [03. Usage and cost](rules/03-usage-and-cost.md) - Provider or local usage provenance, missing data, estimates, and safe aggregation.
- [04. Privacy and operations](rules/04-privacy-and-operations.md) - Data minimization, redaction, access, retention, and failure handling.

See the [examples index](examples/README.md) for a synthetic run record and a synthetic missing-usage review.

## Practical use

1. Identify which decisions and run failures operators need to understand.
2. Select a small set of stable events and fields that fit the consuming project's requirements.
3. Decide where sensitive values are removed, who can read records, and which approved retention and deletion rules apply.
4. Record what usage sources actually provide. Mark estimates and unavailable values instead of presenting them as exact.
5. Review the record format against real failure and cancellation scenarios using synthetic data before enabling collection.

The examples demonstrate field choices, not a required schema or production policy. All identifiers, counts, dates, outcomes, and amounts in them are fictional.

## Boundaries and ownership

- The module does not define a universal logging schema, collection service, retention period, alert threshold, model price, compliance guarantee, or budget.
- The consuming project owns provider configuration, access controls, retention and deletion policy, budgets, alert thresholds, and production approval.
- Linking guidance does not change an application or start telemetry. Teams implement and approve any collection separately.
- Do not record secrets, access tokens, credentials, personal data, or sensitive customer content. Avoid raw prompts, responses, and tool output by default.
- Keep a logging failure distinct from the agent or harness operation result. Follow an explicit consuming-project policy for telemetry failure behavior.

## Installation

Link the static module with the Augx CLI:

```bash
augx link workflows/observability
```

No runtime setup is required. Unlink the guidance with `augx unlink workflows/observability`.

## Usage

```bash
augx search observability
augx show workflows/observability README.md
augx gui
```

In the generic GUI, search for observability, open the module details, and browse the declared README, rule, and example assets. Browsing displays static text only.

## Character Count

The manifest records the recursive character count for all module files, including the manifest. Recalculate it with the repository's Augx validator after changing any module file.
