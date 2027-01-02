# Authority and Environment

Decide who owns the data and target before creating or using test data. The consuming project assigns owners and approvers. This guidance does not grant access or decide whether a purpose is permitted.

## Confirm the intended use

Before setup, record the test purpose and identify:

- The data owner or steward who can authorize the source and use.
- The test owner who is responsible for the fixture and cleanup.
- The target system or environment owner and the person or process that approves changes there.
- The data classification and handling rules that apply, including any privacy, security, contractual, or internal requirements defined by the project.
- The permitted source, minimum fields and volume, intended users, and allowed test purpose.
- The exact target environment, identities, services, tenants, storage, and network boundary that matter to the test.
- The retention, recovery, evidence, and deletion requirements, including who handles exceptions.

Do not infer approval from access, an old fixture, a successful test, a manager's title, or a module link. If ownership, authority, scope, or applicable policy is unclear, stop and ask the responsible owner before accessing or copying data.

## Treat production as out of scope by default

Production data and production systems are out of scope by default. A production export copied to a development, CI, test, or staging environment remains production-derived data. A staging label does not establish isolation or make sensitive data safe to use.

Any exception involving real or sensitive data or a production system requires explicit authorization from the relevant data and target owners through the consuming project's process. Confirm approved purpose, minimized fields and volume, transfer and storage controls, restricted identities, environment isolation, monitoring or stop conditions where needed, retention and deletion, and accountable owners before work begins. Use only safeguards the project has approved and can verify. If an exception or safeguard cannot be confirmed, do not proceed.

## Distinguish environments

Check the actual destination and boundaries, not only its name. Depending on the architecture, verify the selected account, project, endpoint, tenant, database, storage location, identity, credentials, network route, and connected services. Use credentials and service identities scoped to the approved test boundary. Keep production access and secrets out of test fixtures and test logs.

The consuming project defines which environment is permitted for a scenario. Do not assume that development, CI, staging, or a disposable environment is isolated without evidence from its owner and configuration.
