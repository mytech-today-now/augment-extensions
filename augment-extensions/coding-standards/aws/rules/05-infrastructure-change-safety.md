# Infrastructure Change Safety

Use the infrastructure-as-code tool approved by the consuming project. CloudFormation, AWS CDK, Terraform, and other supported tools can all be appropriate. Do not introduce a new tool solely to follow this module.

## Make changes reviewable and repeatable

- Keep infrastructure definitions and reusable configuration in version control. Review changes for the intended account, Region, environment, resource scope, permissions, data protection, and cost impact.
- Pin or constrain tool and provider versions according to project policy. Record the deployment identity, target environment, and required approval path.
- Separate environments and state according to the project's account, ownership, and change process. Prevent concurrent state changes using the tool's supported coordination and locking mechanisms.
- Prefer small, reversible changes with clear ownership. Avoid unmanaged console edits to resources owned by a stack or state file. If an emergency manual change is required, record and reconcile it through the normal source of truth.
- Inspect plans, diffs, CloudFormation change sets, or equivalent previews before applying changes. Understand replacement, deletion, data migration, permission expansion, and dependency effects.

## Protect state, secrets, and data

- Store Terraform state and similar deployment state in an approved protected backend with access control, encryption, versioning or recovery, and state-locking behavior as supported. State can contain sensitive values even when outputs are marked sensitive.
- Do not place credentials or secret values in templates, source control, plan artifacts, CI logs, or unprotected state. Use approved secret references and pass values through the project-approved secure channel.
- Use parameter validation and constrained inputs where the tool supports them. Avoid hard-coded account IDs, Regions, endpoints, or environment-specific resource names unless they are deliberate reviewed inputs.
- Identify resources containing durable data. Use deletion protection, retention policies, backups, or explicit confirmation gates when accidental removal could cause loss. Check replacement and stack deletion effects before apply.

## Detect and resolve drift

- Use one agreed source of truth for managed resource configuration. Detect drift on a schedule or during high-risk changes where supported.
- When drift is found, decide whether source should adopt the live change or the resource should be reconciled to source. Do not blindly apply a plan that may erase an emergency fix or replace a data-bearing resource.
- Review tool state and resource ownership before import, rename, refactor, or deletion. Preserve state backups and document recovery steps for these operations.
- Confirm that teardown behavior matches data-retention and customer obligations. A disposable test environment still needs explicit cleanup expectations and safeguards.

## Example change sequence

```text
plan -> review -> approve -> apply -> verify -> record evidence
```

Use the preview and approval steps provided by the project's selected infrastructure tool and deployment process.

## References

- [CloudFormation best practices](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html)
- [CloudFormation drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)
- Use the official documentation for the approved IaC tool and provider version when reviewing plans, state, locks, secret handling, or deletion behavior.
