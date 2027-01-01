# Supply-Chain Review Record Template

Use one record per defined product, release, or supplier decision. Replace every bracketed prompt with project evidence or state why it is unknown or not applicable. This template is not a completed assessment and does not authorize a release or risk acceptance.

## 1. Review scope and authority

- Product or service: [name and purpose]
- Release or supplier decision: [version, change, channel, or service]
- Scope and exclusions: [repositories, artifacts, environments, components, suppliers]
- Source repository and immutable revision: [reference]
- Accountable owner: [role or approved contact]
- Evidence reviewers: [roles]
- Decision authority and policy: [project policy and authorized approver]
- Review date and trigger: [date or event]
- Next review condition: [date or event]

## 2. Artifact identity and SBOM

- Candidate artifact name and immutable identity: [name and digest or project-approved identifier]
- Build or release reference: [approved evidence reference]
- SBOM format and version: [selected format and schema version]
- Generator and version: [tool and version]
- Generation time and source revision: [timestamp and revision]
- SBOM evidence reference: [protected location]
- Covered dependency scopes: [runtime, build, test, optional, platform-specific, or other]
- Completeness comparison: [lockfile, resolved inputs, packaged content, vendored code, or other evidence]
- Validation method, version, and result: [result and evidence reference]
- Known gaps or exclusions: [details, owner, impact, and follow-up]

## 3. Dependency review

- Lockfiles and resolved sources reviewed: [files or protected references]
- Vulnerability scanner and advisory source versions: [tools or sources and versions]
- License review source and owner: [evidence and authorized reviewer]
- Scan time, artifact scope, and result: [timestamp, identity, and outcome]
- Findings and disposition:

| Component and dependency path | Evidence and impact | Owner | Remediation or mitigation | Rescan result |
|---|---|---|---|---|
| [component and direct or transitive path] | [advisory or license evidence, scope, and context] | [role] | [change, mitigation, or open action] | [result and evidence reference] |

## 4. Build provenance

- Provenance format and predicate version: [format and version]
- Subject artifact identity: [must match the candidate artifact]
- Source repository and revision: [verified values]
- Builder identity and expected policy: [identity and policy reference]
- Build definition and relevant input references: [definition, dependencies, parameters, and supporting evidence]
- Signature and provenance verifier versions: [versions]
- Verification time and result: [pass, fail, unavailable, stale, or uncertain]
- Verification limitations or discrepancies: [details and owner]

## 5. Artifact and attestation signatures

- Artifact digest covered: [must identify exact bytes]
- Signature or bundle evidence reference: [protected location]
- Expected signer, issuer, or builder identity: [project policy reference]
- Trust roots and verification policy version: [approved references]
- Revocation or identity status checked: [method, time, and result]
- Transparency or inclusion evidence, if required: [reference and result]
- Verification result and verifier: [result, role, and time]
- Key or identity rotation, compromise, or revocation concerns: [details or none found with supporting evidence]

## 6. Supplier assessment

Complete for each supplier that affects this scope.

- Supplier and product or service: [name and role]
- Criticality rationale: [impact, exposure, substitutability, and recovery context]
- Data, access, and integration boundary: [classification, access, systems, and data flow]
- Evidence reviewed: [source, scope, issuer, assessment period, and date]
- Vulnerability, incident, update, and support practices: [evidence and gaps]
- Subcontractor or upstream dependencies, if relevant: [evidence or unknown]
- Decision and conditions: [authorized outcome and rationale]
- Actions, owner, approver, and due date: [details]
- Reassessment triggers: [events and project-defined review date]

## 7. Exceptions and residual risk

For each exception allowed by project policy, record:

- Affected finding, component, supplier, artifact, and release scope: [exact scope]
- Evidence and reason for temporary acceptance: [references and rationale]
- Residual risk and compensating controls: [details]
- Accountable owner and authorized approver: [roles]
- Remediation or mitigation plan: [actions and owners]
- Expiry date or review condition: [date or trigger]
- Reopening events: [advisory, source, artifact, supplier, or policy changes]

An exception does not change a failed check into a pass. Keep the result and approved exception visible as separate facts.

## 8. Release or adoption decision

- Required checks and policy versions: [list]
- Outcome for each check: [pass, fail, not run, unavailable, stale, or uncertain]
- Evidence bundle reference and access controls: [protected location]
- Decision: [project-approved outcome]
- Decision rationale and limitations: [summary]
- Accountable approver and time: [role and timestamp]
- Escalations or follow-up actions: [owner and due date]

## 9. Reassessment and closure

- Events that can stale this record: [source, dependency, artifact, identity, supplier, policy, or operating changes]
- Recheck owner and completion evidence: [role and evidence reference]
- Retention and disposal policy: [policy reference]

Do not copy private keys, credentials, personal data, or unnecessary confidential material into this record. Store evidence under the consuming project's access and retention rules.
