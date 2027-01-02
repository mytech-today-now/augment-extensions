# Review and Reporting

Use a short record to make data decisions reviewable before setup and to report actual outcomes afterward. Adapt it to the consuming project's required system of record. Keep the record free of raw protected data.

## Before use

Confirm and record:

- [ ] Test purpose, test owner, and data owner are identified.
- [ ] Data classification, permitted source, and approval for the purpose are confirmed.
- [ ] Target environment, tenant, identity, services, and access boundary are explicit.
- [ ] Synthetic data is preferred, or each real or derived source has the required approval and minimized scope.
- [ ] Transformations, separate mappings or keys, and the required review are documented.
- [ ] Fixture usefulness and residual disclosure checks are planned for the intended use.
- [ ] Isolation, unique ownership identifiers, and controls for external side effects are defined.
- [ ] Cleanup scope, responsible owner, failure and interruption handling, and retention rules are set before setup.
- [ ] Evidence location, access, redaction, and retention follow project policy.

If a required item is unknown or denied, stop and assign the decision to its owner. Do not change the test target to bypass the gap.

## After use

Report what actually occurred, which environment and fixture version were used, which checks ran, their limits, and who reviewed the result. Keep planned, attempted, failed, uncertain, and independently verified states distinct. For cleanup, explicitly state `planned`, `attempted`, `verified`, `failed`, `uncertain`, or `not run` as applicable. Include the owner and next action for unresolved work.

Record exceptions with the approving authority, approved purpose and scope, safeguards, evidence reference, and expiration or review condition required by the consuming project. Do not expose approval details or source data beyond their approved audience.

## State the module's limits

This is static guidance. Reading or linking it does not authorize data use, run a transformation, perform cleanup, establish that isolation works, or prove that data is safe or anonymous. Report only checks and outcomes supported by evidence from the consuming project.
