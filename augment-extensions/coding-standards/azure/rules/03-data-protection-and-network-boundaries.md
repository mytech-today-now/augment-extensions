# Data Protection and Network Boundaries

Apply the consuming project's data classification, residency, privacy, retention, and threat requirements before choosing Azure storage, encryption, networking, diagnostics, or key-management settings. Defaults and supported controls differ by service, region, cloud, and SKU.

## Protect data and key material

- Identify what data is collected, where it is processed and stored, who can read or change it, how long it is retained, and how it is removed. Enforce tenant and workload isolation in application authorization as well as in Azure resource boundaries.
- Use service encryption at rest and secure transport as required by the service. Azure services commonly enable platform-managed encryption by default, but verify the specific service and data path. Choose customer-managed keys only when contractual, regulatory, or operational requirements justify the extra lifecycle and availability responsibility.
- Before adopting customer-managed keys, define key ownership, least-privilege access, rotation, recovery, monitoring, revocation, and the service identity's access. A disabled, expired, deleted, or unreachable key can prevent access to protected data.
- Use Azure Key Vault for secrets, cryptographic keys, and certificates according to its supported use cases. Do not use it as a general application configuration or customer-data store. Separate vaults by application, environment, or other meaningful security boundary when needed to reduce blast radius.
- Prefer Key Vault's Microsoft Entra authentication and Azure RBAC model where supported by the workload. Grant secret, key, and certificate operations narrowly. Review soft-delete, purge protection, recovery, rotation, audit, and alerting against service and organizational requirements.
- Keep secrets out of templates, source control, build logs, deployment output, telemetry, and example files. Use secure parameters or approved secret references when the infrastructure system supports them, and inspect the resulting deployment artifacts and state for secret exposure.
- Minimize sensitive data in logs and traces. Mask or omit identifiers and payload fields that are not needed for diagnosis, and align retention and access with the data classification.

## Design network boundaries deliberately

- Define expected ingress, egress, and service-to-service flows. Restrict public exposure and network line of sight to what the workload needs. Segment subnets and apply network security groups, service firewalls, or other controls according to the approved network design.
- A private endpoint provides private connectivity to a supported service. It does not automatically configure private DNS, routing, name resolution, firewall policy, developer access, monitoring access, or deployment-agent reachability. Validate the complete data path before disabling public access.
- Use service firewalls and private endpoints together when the service guidance calls for both. Remove or restrict public endpoints only after verifying application, operations, recovery, and support paths.
- Treat outbound network access as part of the security boundary. Restrict destinations when the threat model requires it, and consider failure behavior when required platform endpoints become unreachable.
- Disabling shared-key or local authentication can reduce credential exposure when the application has migrated to supported Microsoft Entra authorization. Verify every dependent client, operator, backup, and integration before enforcing that setting.
- Do not present private endpoints, network security groups, service tags, or Azure Policy as a universal requirement. Confirm service support, SKU cost, routing, DNS, and organizational policy for the actual deployment.

## Review the full data path

```text
application identity -> network route and DNS -> service firewall -> service authorization -> protected data
```

Review both the intended request and the operator, monitoring, backup, and recovery paths.

## Review references

- [Secure your Azure Key Vault](https://learn.microsoft.com/en-us/azure/key-vault/general/secure-key-vault)
- [Best practices for protecting secrets](https://learn.microsoft.com/en-us/azure/security/fundamentals/secrets-best-practices)
- [Azure data encryption at rest](https://learn.microsoft.com/en-us/azure/security/fundamentals/encryption-atrest)
- [Secure your Azure Storage account](https://learn.microsoft.com/en-us/azure/storage/common/secure-storage)
- [Architecture strategies for network segmentation](https://learn.microsoft.com/en-us/azure/architecture/framework/security/design-network-segmentation)
- [Azure Key Vault network security](https://learn.microsoft.com/en-us/azure/key-vault/general/network-security)
