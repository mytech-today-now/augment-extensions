# Google Cloud Coding Standards

## Overview

Project-agnostic, cross-language guidance for building and operating workloads on Google Cloud. This module complements the consuming project's language and framework standards. The project's approved architecture, organization policies, security and compliance requirements, delivery process, service choices, supported SDKs, and infrastructure tooling remain authoritative.

## Scope and identity

Use these rules when reviewing Google Cloud resource hierarchy, IAM, workload identity, API calls, data protection, reliability, infrastructure changes, operations, or cost. Apply only controls relevant to the workload. Check service-specific and version-sensitive behavior against current Google Cloud documentation.

The canonical, filesystem-safe module ID is `coding-standards/google-cloud`. Search aliases include Google Cloud, Google Cloud Services, GCP, and GCS. GCS is also commonly used to mean Google Cloud Storage. Here it is only a search alias for the broader Google Cloud platform module. Cloud Storage appears as one service-specific example; this is not a Storage-only module and there is no second GCS module.

Google Cloud is a platform, not a programming language. This module declares no language mapping or source-file extensions. Pair it with the standards for the project's actual language and framework when syntax, package versions, client library behavior, or runtime details matter.

## Contents

1. `rules/01-resource-hierarchy-and-iam.md` covers organization, folder, and project boundaries, inherited policy, least-privilege IAM, service accounts, and access review.
2. `rules/02-authentication-and-api-reliability.md` covers Application Default Credentials (ADC), local identity, workload identity federation, client lifecycle, pagination, deadlines, quotas, retries, idempotency, and errors.
3. `rules/03-data-protection-and-network-boundaries.md` covers classification, encryption, Secret Manager, service-specific storage access, network paths, and sensitive telemetry.
4. `rules/04-resilience-and-recovery.md` covers workload targets, failure domains, quotas, asynchronous duplicates, backups, restore exercises, and recovery choices.
5. `rules/05-infrastructure-change-safety.md` covers reviewed desired state, infrastructure tool choice, protected state, CI identity, rollout, drift, and destructive changes.
6. `rules/06-operations-observability-and-cost.md` covers logging, metrics, traces, audit, incident response, budget alerts, cost attribution, quotas, and validation evidence.

## Installation and setup

```sh
augx link coding-standards/google-cloud
augx show coding-standards/google-cloud
```

## Usage

In `augx gui`, search Google Cloud, Google Cloud Services, GCP, or GCS to inspect metadata, browse the README, rules, and examples as static text, and manage this module independently. The same terms are searchable through the normal CLI metadata search.

Browsing and linking require no Google account, authenticated `gcloud` configuration, cloud SDK, credentials, billable project, or network access. Linking does not execute examples or contact Google Cloud.

## Examples

- `examples/iam/project-log-writer.tf` grants one existing workload service account the project-level `roles/logging.logWriter` role. Use this only when the workload directly writes to the Cloud Logging API; applications that emit logs for a managed runtime to collect usually do not need this grant.
- `examples/storage/private-object-ingest.tf` creates a Cloud Storage bucket with uniform bucket-level access and public access prevention, then grants one existing service account `roles/storage.objectCreator` on that bucket. It cannot read, list, or delete objects through that role.

Both files are static Terraform review material, not approved or production-ready deployments. Their provider uses ADC when run, their variables have no defaults, and adapting or applying either file requires the consuming project's normal review and approval. The Storage example needs a globally unique bucket name and a supported location. It does not configure a private network path, customer-managed encryption key, retention, lifecycle, backup, monitoring, or recovery. Add those controls only when workload policy and requirements call for them. `prevent_destroy` protects the example bucket from an accidental Terraform destroy; it is not a retention policy or backup.

## Design reference

The [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework) organizes tradeoffs across operational excellence, security, reliability, performance, cost, and sustainability. It is a review aid, not a substitute for workload requirements or service documentation.

## Primary Google Cloud references

- [Resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy), [using resource hierarchy for access control](https://cloud.google.com/iam/docs/resource-hierarchy-access-control), and [using IAM securely](https://cloud.google.com/iam/docs/using-iam-securely)
- [Application Default Credentials](https://cloud.google.com/docs/authentication/application-default-credentials), [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation), and [service account security](https://cloud.google.com/iam/docs/best-practices-service-accounts)
- [Cloud API troubleshooting](https://cloud.google.com/apis/docs/troubleshooting) and service-specific [Cloud Storage retry strategy](https://cloud.google.com/storage/docs/retry-strategy)
- [Secret Manager best practices](https://cloud.google.com/secret-manager/docs/best-practices), [default encryption](https://cloud.google.com/docs/security/encryption/default-encryption), and [VPC Service Controls](https://cloud.google.com/vpc-service-controls/docs/overview)
- [Cloud Storage uniform bucket-level access](https://cloud.google.com/storage/docs/using-uniform-bucket-level-access), [public access prevention](https://cloud.google.com/storage/docs/public-access-prevention), and [object versioning](https://cloud.google.com/storage/docs/object-versioning)
- [Google Cloud reliability guidance](https://cloud.google.com/architecture/framework/reliability), [Cloud Audit Logs](https://cloud.google.com/logging/docs/audit), [Cloud Monitoring SLOs](https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring), [Cloud Billing budgets](https://cloud.google.com/billing/docs/how-to/budgets), and [quotas](https://cloud.google.com/docs/quotas/view-manage)
- Official [Terraform Google provider documentation for Cloud Storage buckets](https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/storage_bucket), [Cloud Storage IAM](https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/storage_bucket_iam), and [project IAM](https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/google_project_iam)

Google Cloud services and client libraries change over time. Recheck the current service, region, API, client library, IAM roles, organization constraints, and selected provider documentation before implementation.

## Character Count

The verified recursive character count is 38,983 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.
