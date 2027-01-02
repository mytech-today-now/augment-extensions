# Security Architecture Review Workflow

## Overview

This module provides static, project-agnostic guidance for reviewing system and application architecture against least privilege, defense in depth, and zero trust principles. It helps reviewers scope the review, map important paths and boundaries, evaluate evidence, record design concerns and questions, and track decisions and follow-up.

The workflow adapts to the consuming project's architecture, asset criticality, risk vocabulary, approval process, regulatory scope, evidence, and policies. It does not prescribe a universal risk score, review role, deadline, approval chain, retention period, or technology.

## Scope and boundaries

Use this workflow for a new system or a material architecture change, such as a new external integration, sensitive data flow, trust boundary, privileged capability, identity model, or control plane. For a low-impact change, use the triage path in [scope and evidence](rules/01-scope-and-evidence.md) and record why a full review is not warranted.

This workflow focuses on architecture and principle-level design. [Threat Modeling](../threat-modeling/README.md) provides deeper threat enumeration and mitigation analysis. [Access Control Review](../access-control-review/README.md) covers detailed authorization lifecycle and enforcement. [Security Review](../security-review/README.md) covers change-level code, secrets, and dependency review. [Vulnerability Management](../vulnerability-management/README.md) covers finding intake, remediation, verification, and closure. Link or consult each module when its distinct work applies.

## Review workflow

1. [Scope the review and collect evidence](rules/01-scope-and-evidence.md). Record triggers, boundaries, evidence sources actually examined, and the limits of the review.
2. [Map architecture context](rules/02-map-architecture.md). Identify assets and data, components, dependencies, actors, identities, interfaces, flows, trust boundaries, deployment zones, privileged paths, and assumptions.
3. Assess [least privilege](rules/03-least-privilege.md), [defense in depth](rules/04-defense-in-depth.md), and [zero trust](rules/05-zero-trust.md) against relevant scenarios and examined evidence.
4. [Record findings, decisions, and follow-up](rules/06-findings-decisions-follow-up.md). Keep confirmed weaknesses distinct from questions and unverified claims, and use local decision terms.

## Contents

- [Rules index](rules/00-index.md) maps the stages and their handoffs.
- [Examples guide](examples/README.md) explains safe adaptation of the synthetic materials.
- [Synthetic architecture review](examples/synthetic-architecture-review.md) demonstrates evidence limits, principle-level observations, an open finding, and residual risk.
- [Architecture review record template](examples/architecture-review-record-template.md) provides optional fields for a consuming project's own record.
- [Sources](sources.md) lists checked primary references and explains their limited role in this workflow.

## Installation

Link the static guidance with Augx:

```sh
augx link workflows/security-architecture-review
```

## Usage

Search, inspect, or browse its declared Markdown assets:

```sh
augx search "security architecture review"
augx show workflows/security-architecture-review README.md
augx gui
```

The generic Augx GUI lists the module under Workflows and lets users browse its declared assets. Linking and browsing only make guidance available to a consuming project. They do not perform a review or change that project's security configuration.

## Privacy and safe use

Keep review evidence and records within the consuming project's classification, access, retention, disclosure, and incident procedures. Do not use real credentials, customer data, private production architecture, or identifying incident details in examples. This module does not authorize access, testing, scanning, exploitation, or other activity against systems or assets.

## Limitations

This is static guidance. It does not perform an architecture review, access a system, run a scanner, enforce policy, approve risk, certify compliance, or prove security. A review outcome describes only its stated scope, evidence, assumptions, and limitations. The consuming project's policy, risk decisions, approval process, regulatory interpretation, and technology choices remain authoritative.

## Version

Module version: 1.0.0.

## Character Count

The verified recursive character count, including this README and the manifest, is maintained in `augment.characterCount` in [module.json](module.json).
