# Choose Safe Environments and Data

## Purpose

Produce useful test evidence while protecting people, secrets, production systems, external services, and project budgets.

## Choose an isolated target

Prefer a local, disposable, sandbox, or dedicated test environment whose access and side effects are understood. Before running a test, identify its target, credentials source, network access, persistence, integrations, cleanup behavior, and owner. Confirm that the environment is appropriate for the risk and scope.

Before execution, check the following:

1. Confirm the target identity and owner, and verify it is isolated from unrelated or production state.
2. Identify the data source, synthetic-data plan, credential handling, and any sensitive material that could appear in artifacts.
3. Identify network calls, downstream automation, destructive actions, cost exposure, and cleanup obligations.
4. Confirm required authorization and limits before any external, destructive, costly, or irreversible effect.
5. Record each mock or substitute and the boundary it bypasses.

Do not infer that a target is safe because it is named `test` or `staging`. Check that it cannot silently write to production data, send real messages, charge accounts, publish content, or affect another tenant. Isolate parallel runs when shared state can change results.

## Use safe, representative data

Use synthetic data designed to exercise the relevant cases. Keep test records fictional and avoid real credentials, personal data, customer data, or production snapshots unless the consuming project has an approved process that explicitly permits the use. Minimize data to what the case needs. Scrub sensitive values from logs, traces, screenshots, artifacts, and failure reports.

If data is derived from a real source, follow the project's authorization, minimization, de-identification, retention, and access controls. Do not assume that replacing names alone makes data anonymous. Record the source and safeguards at the level permitted by project policy without copying sensitive values into the strategy.

## Require authorization for risky effects

Obtain explicit authorization from the project owner before a test that may cause external, destructive, costly, or irreversible effects. Clarify the allowed target, action, budget or limit, timing, and cleanup. If authorization or target identity is unclear, do not run the test. Use a simulator or disposable fixture when it can answer the question adequately, and state what remains unverified.

Review effects such as deleting or mutating records, sending notifications, creating public resources, calling paid services, changing access, invoking real devices, or triggering downstream automation. A test being automated does not make its effects harmless.

## Describe evidence substitutes

Identify mocks, fakes, stubs, emulators, simulators, recorded responses, sandbox services, and other substitutes. State which behavior they model and which real boundary they bypass. A unit test with a mocked provider can verify caller decisions, but it cannot establish that the provider accepts the request. A simulated device can verify application logic, but it does not establish hardware behavior.

Keep the test safe first, then make its evidence claim precise. The strategy should let a reviewer understand what actually ran without exposing secrets or sensitive data.
