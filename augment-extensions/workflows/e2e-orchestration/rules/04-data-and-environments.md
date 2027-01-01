# Isolate Data and Environments

Reliable end-to-end evidence depends on clear preconditions, predictable test data, and an environment that is safe to change and easy to recover.

## Record preconditions and configuration

Before a run, identify:

- The environment name, application revision, configuration version, and dependencies needed for the scenario.
- How the environment is initialized and whether it is disposable, shared, or externally managed.
- Required features, permissions, identity roles, network access, and service substitutes.
- Which endpoints or actions can create cost, send messages, change external state, or remove data.
- The authorized scope and project owner for any test with effects beyond a disposable environment.

Fail the setup with a clear diagnostic when required configuration or dependencies are absent. Report the run as failed precondition or unavailable according to local vocabulary. Never convert a skipped setup into a passing test.

## Use synthetic and isolated data

- Prefer generated non-sensitive values that preserve only the formats relevant to the behavior.
- Use unique IDs, accounts, tenants, folders, or namespaces for each run or worker.
- Do not use production records, personal data, copied customer content, or hard-coded secrets.
- Do not assume a shared test account is clean or exclusively owned by the suite.
- Use explicit fixtures for clocks, randomness, locale, and time zone when they affect results.
- Limit network egress and external provider access to the minimum the approved scenario requires.

An environment called "test" is not automatically isolated. Confirm its data sources, permissions, downstream effects, and cleanup behavior.

## Make setup and cleanup deterministic

Keep setup close to the scenario or in a named fixture whose effects are documented. Setup should be safe to retry after a partial failure. Cleanup should be scoped to records created by the run, should tolerate missing records, and should run after assertion or navigation failures.

```text
Illustrative lifecycle, not a runner API
allocate unique run namespace
verify required environment settings and dependencies
create synthetic records inside that namespace
run the selected browser or API scenario
capture sanitized diagnostics on failure
remove only records owned by the namespace
record cleanup outcome and recovery instructions
```

Avoid broad cleanup commands that can delete records owned by another run. If a run may be interrupted before cleanup, document how an owner can find, verify, and remove only abandoned test state.

## Handle secrets and external effects

Read credentials from the consuming project's approved secure store. Do not commit credentials, print them in diagnostics, or include them in retained browser traces, request dumps, or screenshots. Redact or suppress sensitive fields before artifact upload and follow local retention policy.

Do not write to production or contact a live provider unless the consuming project has explicitly authorized that exact target, operation, and recovery plan. Prefer a disposable environment, test sink, fake, or provider sandbox. Record substitutions so a passing result does not imply the live dependency was tested.

## Describe evidence limits

Record unavailable dependencies, substitutes, partially completed setup, cleanup failure, and recovery needs. A test result is scoped to the environment and data actually used. The examples in this module are synthetic and do not establish a real project's configuration or authorization.
