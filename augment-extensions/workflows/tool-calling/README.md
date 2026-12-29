# Tool Calling Workflow

Project-agnostic guidance for designing, validating, authorizing, executing, and observing tools exposed to AI agents. It covers provider-neutral contracts and the trusted application boundary where a proposed call becomes an action.

## Overview

An agent tool call is a proposal from a model. It is not proof that the tool exists, that the arguments are safe, that the caller has permission, or that an action completed. Keep tool selection, argument validation, authorization, execution, and completion evidence as distinct application-controlled steps.

Use this module when an application lets a model select or invoke a function, API, command, database operation, file operation, or other capability. The guidance applies across model providers. Provider adapters may use different schemas and response envelopes; map them into the consuming system's trusted internal contract and follow current official provider documentation for the adapter in use.

## Scope and boundaries

This module is static guidance with a synthetic, in-memory example. It does not implement a tool executor, install a provider SDK, grant capabilities, define a universal human-approval threshold, or prescribe numeric limits. The consuming application owns identity, policy, limits, execution isolation, and any required independent verification. A valid schema does not authorize an action, and a successful tool response does not by itself prove the intended real-world outcome.

## Contents

### Rules

- [00-index.md](rules/00-index.md) - Start here for the call lifecycle and rule map.
- [01-contracts-and-selection.md](rules/01-contracts-and-selection.md) - Design narrow contracts and handle unavailable or stale definitions.
- [02-validation-and-authorization.md](rules/02-validation-and-authorization.md) - Validate untrusted proposals and enforce permissions in trusted code.
- [03-execution-and-control-flow.md](rules/03-execution-and-control-flow.md) - Bound execution, retries, concurrency, cancellation, side effects, and verification.
- [04-errors-and-recovery.md](rules/04-errors-and-recovery.md) - Return typed, bounded failures and recover without hiding uncertainty.
- [05-observability-and-privacy.md](rules/05-observability-and-privacy.md) - Correlate events while minimizing sensitive telemetry.
- [06-testing-and-evaluation.md](rules/06-testing-and-evaluation.md) - Test contracts, denial paths, recovery, output handling, and evidence limits.

### Example

See [examples/README.md](examples/README.md) for a self-contained in-memory lookup that shows a permitted result, a denied proposal, safe error handling, and concise event records. Every value and outcome is fictional. No provider, network, filesystem, or external service is used.

### Sources

[sources.md](sources.md) records the primary OWASP references used for general application security and prompt-injection guidance, with access dates. No provider-specific behavior or protocol guarantee is asserted here.

## Installation

```bash
augx link workflows/tool-calling
```

No runtime setup is required. Linking adds static guidance to the consuming project. It does not install a provider integration, executor, or permission policy.

## Usage

1. Read the [index](rules/00-index.md), then select the rules for the current design or review.
2. Inventory each tool's identity, schema, result, side effects, caller, and trusted execution boundary.
3. Keep the model's proposal separate from server-owned identity, capabilities, policy, and limits.
4. Define terminal and uncertain outcomes before adding retries or reporting completion.
5. Test observable behavior with synthetic fixtures, then verify production controls and provider adapters in their actual environment.

To browse the module:

```bash
augx link workflows/tool-calling
augx show workflows/tool-calling rules/00-index.md
augx gui
```

## Character Count

~36,954 characters across all module files, including the manifest.
