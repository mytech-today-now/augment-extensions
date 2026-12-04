# Data Protection and Network Boundaries

Classify data and model who can create, read, export, share, and delete it before choosing storage, key, secret, and network controls. Meet applicable law, contract, organization policy, and residency requirements.

## Protect data and key material

- Minimize collection and retention. Choose a service and location that support the required data residency, availability, latency, and recovery needs. A region choice can constrain feature availability and service integrations.
- Understand the service's default encryption, key ownership, and key location. Google-managed encryption is suitable for many workloads. Use customer-managed keys when governance or cryptographic control requires them, after planning key access, rotation, recovery, and service-agent permissions. CMEK adds availability and operational dependencies; it is not automatically stronger for every workload.
- Store secrets in a managed secret service when appropriate. Grant the workload access to the specific secret and required version, not broad project-wide secret administration. Avoid putting secret values in source, build output, logs, tickets, Terraform state, or ordinary environment dumps.
- Rotate credentials and revoke them when exposure or ownership changes. For unavoidable long-lived key exceptions, define detection, storage, access, backup, and revocation steps.
- Retention, deletion, object versioning, soft delete, backup, and legal hold solve different problems. Select them from the recovery and compliance requirements. Check deletion behavior and cost before enabling retention or locking controls.

## Limit network paths and public exposure

- Prefer private access and narrowly scoped IAM. For services that support it, evaluate private service connectivity, restricted API routes, firewall or egress policy, and DNS behavior for the selected runtime.
- Consider VPC Service Controls when the workload needs an additional perimeter around supported Google-managed services and data. Perimeters require careful design for identity, service dependencies, developer tools, and legitimate data exchange; they are not a generic replacement for IAM or network controls.
- For Cloud Storage, consider uniform bucket-level access to make bucket IAM the access system, and public access prevention to block accidental public grants. Check existing ACL dependencies and organization policy before enabling these on an existing bucket. Use public access only for an explicitly approved distribution design.
- If public delivery is required, prefer a designed delivery boundary such as an approved CDN or short-lived signed URL where suitable. Model URL leakage, cache lifetime, access revocation, and data classification. Do not assume a signed URL is identity-bound after it is issued.
- Review ingress, egress, service-to-service calls, administrative access, and data export together. A private resource can still expose data through an over-permissive identity or authorized API.

## Keep telemetry safe

Redact secrets and personal or regulated data from logs, exception messages, traces, labels, object names, and metric dimensions. Restrict access to operational data and audit sinks. Enable Data Access audit logging only where its value, retention, ingestion volume, and cost are understood for the service.

## Review references

- [Default encryption at rest](https://cloud.google.com/docs/security/encryption/default-encryption)
- [Secret Manager best practices](https://cloud.google.com/secret-manager/docs/best-practices)
- [VPC Service Controls overview](https://cloud.google.com/vpc-service-controls/docs/overview)
- Service-specific: [Cloud Storage uniform bucket-level access](https://cloud.google.com/storage/docs/using-uniform-bucket-level-access) and [public access prevention](https://cloud.google.com/storage/docs/public-access-prevention)
- [Cloud Audit Logs](https://cloud.google.com/logging/docs/audit)
