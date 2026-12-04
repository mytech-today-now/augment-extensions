# Infrastructure Change Safety

Use the infrastructure-as-code tool and deployment process approved by the consuming project. Bicep and ARM templates are native Azure options; Terraform, Pulumi, SDKs, and other tools can also be appropriate. Do not introduce a new tool just to follow this module.

## Make desired state reviewable

- Keep production infrastructure definitions, reusable modules, policy, and parameter schemas in the project's version control. Use one agreed source of truth for resources managed by code and reconcile emergency changes back into that source.
- Separate environments, state, deployment identities, and approval scopes according to project policy. Give the deployment identity only the permissions needed for the planned scope, and separate resource administration from role assignment where practical.
- Pin or constrain infrastructure tool and provider API versions according to the project baseline. Prefer supported stable resource API versions, and recheck provider schemas and retirement notices when changing them.
- Use parameters for values that legitimately vary by environment. Validate input shape and allowed values without embedding credentials, tenant secrets, private keys, or environment-specific production identifiers in source-controlled defaults.
- Protect deployment state, plan output, parameter files, and build logs. They can reveal sensitive values or infrastructure details even when a template marks a parameter secure.
- Name resources consistently and include ownership, environment, and cost metadata where organizational policy permits. Avoid identifiers or values that make the template target a real environment by default.

## Preview and review changes

- Run the project's offline parser, formatter, linter, schema checks, and unit tests before requesting deployment review. Confirm that these tools do not implicitly authenticate or query a live Azure target.
- Before an authorized deployment, use Azure Resource Manager what-if or the approved tool's equivalent against the intended subscription and scope. Review create, modify, delete, replacement, role assignment, network exposure, data migration, and cost effects with an owner who can approve them.
- Read what-if diagnostics and limitations. A preview can omit or incompletely evaluate resources and expressions, and it can report provider defaults as differences. It is a point-in-time prediction, not continuous drift monitoring or proof that a change is safe.
- Confirm the authenticated tenant, subscription, cloud, scope, parameter source, and deployment identity before any live change. Do not let scripts silently choose a different target after an authentication or lookup failure.
- Plan for partial failure, rollback, and reconciliation. Some updates are not transactional and restoring an earlier template may not restore deleted data or reverse an external side effect.

## Protect data-bearing resources

- Identify stateful, externally visible, and costly resources before changing their name, scope, SKU, region, identity, encryption, retention, or dependencies. Review whether an update causes replacement or changes service availability.
- Use retention, backup, and explicit approval gates for deletion or replacement when data loss would be harmful. Confirm restore and teardown behavior before using a disposable environment.
- Azure resource locks can block some control-plane changes, including operations needed by automation. Locks do not protect data-plane operations and are not backups. Review lock scope and inherited effects before relying on them.
- Detect drift with the tool and service features available to the project. Investigate ownership and intent before overwriting or importing a manual change.
- Keep generated secrets and runtime values out of template outputs. Review which deployment history, state backend, and CI artifacts retain parameters and outputs.

## Change sequence

```text
validate locally -> confirm target and scope -> preview -> review -> approve -> apply -> verify and record
```

Only the consuming project's approved deployment workflow should perform the apply step.

## Review references

- [Bicep best practices](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/best-practices)
- [Preview Bicep deployment changes with what-if](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if)
- [ARM resource reference for Microsoft.Storage storage accounts](https://learn.microsoft.com/en-us/azure/templates/microsoft.storage/2026-09-01/storageaccounts)
- [Azure resource locks](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)
- [Azure deployment stacks](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks)
