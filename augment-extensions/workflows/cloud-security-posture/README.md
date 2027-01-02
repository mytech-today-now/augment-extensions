# Cloud Security Posture Management Workflow

Project-agnostic guidance for continuously assessing cloud configuration risks and routing approved, evidence-backed remediation through verification and drift review.

## Overview

Use this workflow to define an authorized inventory and assessment scope, evaluate configuration against explicit policy versions, and manage findings through owner decisions and verified closure. It covers misconfigurations, excessive permissions, and unintended public exposure while distinguishing observed settings from inferred reachability or impact.

This module is static guidance. It does not connect to cloud providers, inventory accounts, scan resources, evaluate a live policy, create tickets, approve risk, or change cloud configuration. Assessment is read-only by default. Any real assessment requires approved scope and methods. Any real remediation requires explicit authorization and the consuming project's change controls.

## Lifecycle

1. Define authorized accounts, projects, subscriptions, resources, environments, owners, data sources, and assessment limits.
2. Select explicit, versioned policies or benchmarks and record the evaluated scope and coverage.
3. Capture evidence with provenance, observation time, confidence, and limitations. Do not collect credentials or unnecessary sensitive data.
4. Validate findings, distinguish facts from inferences, and prioritize with local impact and exposure context.
5. Route each finding to an accountable owner. Keep approved exceptions bounded, reviewed, and distinct from remediation.
6. Plan authorized changes with blast-radius analysis, staged rollout, testing, monitoring, rollback, and evidence retention.
7. Independently verify the intended state and reassess for recurrence, scope change, and configuration drift.

## Contents

### Rules

- [00. Workflow index](rules/00-index.md) summarizes scope, safety boundaries, and the lifecycle.
- [01. Scope and authorization](rules/01-scope-and-authorization.md) defines inventory, ownership, source authority, and read-only assessment boundaries.
- [02. Policy and evidence](rules/02-policy-and-evidence.md) records policy versions, assessment coverage, evidence, confidence, and gaps.
- [03. Detect and prioritize](rules/03-detect-and-prioritize.md) handles configuration risks and contextual prioritization.
- [04. Owners and exceptions](rules/04-owners-and-exceptions.md) makes routing, decisions, and temporary risk acceptance accountable.
- [05. Remediate and verify](rules/05-remediate-and-verify.md) bounds approved rollout, rollback, independent verification, and closure.
- [06. Continuous review and audit](rules/06-continuous-review-and-audit.md) covers reassessment, drift, records, privacy, and program measures.

### Examples

- [Finding record template](examples/cloud-posture-finding-template.md) is an adaptable, non-binding record structure.
- [Synthetic cloud posture lifecycle](examples/synthetic-cloud-posture-lifecycle.md) follows fabricated observations through triage, a bounded exception, approved remediation, verification, and reassessment.

## Related guidance

- [Access Control Coding Standards](../../coding-standards/access-control/README.md) provides deeper authorization design guidance. It does not assess cloud resources.
- [Security Review Workflow](../security-review/README.md) supports change-focused security review. It does not replace ongoing configuration assessment.

Use each module for its own scope. Follow the consuming project's authority for cloud access, evidence handling, risk acceptance, and change decisions.

## Installation

Link the static guidance into a consuming project:

```sh
augx link workflows/cloud-security-posture
```

## Usage

Search and inspect the module:

```sh
augx search "cloud security posture"
augx search "cloud-security-posture"
augx show workflows/cloud-security-posture
augx show workflows/cloud-security-posture rules/00-index.md
augx gui
```

In the GUI, browse module details, then open the README, rules, and examples from the declared content list. Linking supplies written guidance only; it does not configure cloud access, start an assessment, or authorize a change.

## Limits

Inventory and assessment quality depend on authorized source coverage, freshness, and policy applicability. A missing observation is not proof that a resource is safe. A policy result does not establish exploitability or public reachability unless that condition was separately verified. A completed remediation plan or passing fixture does not prove a live cloud state. This guidance does not guarantee security, compliance, or certification.

## Version

Module version: 1.0.0.

## Character Count

Character Count: 41,985 characters. The canonical recursive count is maintained in `augment.characterCount` in [module.json](module.json) and verified by the module validator.
