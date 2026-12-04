# Azure Coding Standards

## Overview

Project-agnostic, cross-language guidance for building and operating workloads on Microsoft Azure. This module complements the consuming project's language and framework standards. The project's approved architecture, security and compliance requirements, delivery process, SDK versions, and infrastructure tooling remain authoritative.

## Scope

Use these rules when reviewing Azure identity and permissions, managed identity use, SDK or API calls, data protection, network boundaries, resilience, infrastructure changes, operations, or cost. Apply only the controls relevant to the workload and verify service-specific or version-sensitive details against the linked Microsoft documentation.

Azure is a cloud platform, not a programming language. This module has no language mapping and makes no source-file extension claims. Pair it with the standards for the project's actual language and framework when syntax, package versions, testing tools, or runtime behavior matter.

## Contents

1. `rules/01-identity-and-authorization.md` covers Microsoft Entra identity, Azure RBAC scope, control plane and data plane permissions, role assignments, and privileged access.
2. `rules/02-managed-identities-and-sdk-reliability.md` covers managed identity selection, local development credentials, client lifecycle, Azure SDK and API behavior, pagination, timeouts, retries, idempotency, and errors.
3. `rules/03-data-protection-and-network-boundaries.md` covers Key Vault, secrets, encryption choices, data classification, network segmentation, public access, private endpoints, and safe telemetry.
4. `rules/04-resilience-and-recovery.md` covers reliability targets, dependency failure, availability zones and regions, health, recovery objectives, backups, and recovery drills.
5. `rules/05-infrastructure-change-safety.md` covers Bicep, ARM templates, environment separation, deployment identity, what-if review, drift, resource locks, data retention, and rollback.
6. `rules/06-observability-cost-and-verification.md` covers Azure Monitor, OpenTelemetry, alerting, incident diagnosis, cost ownership, budgets, offline validation, and evidence boundaries.

## Usage

```sh
augx link coding-standards/azure
augx show coding-standards/azure
```

Search tags include Azure, Microsoft Azure, Azure SDK, Azure RBAC, Azure security, Microsoft Entra, managed identities, Key Vault, Bicep, ARM templates, Azure Monitor, and Well-Architected. The module manager can browse its README, rules, and examples as static text.

No Azure CLI, Bicep CLI, SDK, credentials, tenant, subscription, or additional Augx package is required to read or link this guidance. Linking does not execute examples or contact Azure.

## Setup

The module contains static Markdown and JSON files. Choose and configure Azure tools, SDKs, identities, and deployment environments only through the consuming project's normal setup and approval process.

## Examples

- `examples/authorization/workload-blob-reader.role.json` is an illustrative custom role definition with one Blob data-read permission and obvious placeholders for its role identifier and assignable scope.
- `examples/arm/secure-storage-account.json` is an ARM template for a StorageV2 account with HTTPS-only traffic, TLS 1.2 minimum, blob public access disabled, shared-key access disabled, and public network access disabled.

These files are static review material, not approved deployment artifacts. The ARM example intentionally does not create a private endpoint, DNS records, role assignments, backups, or monitoring. A deployment that disables public network access needs an approved private connectivity path before workloads can use the account. Review subscription policy, region availability, identity, data classification, redundancy, retention, cost, network routes, DNS, and recovery before adapting either example. Do not deploy an example without the consuming project's normal approval and change process.

## Design reference

The [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/) helps structure tradeoffs across reliability, security, cost optimization, operational excellence, and performance efficiency. It is a review aid, not a substitute for workload requirements or service documentation.

## Primary Microsoft references

- [Azure identity management and access control best practices](https://learn.microsoft.com/en-us/azure/security/fundamentals/identity-management-best-practices), [Azure RBAC best practices](https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices), and [Azure custom roles](https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles)
- [Managed identity best practice recommendations](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
- [Recommendations for handling transient faults](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/handle-transient-faults)
- [Secure your Azure Key Vault](https://learn.microsoft.com/en-us/azure/key-vault/general/secure-key-vault) and [Azure data encryption at rest](https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-atrest)
- [Architecture strategies for network segmentation](https://learn.microsoft.com/en-us/azure/architecture/framework/security/design-network-segmentation) and [secure Azure Storage](https://learn.microsoft.com/en-us/azure/storage/common/secure-storage)
- [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Bicep best practices](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/best-practices), [Bicep what-if](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if), and [Azure resource locks](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)
- [OpenTelemetry with Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable) and [Azure cost data collection and review](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/collect-review-cost-data)

Microsoft documentation and Azure service capabilities change over time. Recheck current service, SDK, API version, cloud, region, and SKU guidance before implementation.

## Character Count

The verified recursive character count is 42,857 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.
