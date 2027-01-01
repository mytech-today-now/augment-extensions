# Supply-Chain Security Rules Index

Use these rules to plan and review a software supply-chain workflow for a particular product and release path. Read the consuming project's security, procurement, privacy, build, release, incident, and records requirements first. Those requirements define the authority, policy, and risk tolerance for the work.

## Workflow sequence

1. Define scope, roles, decision rights, and locally approved gates in [Scope, roles, and risk](01-scope-roles-and-risk.md).
2. Create a release-linked inventory using [SBOM lifecycle](02-sbom-lifecycle.md).
3. Capture and inspect [build provenance](03-build-provenance.md).
4. Establish trust through [signing and verification](04-signing-and-verification.md).
5. Review and maintain [dependency findings](05-dependency-scanning-and-exceptions.md).
6. Assess and monitor suppliers using [vendor risk assessment](06-vendor-risk-assessment.md).
7. Coordinate decisions and responses using [release operations and evidence](07-release-operations-and-evidence.md).

## Rules of use

- Tie evidence to the exact source revision and artifact that is being released or consumed.
- Identify the evidence producer, verifier, owner, time, scope, and limitations.
- Distinguish `pass`, `fail`, `not run`, `unavailable`, `stale`, and `uncertain` outcomes in the project's own record.
- Treat a valid signature, a provenance document, an SBOM, a scanner result, or a supplier questionnaire as evidence to assess, not as a security guarantee by itself.
- Follow local authority for thresholds, release holds, mitigations, exceptions, supplier restrictions, and risk acceptance.
- Do not include real secrets, live credentials, private customer data, or unnecessary supplier-confidential information in records or examples.

## Related material

- [README](../README.md) describes the workflow and authoritative standards references.
- [Examples](../examples/README.md) contains adaptable records and a synthetic failed-verification scenario.
