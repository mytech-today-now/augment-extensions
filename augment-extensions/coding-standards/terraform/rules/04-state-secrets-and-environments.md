# State, Secrets, and Environments

Terraform state maps configuration addresses to real objects and records attributes needed for future operations. Treat state, saved plans, backend metadata, and logs as potentially sensitive operational data.

## Assign state ownership

- Decide which root configuration and team own each state before adding resources. Keep one coordinated writer for a state at a time.
- Select local, remote, or managed state according to the consuming project's collaboration, encryption, access, audit, recovery, and availability requirements. No backend is universally correct.
- Check the selected backend's documented encryption, transport, locking, versioning, access policy, and recovery behavior. Terraform's backend syntax does not make every backend provide the same controls.
- Give operators and CI only the state and provider permissions they need. Separate read and write privileges where the platform permits it, and review access to state history and saved plans.
- Do not edit state JSON by hand. Use documented Terraform state or import workflows with a reviewed recovery point and a controlled target.

## Protect sensitive state and execution artifacts

State can contain provider attributes, generated secrets, inputs, and outputs. Marking a variable or output sensitive redacts ordinary CLI display; it does not remove the value from state or a saved plan. JSON or raw output modes can reveal sensitive values. Assume a saved plan can contain state and variable data as well.

```hcl
variable "api_token" {
  description = "Token provided by the approved execution environment."
  type        = string
  sensitive   = true
}

output "api_token" {
  value     = var.api_token
  sensitive = true
}
```

This only requests display redaction. It does not keep the token out of state or plan files.

- Use an approved secret manager or runner environment to provide credentials. Avoid committing secrets in HCL, variable files, backend configuration, shell history, CI definitions, examples, or command output.
- Restrict who can read and write state, state history, plans, and backend metadata. Use backend encryption and audit features when available and required by policy.
- Keep local .terraform/ data, state files, state backups, and saved plan files out of source control unless the project has an explicit protected storage design.
- Avoid printing complete state, plans, sensitive outputs, or provider debug logs into routine CI logs and tickets. Redaction does not replace access control.
- Rotate credentials if they are exposed in source, state, plans, logs, or backend configuration. Removing a value from the latest file does not erase historical copies.

## Use locking and collaboration controls

Use backend locking when the selected backend supports it. Terraform automatically locks state for write operations on supporting backends and stops if it cannot acquire the lock. Do not bypass a contested lock with -lock=false as routine recovery.

Use force-unlock only after diagnosing a failed operation, verifying that the lock belongs to this run and is no longer active, and following the backend owner's recovery process. Unlocking another active writer can corrupt state.

## Separate environments by real boundaries

Choose an environment model based on independent permissions, state ownership, blast radius, promotion, and operational needs. Separate root configurations, backend keys, accounts or projects, identities, or managed workspaces as appropriate. Make the selected state and target environment visible in review and automation.

Terraform CLI workspaces create multiple states for one configuration and one backend. HashiCorp documents that CLI workspaces are not appropriate for system decomposition or deployments that require separate credentials and access controls. Do not treat a workspace name as an authorization boundary. Conversely, separate directories alone do not provide access isolation unless backend and identity policies enforce it.

Backups are one part of recovery, not a substitute for access control, locking, encryption, tested restoration, or state ownership. A lifecycle guard is not an authorization policy.

## Migrate, recover, and reconcile deliberately

- Before changing a backend or moving state, identify the current and target states, lock ownership, credentials, and recovery point. Follow the backend migration procedure and review each migration prompt.
- Preserve a protected recovery copy before a state migration or repair. Verify the destination state and intended object mapping before resuming normal operations.
- Use plans to detect drift and decide whether to update configuration, accept an externally managed change, or repair the live object. Do not hide unexplained drift with ignore_changes.
- Import existing infrastructure only after confirming ownership, exact provider identity, target state, and resource address. Review the resulting plan before any apply.
- Treat refresh-only operations and state commands as changes to operational state. Use a reviewed procedure and retain diagnostics needed for recovery without exposing secret values.

## Review checklist

- Who owns this state and which identities can read or write it?
- Does the chosen backend provide the needed encryption, locks, audit, and recovery controls?
- Are plans, state, local metadata, and logs protected as sensitive?
- Does environment separation include separate permission and state boundaries where required?
- Is there a reviewed recovery and migration procedure?

See [State](https://developer.hashicorp.com/terraform/language/state), [Manage Sensitive Data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data), [Backend Configuration](https://developer.hashicorp.com/terraform/language/backend), [State Locking](https://developer.hashicorp.com/terraform/language/state/locking), and [CLI Workspaces](https://developer.hashicorp.com/terraform/language/state/workspaces).
