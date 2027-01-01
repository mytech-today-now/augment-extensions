# Verify API Workflows

An API end-to-end test exercises an application behavior through the configured API runtime and relevant dependencies. It should prove more than network reachability or an isolated handler's return value.

## Define the contract and boundary

For each scenario, record the method, endpoint or operation, relevant headers, request shape, expected response contract, and stateful effects. Name the actual boundaries crossed, such as authentication, routing, validation, service logic, database persistence, and event publication. State which dependencies are real, stubbed, or replaced by a sandbox.

Include only contract details that matter to the behavior:

- Expected success status, response fields, types, and meaningful values.
- Invalid input, missing credentials, forbidden access, conflict, or not-found behavior where relevant.
- Authorization across user, role, or tenant boundaries when the requirement calls for it.
- Persistence or emitted events verified through an appropriate read or observation path.
- Idempotency, duplicate delivery, or safe retry behavior where repeated requests can change state.

## Assert the full relevant outcome

Check the response status before interpreting its body. Validate meaningful response fields and errors, not only that the body parses. If the operation changes persistent state, verify the state through the intended API or an approved test-only observation boundary. Keep database-level assertions narrow and explain when a direct storage check is needed.

```text
Illustrative pseudocode, not executable in a specific API client
create a disposable synthetic account and a unique reservation key
send the authorized request using credentials supplied by the test environment
assert the documented success status and response fields
read the reservation through its supported read operation
repeat with the same idempotency key and compare the defined outcome
delete the test record and account in cleanup
```

Do not place secrets in source, command output, URLs, snapshots, or failure messages. Obtain credentials from the consuming project's approved secret mechanism and use the least access needed for the scenario.

## Distinguish workflows from checks and lower-level tests

- A health endpoint that answers "is this process reachable?" is a health check, not proof of a user or business workflow.
- A unit test of a route handler with mocked storage does not establish persistence or deployment configuration.
- A contract test can establish an encoded request and response expectation without exercising the full runtime.
- An API end-to-end scenario should state the application behavior it proves and the components it actually crosses.

Use API end-to-end tests for meaningful application behavior such as creating a reservation, applying a permission boundary, or recovering from a documented conflict. Avoid rechecking every validation value when a focused unit or integration suite can cover it more clearly.

## Make setup and cleanup repeatable

- Create unique synthetic records or a per-run namespace.
- Ensure setup can detect and report partial failure before scenario assertions begin.
- Put cleanup in the framework's guaranteed finalization mechanism or an equivalent `finally` path.
- Make cleanup safe when the record was never created, already removed, or the run was interrupted.
- Record whether cleanup succeeded; provide a documented recovery process for abandoned data.

See the [fictional API reservation](../examples/fictional-api-reservation-flow.md) for an illustrative request, response, and cleanup plan.
