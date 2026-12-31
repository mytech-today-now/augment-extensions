# Access Control Coding Standards

> Version 1.0.0 | Project-agnostic guidance for application authorization and resource access.

## Overview

This module helps teams design, implement, test, and review authorization across application and service boundaries. It covers RBAC, ABAC, ReBAC, policy-as-code, object and tenant checks, privileged actions, and revocation.

This is static developer guidance. It adds no Augx enforcement, selects no provider or engine, and does not replace the consumer's approved policies. Synthetic examples use labeled pseudocode, not production-ready framework code.

## Choose the right guidance

- Use this module for authorization decisions, object scope, tenant boundaries, privilege changes, and tests.
- Use [Security Guidelines](../../domain-rules/security/README.md) for general secure coding, authentication, encryption, input validation, and OWASP coverage.
- Use [Data Protection Coding Standards](../data-protection/README.md) for classification, encryption, key handling, retention, deletion, and logging. Classification does not itself grant access.

## Usage

```sh
augx link coding-standards/access-control
augx search access-control
augx show coding-standards/access-control README.md
```

In `augx gui`, search for Access Control Standards, confirm its canonical ID and version, then browse static text. The GUI does not execute or enforce the guidance.

## Setup

No runtime, framework, policy engine, provider, or additional dependency is required to read or link this static module. The consuming project's supported stack and policies remain authoritative.

## Contents

| Rule | Use it for |
|---|---|
| [Authorization foundations](rules/01-authorization-foundations.md) | Decision inputs, trusted enforcement, deny-by-default, and safe failure |
| [RBAC](rules/02-rbac.md) | Permission roles, role assignment, hierarchy, separation of duties, and delegation |
| [ABAC](rules/03-abac.md) | Attribute sources, provenance, freshness, and safe evaluation |
| [ReBAC](rules/04-rebac.md) | Relationship meaning, traversal bounds, consistency, and revocation |
| [Policy-as-code](rules/05-policy-as-code.md) | Review, validation, testing, rollout, rollback, and decision logging |
| [Object and tenant authorization](rules/06-object-and-tenant-authorization.md) | IDOR, tenant isolation, collections, nested resources, and mass assignment |
| [Privileged actions](rules/07-privileged-actions.md) | Privilege escalation, delegation, service identities, asynchronous jobs, and confused deputies |
| [Caching and operations](rules/08-caching-revocation-and-operations.md) | Decision caches, revocation, concurrent changes, and privacy-conscious logs |
| [Review and testing](rules/09-review-and-testing.md) | Threat review, positive and negative tests, and evidence |

## Examples

See [Examples](examples/README.md) for a synthetic resource-access review, policy test matrix, and code-review checklist. Every example shows both permitted and denied cases and identifies its trust boundary.

## Apply the guidance

1. Read the consumer's identity, resource, tenant, policy, and revocation requirements.
2. Identify every entry point and operation, including collections, exports, jobs, and administrative flows.
3. Choose the simplest suitable model and separate trusted inputs from client data.
4. Test allowed and denied cases, verify deployed behavior, and review permissions and logs after rollout.

No policy language or product is a universal standard. Follow current authoritative documentation for the selected implementation. See [Sources](sources.md).

## Character count

Character Count: ~48,524

The count includes every file in this module directory. `module.json` and `metadata.json` declare the same verified total.
