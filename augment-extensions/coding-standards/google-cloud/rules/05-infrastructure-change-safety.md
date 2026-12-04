# Infrastructure Change Safety

Manage cloud resources through the consuming project's approved infrastructure tool and review process. Desired state, state storage, deployment identity, and the plan for an unsafe or partial change are part of the change itself.

## Make desired state reviewable

- Use the project-selected and version-controlled tool, such as Terraform, Config Connector, or another supported deployment system. Do not mix competing owners for the same IAM policy or resource fields.
- Pin and review provider, module, and tool versions using the consuming project's upgrade policy. Check provider documentation for resource replacement behavior, defaults, import and deletion behavior, and service API versions.
- Keep environment-specific project IDs, regions, and sensitive values in approved configuration sources. Do not put credentials or secret values in source, generated plans, example defaults, or ordinary state outputs.
- Store state in an approved backend with access controls, encryption, recovery, locking or concurrency control where supported, and version retention. Marking a value as sensitive hides display in some tools; it does not necessarily remove it from state or logs.
- Review a plan for project scope, IAM grants, public access, network changes, resource replacement, data deletion, API enablement, costs, and dependencies. A clean syntax check is not approval to apply.

## Protect deployment identity and rollout

- Use a dedicated, short-lived deployment identity. For external CI, prefer Workload Identity Federation with narrowly mapped claims and protected workflow triggers. Do not store service-account keys in repository or CI variables when federation is available.
- Separate plan and apply privileges where the workflow supports it. Require human review for production, high-scope IAM, organization policy, data-bearing resources, and destructive actions.
- Apply changes in a lower-risk environment first when the change affects shared policy or service behavior. Compare observed behavior with the plan and retain the approved rollback or recovery steps.
- Treat IAM policy updates as shared state. Prefer additive member resources or supported patch operations when only one grant is changing. A full-policy replacement can remove grants owned by other teams or tools.

## Manage drift and destructive changes

Detect out-of-band changes and reconcile them intentionally. Import resources or update desired state after review rather than repeatedly overwriting emergency fixes. Record exceptions and expiry conditions.

Before deleting, replacing, moving, or locking a resource, inspect attached data, retention, replication, access, dependencies, and recovery copies. A lifecycle rule, Terraform destroy protection, retention policy, and backup are different safeguards. Confirm which one actually protects the workload before a change.

## Review references

- [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
- [Workload Identity Federation](https://cloud.google.com/iam/docs/workload-identity-federation)
- [Secure Terraform usage with Google Cloud](https://cloud.google.com/docs/terraform/best-practices-for-terraform)
- [Cloud Storage IAM](https://cloud.google.com/storage/docs/access-control/iam)
- Provider-specific example references: [Cloud Storage bucket](https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/storage_bucket) and [project IAM](https://registry.terraform.io/providers/hashicorp/google/latest/docs/resources/google_project_iam)
