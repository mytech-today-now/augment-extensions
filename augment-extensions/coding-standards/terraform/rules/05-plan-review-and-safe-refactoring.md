# Plan Review and Safe Refactoring

A Terraform plan is a proposed set of changes based on configuration, state, provider behavior, and current inputs. Review it in the context of the intended environment and approval process. Never approve an unexplained destructive or replacement action.

## Establish the plan context

Before reviewing a plan, confirm:

- The selected working directory, Terraform version, provider versions, module sources, lock file, backend, and workspace.
- The target account, project, subscription, region, endpoint, or other provider scope using the team's approved identity and non-secret diagnostics.
- The variable sources and non-secret values, including any environment-specific inputs.
- Whether the plan refreshed state and whether another run or external actor may have changed the target since planning.

Review resource addresses, action symbols, replacement reasons, unknown values, dependencies, and the final summary. For every replacement or deletion, identify the object, impact, owner approval, data retention, downtime, recreation limits, and recovery path. Investigate unexpected creates, deletes, changes, or unresolved values before approval.

## Protect the plan and approval boundary

- Use the project's required human or policy review for changes with production, data-loss, security, cost, availability, or shared-state impact.
- Do not use blind apply, automatic destruction, or a broad approval that bypasses review. A routine plan is not approval to change the target.
- A saved plan can contain state, sensitive inputs, and backend configuration. Restrict access, protect its storage, limit retention, and do not attach it to public artifacts, logs, or tickets.
- If the configuration, inputs, provider versions, backend, target, state, or policy changes, generate and review a new plan through the approved workflow.
- Applying a saved plan constrains Terraform to the planned actions, but it does not make sensitive plan content safe to publish or remove the need to verify the target and approval.

## Use lifecycle rules with explicit limits

- create_before_destroy can reduce interruption for a replacement when the provider and service support parallel objects. Check naming uniqueness, quota, dependencies, cost, and cleanup implications.
- prevent_destroy can reject a plan that destroys an object while the resource block and lifecycle rule remain in configuration. Removing the resource block also removes that protection. It does not replace approval, policy, access control, or recovery.
- ignore_changes suppresses selected differences from planning updates. Use it only for an explicitly shared-management boundary, document the owning process, and monitor the ignored attributes for drift. It must not hide unexplained changes.
- preconditions and postconditions can make assumptions explicit. They do not replace provider validation, remote monitoring, or review of destructive actions.
- Check lifecycle support for the specific block and Terraform release. Avoid applying one lifecycle setting to every resource.

## Preserve resource identity during refactors

Terraform addresses such as module.network.example_service.api identify objects in state. A source rename, module move, count or for_each change, or split can change those addresses and lead to replacement or destruction if state mapping is not preserved.

For supported Terraform versions, add a moved block that maps the old address to the new address. Keep compatibility moves available for consumers whose state may still contain the old address. Review the resulting plan in a representative state before removing historical move declarations from a reusable module.

```hcl
moved {
  from = module.service.example_service.old
  to   = module.service.example_service.api
}
```

The addresses are illustrative. Confirm the actual old and new addresses from the configuration and state before using a move.

For migrations that cannot be represented safely by configuration, use the documented Terraform state command under the state owner's recovery and approval process. Verify the source and destination addresses, selected state, backup, and plan. Never hand-edit state to force a refactor.

## Review checklist

- Does the plan target the intended state, provider configuration, and environment?
- Are every replacement and deletion understood and approved by the right owner?
- Are unknown values, drift, and sensitive data handled before approval?
- Could the change alter resource addresses or instance keys?
- Are lifecycle guards narrow, documented, and backed by real review and recovery controls?

See [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan), [Lifecycle Meta-Arguments](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle), and [Refactor Modules](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring).
