# Validation, Testing, and Operations

Use validation and test evidence that matches the claim being made. Static formatting, initialized configuration validation, provider mocks, non-production integration, and a real deployment establish different facts.

## Separate validation layers

- Run terraform fmt -check on changed files or the project-defined set. Formatting checks do not prove that expressions or provider arguments are valid.
- terraform validate checks syntax and internal consistency after initialization. It does not validate a live service or remote provider API. Initialization may download modules and provider plugins and may configure a backend; use the project's approved network, mirror, identity, and backend controls.
- Run a plan only in the intended isolated or approved environment. A plan may read remote APIs and state even though it does not apply resource changes.
- Use selected static analysis or policy tools only when their versions, rules, inputs, and limitations are understood. A clean scanner result does not prove that the configuration is secure or approved.

## Design Terraform tests safely

Terraform test files use .tftest.hcl or .tftest.json. Inspect test run blocks before executing them: the default command is apply, which can exercise a real provider unless the test is designed and configured to avoid remote actions.

Where supported by the project's Terraform release, mock providers can supply test values without contacting real provider APIs. HashiCorp documents provider mocking beginning in Terraform 1.7.0. Confirm the mock schema and selected test command match the behavior being checked. A mocked test is evidence for configuration logic and test assertions; it is not proof of provider compatibility or deployed behavior.

```hcl
run "validate_name" {
  command = plan

  variables {
    service_name = "sample-service"
  }
}
```

This shows plan mode for a test run. A test that uses real resources still needs an appropriate provider setup and must be isolated from production.

Keep tests focused on module contracts, input validation, output values, preconditions, and intended resource structure. Use plan-mode tests where they meet the objective. Run integration checks in a disposable non-production target with explicit owner approval, isolated state, bounded permissions, and teardown plans reviewed separately. Do not call such checks unit tests.

## Report evidence precisely

Label results by the evidence actually collected:

- Formatting checks show that files follow formatter output.
- validate shows syntax and internal consistency for the initialized dependency set.
- Static policy checks show that selected rules found or did not find configured patterns.
- Mocked tests exercise test assertions using simulated provider data.
- Non-production integration shows behavior in the stated test environment and provider versions.
- A real deployment demonstrates only the tested configuration, identity, provider versions, state, region, and time.

Record the Terraform and provider versions, test mode, backend mode, and environment for results that depend on them. Do not infer successful deployment, full security, or production readiness from a parser, formatter, mock, or local plan.

## Operate with constrained identity and observable changes

- Prefer short-lived, federated CI identity when supported by the hosting platform and provider. Scope access to the required state and resource actions.
- Keep provider credentials outside source files and logs. Use separate identities and permissions for plan and apply when the project's control model supports that distinction.
- Review provider operations, failure recovery, rate limits, quotas, latency, and API retry behavior using the provider's current documentation.
- Expose useful non-secret outputs and operational metadata. Do not output credentials, secret values, full state, or sensitive provider attributes for convenience.
- Evaluate ongoing cost, replacement overlap, data retention, quotas, and cleanup behavior during plan review. Terraform configuration does not replace cost ownership or runtime observability.
- Keep generated .terraform directories, local state and backups, saved plans, crash logs, and secret-bearing variable files out of ordinary source control.

## Review checklist

- Does each check establish the claim being reported?
- Could initialization, testing, or planning contact a registry, backend, or provider?
- Are test runs mocked or non-production when they can apply resources?
- Are tool and provider versions recorded for reproducibility?
- Are CI identity, state permissions, logs, costs, and cleanup reviewed?

See [terraform init](https://developer.hashicorp.com/terraform/cli/commands/init), [terraform validate](https://developer.hashicorp.com/terraform/cli/commands/validate), [Tests](https://developer.hashicorp.com/terraform/language/tests), and [Provider Mocking](https://developer.hashicorp.com/terraform/language/tests/mocking).
