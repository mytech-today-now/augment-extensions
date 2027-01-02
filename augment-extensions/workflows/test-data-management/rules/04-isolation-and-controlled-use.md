# Isolation and Controlled Use

Keep test data and every resource it can affect inside an explicit, approved boundary. Use project-supported isolation mechanisms and verify the actual destination before creating or changing state.

## Isolate tests from each other and from environments

Prefer a disposable environment for state-changing tests when the consuming project supports one. Separate test, development, CI, staging, and production identities, credentials, storage, networks, tenants, and connected services where applicable. Confirm the selected account, endpoint, namespace, database, and tenant using trusted project configuration or an owner-provided method.

Use a unique test or run identifier and ownership labels for rows, accounts, files, buckets, queues, snapshots, and other resources when the platform supports them. Keep parallel tests from sharing mutable records unless shared state is the explicit test subject. Avoid reusing expired or unknown fixtures.

## Bound changes

Select the target explicitly. Where available and appropriate, use an allowlist of exact targets, ownership labels, a disposable scope, and a preview or dry run before a risky operation. Review what the preview would affect and compare it with the authorized test scope. A preview shows intended selection only; it does not grant permission or guarantee a later operation has the same target.

Before a state-changing operation:

1. Confirm the environment, account, tenant, identity, and permission with the approved project method.
2. Match the target to the recorded purpose and allowlisted scope.
3. Review the preview and ownership labels where the platform provides them.
4. Stop if the selected resources include anything outside the test's confirmed boundary.

Do not use broad destructive commands, guessed paths, wildcard targets, or name similarity as proof of ownership. Never infer that a resource belongs to a test only because its name contains a test-like word.

## Fail safely on uncertainty

If the environment, target, identity, permission, owner, resource identifier, or isolation boundary cannot be confirmed, stop before writing, transforming, sharing, or deleting data. Ask the responsible owner to establish the boundary. Do not try a nearby environment or a broader target as a fallback.

Check that mocked or stubbed services actually intercept side effects. Use project-approved controls to prevent test actions from contacting real people, external services, or production systems. Report any boundary that could not be verified.
