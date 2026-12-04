# Account Boundaries and Identity

Treat account and identity design as part of the workload's security boundary. Follow the consuming organization's account strategy, approval model, and threat requirements. Verify IAM behavior against the current AWS IAM documentation before changing trust or permission policies.

## Separate environments and responsibilities

- Use the account and environment boundaries approved by the organization. Separate production from non-production when required by the risk model, deployment process, or organization policy.
- Keep workload roles, operators, CI jobs, and break-glass access distinct when they have different principals, purposes, or lifetimes. Do not reuse a broad deployment role for routine application requests.
- Prefer identity federation for workforce and automation access where supported by the organization's identity system. Use role assumption and short-lived credentials for workloads rather than embedding account keys.
- Record the expected account, role, and environment at deployment or startup boundaries when confusion could direct a change to the wrong environment. Avoid printing credentials or unnecessary identity details.

## Use scoped IAM policies

- Grant only the actions, resources, and conditions required by a concrete workload operation. Scope resource ARNs to the account, Region, resource, and path where the action supports those dimensions.
- Review identity policies, resource policies, role trust policies, permissions boundaries, session policies, and organization controls as a combined access design. A permissions boundary limits identity-policy grants; it does not independently grant access or replace resource-policy review.
- Limit role trust to the intended principals. For cross-account access, review both the trusting resource or role policy and the caller's identity permissions. Add external identifiers or other conditions when required by the integration's threat model.
- Treat `Action: "*"`, `Resource: "*"`, broad principals, and wildcard trust as exceptional. Require a documented service reason, narrow conditions where supported, and review of the effective permissions.
- Revisit permissions when APIs, resources, or responsibilities change. Remove obsolete access and confirm the deployment role cannot grant itself permissions outside its approved boundary.

## Protect the root user and long-lived credentials

- Do not use the account root user for routine human or workload activity. Secure root authentication and recovery, enable MFA as required by organizational policy, and reserve root access for tasks that explicitly require it.
- Do not create long-lived IAM user access keys for an application when a role, federation, or another supported temporary credential provider is available. If a key is required by a documented constraint, assign an owner, storage and rotation process, monitoring, and revocation plan.
- Never commit access keys, session tokens, private signing material, or credential files. Do not copy credentials into examples, test fixtures, logs, container images, or infrastructure parameters stored in source control.
- Prefer the SDK's standard credential provider behavior or an explicitly approved provider. Do not add custom credential discovery that silently falls back to embedded or unrelated credentials.

## Example review path

```text
human or workload identity -> approved role -> scoped actions, resources, and conditions
```

The path is a review aid. Confirm the real principal, trust policy, and effective permissions for the consuming account.

## Review references

- [IAM security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Policies and permissions in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)
- [IAM permissions boundaries](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
- [Root user best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
