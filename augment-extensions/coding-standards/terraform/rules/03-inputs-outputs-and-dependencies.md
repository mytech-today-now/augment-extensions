# Inputs, Outputs, and Dependencies

Treat a Terraform module as a typed interface. State what callers must provide, validate values at the closest boundary that owns the rule, and expose only data that downstream callers need.

## Design input variables

- Add a description and useful type constraint to every input variable.
- Use object, map, tuple, or collection types when they make the caller contract clearer. Prefer a small explicit object over type = any unless the module genuinely accepts arbitrary values.
- Choose required inputs or defaults deliberately. A default should be safe and valid for the module's supported use, not merely convenient for one environment.
- Add validation for restrictions that Terraform's type system cannot express and that the module owns. Keep the condition readable and the error actionable. Avoid restating checks already enforced by the type or provider.
- Use nullable = false when null is not a meaningful input and the supported Terraform version permits it.
- Mark a variable sensitive when its value should be redacted from normal CLI output. This is a display control, not a storage or access-control guarantee. State and plans can still contain the value.
- Use ephemeral variables only when the minimum Terraform version, provider behavior, and receiving argument support the ephemeral flow. Ephemeral values have use restrictions and are not a general replacement for secret storage.

Example interface:

```hcl
variable "service_name" {
  description = "Stable name assigned to this service."
  type        = string

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "service_name must not be blank."
  }
}
```

## Keep internal transformations local

Use locals to name derived configuration that is meaningful to reviewers or reused in multiple places. Keep defaults at the variable boundary and resource-specific values close to the resource that consumes them. Avoid using a local to obscure a provider argument or hide a sensitive value's flow.

Data sources read information from a provider or another configured source. They can depend on remote services, credentials, and permissions. Use them only when the configuration needs current external data; avoid replacing known, reviewed inputs with broad discovery calls. Check whether a data source value could expose secrets in outputs, plans, diagnostics, or logs.

## Make outputs deliberate

- Document outputs and keep them stable enough for their callers.
- Expose identifiers and values that consumers need; avoid returning entire resource objects or duplicating every input.
- Mark outputs sensitive when the value must be redacted from routine CLI display. Sensitive outputs still remain in state, and output commands can reveal them through machine-readable or raw modes.
- Avoid outputs that couple callers to provider implementation details when a stable module-level contract is possible.

## Manage module sources and dependencies

Choose a child module when it owns a reusable capability with a clear input and output contract. Keep provider-specific resource details inside the module that owns them, while keeping caller-owned architecture and environment selection in the root.

Review remote module source code, release history, maintainership, transitive providers, and permissions before use. Registry version constraints and Git source references determine which module code is downloaded, but module selection is not recorded in .terraform.lock.hcl. Pin or constrain module sources according to the project's change control policy.

Terraform infers dependencies from references. Use depends_on only when there is a real ordering or completion dependency that no expression can represent, and document why. Excessive explicit dependencies can reduce parallelism and make plans harder to understand.

## Supply variable values safely

Treat .tfvars files as configuration data that may contain secrets. Keep sample values obviously fake. Keep real secret-bearing variable files out of version control and protected artifacts. Never put tokens, passwords, private keys, or backend credentials in committed examples, command history, logs, or plan files.

Terraform automatically loads only its documented default and auto variable file names. Other .tfvars files may need to be selected by the caller or runner. Make variable-file selection and precedence visible in the execution workflow rather than relying on an assumed filename.

## Review checklist

- Are every input's type, description, default, and validation clear?
- Are sensitive values marked for display redaction and protected separately in state, plans, and logs?
- Are outputs minimal, documented, and stable?
- Are remote module sources trusted and intentionally constrained?
- Do data sources and explicit dependencies have a clear owner and reason?

See [Input Variables](https://developer.hashicorp.com/terraform/language/values/variables), [Outputs](https://developer.hashicorp.com/terraform/language/values/outputs), and [Manage Sensitive Data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data).
