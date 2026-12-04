# Identity and Authorization

Treat Microsoft Entra identities, Azure RBAC assignments, resource scope, and data access as one security design. Follow the consuming organization's tenant model, governance policy, separation of duties, and approval process. Verify service permissions and role behavior against current Microsoft documentation before changing access.

## Establish the identity boundary

- Identify the tenant, subscription, management group, resource group, and resource boundaries that apply to the workload. Do not assume that two subscriptions, environments, or tenants have the same administrators, policies, network reachability, or data residency.
- Separate workload identities, deployment identities, operators, auditors, and emergency access when their duties or lifetimes differ. Do not give an application the deployment permissions used to provision its infrastructure.
- Use Microsoft Entra ID for supported resource authorization. Prefer workload identities or federation over account keys, passwords, or credentials stored in code. Use an approved human identity flow for interactive administration.
- Record the intended environment and target scope at deployment boundaries where an incorrect subscription or tenant could change the wrong resources. Keep tokens and unnecessary identity details out of output and logs.

## Scope Azure RBAC assignments

- Grant only the role actions needed by a specific workload operation. Assign at the narrowest practical resource, container, or resource group scope, and use broader subscription or management group scope only when ownership and policy require it.
- Distinguish management-plane `Actions` from data-plane `DataActions`. A role that can read a storage account resource does not necessarily grant permission to read blobs. Verify the operation against the resource provider's current permission reference.
- Review role definitions, assignment scope, principal, conditions, inherited assignments, deny assignments, resource policy, and service-level authorization together. Azure RBAC is not a complete substitute for application authorization or tenant isolation.
- Prefer a suitable built-in role. If a custom role is justified, define explicit permissions, avoid `*` wildcards, document an owner and purpose, constrain `AssignableScopes`, and periodically review grants as provider permissions evolve.
- Use stable role definition IDs in automation where Microsoft guidance supports that choice. Do not rely on display names as unique identifiers.
- Treat permission to create role assignments or attach managed identities as privileged. Constrain who can delegate identities and permissions, and review the effective access that delegation would expose.

## Govern privileged access

- Minimize permanent Owner, User Access Administrator, Contributor, and equivalent high-privilege assignments. Use the organization's just-in-time activation and approval controls where configured, and keep emergency access tested and monitored.
- Separate permission to administer resources from permission to grant access. Review privileged role assignments and their scopes on a regular schedule and remove stale grants.
- Test both allowed and denied operations with representative identities in an approved non-production environment. A successful deployment or control-plane read does not prove that data-plane access is correctly scoped.

## Review path

```text
workload operation -> principal -> role permissions -> assignment scope -> allow and deny checks
```

Use this path to organize a review. It does not replace checking effective permissions in the target tenant and resource hierarchy.

## Review references

- [Azure RBAC overview](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview)
- [Azure RBAC best practices](https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices)
- [Azure custom roles](https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles)
- [Azure built-in roles for Storage](https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/storage)
- [Identity management and access control best practices](https://learn.microsoft.com/en-us/azure/security/fundamentals/identity-management-best-practices)
- [Managed identity best practice recommendations](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
