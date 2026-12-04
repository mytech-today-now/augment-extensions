# Resource Hierarchy and IAM

Treat organization, folder, project, service-resource policy, and group membership as one access design. Follow the consuming organization's governance, separation of duties, environment model, and approval process. Confirm the effective inherited policy before changing access.

## Choose boundaries that match trust

- Use projects to group resources that share an application boundary, ownership, lifecycle, and trust level. A project also scopes enabled APIs, quotas, IAM policy, and billing association.
- Separate production and non-production projects when their operators, data, risk, change controls, or organization policies differ. A single environment layout is not right for every small or constrained workload.
- Use organizations and folders to reflect durable ownership or policy boundaries when the organization has them. Folders are optional and inherit IAM and organization policies. Avoid reorganizing high-level resources without tracing the impact on child projects.
- Keep shared services in explicitly managed projects. Cross-project service accounts, networks, logging, and data paths add dependency and access review work.
- Label supported resources consistently for owner, environment, application, and cost purpose. Labels aid discovery and attribution; they are not an authorization boundary.

## Grant only necessary access

- Grant the narrowest predefined role at the smallest supported resource scope that enables the task. Avoid the basic Owner, Editor, and Viewer roles for production workloads unless a reviewed requirement demonstrates that a narrower role cannot work.
- Grant human access through managed groups when practical. Review group owners and membership as part of the IAM review because inherited group membership carries the same effective permissions.
- Give each workload a dedicated runtime identity where different workloads have different permissions or exposure. Do not attach a human identity to deployed code or reuse a broadly privileged default service account without reviewing its grants.
- Treat service accounts as principals and as resources. Restrict who can attach, impersonate, create keys for, or change service accounts. Permissions such as service-account use or token creation can enable an indirect privilege path.
- Prefer predefined roles. Create a custom role only when the required permission set is stable, documented, reviewed, and maintained as services evolve. Reassess it when APIs or workload behavior change.
- Use IAM Conditions, deny policies, and organization policies only where supported and tested for the target resource and API. Conditions can reduce scope but can also block expected access. They do not remove inherited allow grants.

## Review effective policy and change impact

IAM allow policy is inherited through the resource hierarchy. Review grants on the resource and its organization, folder, project, and service parents. A narrow-looking local policy does not cancel a broader inherited grant. Evaluate group membership, service-account impersonation, resource policies, and applicable deny or organization policies too.

Before reducing a role, use available policy analysis or simulation tools and check application dependencies. Stage high-impact folder or organization policy changes in an approved test boundary first. Preserve an authorized, monitored administrative recovery path without granting Owner broadly to runtime identities.

Audit changes to IAM, group ownership, service accounts, and policy administration. Use Cloud Audit Logs and the organization's review cadence. Investigate unexpected policy changes, unused privileged identities, and workload identities with permissions beyond their documented responsibilities.

## Review references

- [Google Cloud resource hierarchy](https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy)
- [Use resource hierarchy for access control](https://cloud.google.com/iam/docs/resource-hierarchy-access-control)
- [Use IAM securely](https://cloud.google.com/iam/docs/using-iam-securely)
- [Service account security best practices](https://cloud.google.com/iam/docs/best-practices-service-accounts)
- [Cloud Audit Logs](https://cloud.google.com/logging/docs/audit)
