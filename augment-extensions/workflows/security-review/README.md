# Security Review Workflow

Project-agnostic guidance for reviewing software changes for security risks, secret exposure, dependency changes, and AI-generated code.

## Overview

Use this workflow to make a proportionate, evidence-based review of a change. Start with the change's purpose and trust boundaries, then review secret-scanning evidence, dependency changes, and any AI-generated code. Record the evidence, unresolved risks, and outcome in the repository's established review or task record.

This module provides static guidance only. It does not run a scanner, install tools, set a risk score, define approval roles, or replace the consuming repository's security policies. Follow the repository's existing security rules for implementation-specific controls. The linked [Security Guidelines](../../domain-rules/security/README.md) module is one example of complementary coding guidance.

## Workflow

1. Read the repository's security, contribution, review, and incident instructions. Identify the change and the evidence the repository expects.
2. Describe important data and assets, entry points, trust boundaries, relevant actors, plausible abuse cases, existing controls, and unresolved risks. Keep the analysis proportional to the change.
3. Use the repository's configured secret scanner or documented review process. Treat possible findings carefully and report them without copying sensitive values.
4. Review added, upgraded, or materially changed dependencies against the project's documented tooling and policy.
5. Review AI-generated code to the same standard as other code. Verify behavior and security properties with the project's established checks.
6. Record what was reviewed, the commands or evidence used, exceptions, follow-ups, and a clear outcome.

## Review outcomes

Use the repository's existing review terms when they are defined. If there is no established vocabulary, record one of these outcomes and explain it:

- **Accept** when the required review evidence is present and no unresolved issue prevents the change from meeting repository policy.
- **Request changes** when concrete remediation or additional evidence is needed before the review can be accepted.
- **Escalate** when a meaningful unresolved risk or suspected exposure needs the repository's established security or incident process.

An outcome records a review decision. It is not a guarantee that the change is free of vulnerabilities.

## Contents

- [Scope and lightweight threat modeling](rules/01-scope-and-threat-model.md)
- [Secret-scanning review gates](rules/02-secret-scanning.md)
- [Dependency review](rules/03-dependency-review.md)
- [Reviewing AI-generated code](rules/04-ai-generated-code.md)
- [Example review record](examples/security-review-record.md)

## Installation

Link the static guidance into the consuming project:

```sh
augx link workflows/security-review
```

This does not install or configure a scanner, run a review, or change project policy.

## Usage

Search, inspect, and link the static guidance with Augx:

```sh
augx search "security review"
augx show workflows/security-review README.md
augx link workflows/security-review
```

The terminal GUI can search for this workflow, display its description, browse its declared rules and example, and link or unlink it using the same controls as other workflow modules. Linking does not run a security review or change the consuming project's policies.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 16,783 characters. The measured count is maintained in `augment.characterCount` in [module.json](module.json).
