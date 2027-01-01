# workflows/supply-chain-security Specification

## Purpose

Provides reusable, tool-neutral guidance for building and consuming software with traceable composition, trustworthy build evidence, controlled dependencies, and reviewed supplier risk.

## Requirements

### Requirement: Release SBOMs are traceable and their completeness is reviewed
The module SHALL guide teams to generate and validate a software bill of materials for a delivered release, associate it with the source revision and artifact identity, review dependency relationships and useful component metadata, record known gaps, retain the evidence, and refresh it when release inputs or contents change.

#### Scenario: Prepare an SBOM for a release
- **WHEN** a team prepares a software release
- **THEN** the release record identifies the SBOM, its format and version, its source revision, and the exact artifact it describes
- **AND** a reviewer records whether direct and transitive components and their relationships are sufficiently represented for the project's use

#### Scenario: Inventory coverage is incomplete
- **WHEN** generation or validation reveals missing, unknown, or out-of-scope components
- **THEN** the team records the limitation and its owner
- **AND** it does not describe the inventory as complete without supporting evidence

### Requirement: Build provenance is verified against the artifact and expected process
The module SHALL guide producers to retain provenance that identifies the output, source, relevant resolved inputs, builder, build type, and supported process details, and guide consumers to verify the record against the exact artifact and their trust policy. It SHALL state that provenance is evidence to inspect and is not a guarantee that the process or inputs were safe.

#### Scenario: Review provenance for a candidate artifact
- **WHEN** a consumer evaluates provenance before accepting an artifact
- **THEN** the consumer checks that the subject matches the artifact digest and that the source, builder, inputs, and process satisfy local expectations
- **AND** the decision records the provenance and any verification limitations

#### Scenario: Provenance is missing, inconsistent, or untrusted
- **WHEN** required provenance is absent, refers to a different artifact, or fails a trust or policy check
- **THEN** the consumer holds the artifact from the protected use and routes the failure to an accountable owner
- **AND** the missing or invalid evidence is not reported as a successful verification

### Requirement: Artifact and attestation signatures are verified before use
The module SHALL guide producers to sign the intended artifacts and attestations using managed signing identities, and guide consumers to verify the exact artifact identity, signature validity, signer identity, and trust policy before consumption. It SHALL cover key or identity protection, rotation, compromise response, and revocation, and SHALL require a safe response to missing, invalid, expired, or untrusted signatures.

#### Scenario: Verify a signed release
- **WHEN** an artifact is considered for publication, deployment, or installation
- **THEN** the consumer verifies its signature and expected signer or build identity against the configured trust roots and policy
- **AND** the verification result is associated with the artifact digest and recorded

#### Scenario: Signature verification fails
- **WHEN** verification is missing, invalid, revoked, or tied to an untrusted identity
- **THEN** the artifact is held from the protected action and the failure is escalated to the responsible owner
- **AND** a retry or exception does not make the failed verification appear successful

### Requirement: Dependency findings are triaged and exceptions remain accountable
The module SHALL guide teams to inventory direct and transitive dependencies and their resolved sources, scan applicable vulnerability and license risks, triage findings in project context, remediate and rescan, and record exceptions with an owner, rationale, scope, approval, and expiry or review condition. It SHALL NOT recommend bypassing a security control to make a build pass.

#### Scenario: A scanner reports a dependency finding
- **WHEN** vulnerability or license scanning produces a finding
- **THEN** an owner reviews the affected component, dependency path, source, evidence, and project impact
- **AND** the record captures remediation, mitigation, a justified exception, or an unresolved disposition and its next review

#### Scenario: A dependency exception is accepted
- **WHEN** an authorized project decision maker accepts a dependency risk temporarily
- **THEN** the exception names its scope, rationale, accountable owner, approval, compensating action when applicable, and expiry or review condition
- **AND** scanning continues so changed advisories or dependency resolution can reopen the decision

### Requirement: Vendor risk is assessed proportionately and revisited
The module SHALL guide teams to assess suppliers according to service criticality, data and system access, security evidence, vulnerability and incident handling, update integrity, support lifecycle, and ongoing changes. It SHALL direct teams to record evidence dates, gaps, owners, decisions, and review triggers, and SHALL leave thresholds and risk acceptance to the consuming project's context and authority.

#### Scenario: Assess a supplier before adoption
- **WHEN** a team considers a supplier or externally delivered component
- **THEN** the review records the supplier's role, criticality, access, relevant evidence, gaps, accountable owner, and decision rationale
- **AND** the depth of review reflects the potential impact and exposure

#### Scenario: Supplier evidence is unavailable or stale
- **WHEN** relevant supplier evidence cannot be obtained or no longer reflects the service
- **THEN** the owner records the uncertainty and evaluates a proportionate mitigation, limitation, escalation, or rejection
- **AND** the missing evidence is not treated as proof of acceptable security

### Requirement: Supply-chain controls have owners, evidence, and failure paths
The module SHALL connect development, build, release, deployment, and consumption checks to responsible roles, retained evidence, project-defined gates, escalation, and recovery. It SHALL distinguish a passed check from a failed, skipped, unavailable, stale, or uncertain result, and SHALL leave approval and risk acceptance with authorized project roles.

#### Scenario: A release check cannot be completed
- **WHEN** an applicable inventory, scan, provenance, signature, or supplier check fails or is unavailable
- **THEN** the release owner records the result, affected artifact, impact, evidence, and escalation path
- **AND** the next action follows the consuming project's gate and exception policy

### Requirement: The module is available through canonical Augx discovery and browsing
The module SHALL use the canonical ID `workflows/supply-chain-security` and declare valid contained files and GUI assets so existing CLI and GUI flows can discover, search, show, browse, link, unlink, validate, and package its static guidance without a module-specific runtime branch.

#### Scenario: Find and read source or packaged guidance
- **WHEN** a user searches for or opens the module in a source checkout or packaged consumer
- **THEN** the canonical module appears once and its README, rules, and examples are available as static text through existing Augx paths
- **AND** link and unlink operations follow existing behavior and preserve unrelated consumer configuration
