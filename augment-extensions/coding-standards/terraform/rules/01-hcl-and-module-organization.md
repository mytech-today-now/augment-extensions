# HCL and Module Organization

Use Terraform's formatter and keep the configuration legible to reviewers. Choose file boundaries that reflect the responsibilities in the project; file names do not create separate Terraform modules.

## Format and name for review

- Run terraform fmt on changed configuration and use the project's formatter check in review. Do not spend review time on whitespace that the formatter owns.
- Use lower_snake_case for local names, input variables, outputs, resource labels, and module labels. Keep names stable and descriptive of purpose, not of a temporary value or environment.
- Use the provider's documented local resource type prefix. For project-defined module labels, describe the capability or workload role.
- Give each module a clear purpose. Keep root-specific backend and provider configuration in the root module. A child module should declare the provider requirements it uses but generally receive provider configurations from its caller.
- Split files when that helps readers find related blocks. A small root can use main.tf, variables.tf, and outputs.tf. Larger roots can group resources by capability. Avoid creating a separate file for every block or making readers search a large unstructured file.

## Keep expressions understandable

Prefer direct references and simple expressions. Use a local for a named transformation, repeated expression, or domain value that improves the configuration's vocabulary. Avoid long nested conditionals, repeated conversions, and locals that only rename a value without adding meaning.

Use for_each when each object has a stable key that should remain visible in the resource address. Use count for genuinely positional instances where their identity is interchangeable. Changing keys or changing between count and for_each can change addresses and plan replacements; review the state effect before making such an edit.

Use dynamic blocks only when a provider schema accepts a repeatable nested block and the generated structure remains easier to understand than explicit blocks. Do not use dynamic blocks as a general-purpose templating system.

## Preserve clear module boundaries

- Expose only inputs that callers need to vary. Keep internal implementation values in locals.
- Prefer cohesive modules with a small interface and explicit responsibility. Avoid wrappers that merely rename every provider argument or split a tightly coupled unit without an ownership or reuse need.
- Keep resource addresses in mind when renaming or moving resources. A Terraform address is part of the state mapping, not just a source-code label.
- Use references to express dependencies. Add depends_on only for a real dependency Terraform cannot infer from an expression.
- Avoid hidden configuration from shell environment, filesystem probes, or implicit working-directory assumptions. Make inputs and module source requirements visible.

## JSON configuration

Terraform can load configuration written in HCL or Terraform's JSON syntax. A Terraform JSON configuration uses a .tf.json suffix. Ordinary JSON files, including input data and tool configuration, are not automatically Terraform configuration. Keep the syntax and ownership clear in code review.

## Example: keep a stable resource address

```hcl
resource "example_service" "api" {
  name = var.service_name
}
```

The label api should identify the managed role over time. Do not derive resource labels from a value that changes between environments. If the address must change, use the refactoring guidance in rule 05.

## Review checklist

- Is the structure easy to scan and formatted by Terraform?
- Do names communicate intent and remain stable?
- Are repeated expressions meaningful enough to be locals?
- Does each module have an explicit, cohesive responsibility?
- Could a source edit change resource addresses or instance keys?

See the [Terraform Style Guide](https://developer.hashicorp.com/terraform/language/style) and [Refactor Modules](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring).
