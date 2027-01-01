# Scope, Roles, and Risk

Set the boundary and authority before choosing tools or accepting evidence. Use the consuming project's policies and risk model. This rule does not set universal security thresholds or approve a release.

## Define the scope

Record which software product, repository, release channel, build environment, deployment path, and consuming parties are in scope. Identify artifacts that are published, installed, deployed, embedded, or used only during build and test. Include dependencies and external services that can affect a delivered artifact or its security properties.

Trace the relevant path from source changes through build inputs, generated artifacts, signing, publication, deployment, and consumption. Note alternate paths such as emergency builds, manual release steps, cached artifacts, vendored code, generated code, plugins, and externally hosted build services. State what is out of scope and why.

Map trust boundaries. Identify who may change source, build definitions, dependencies, signing identities, release metadata, registries, deployment configuration, and vendor accounts. Include the effect of compromise or unavailability on confidentiality, integrity, availability, safety, users, and recovery.

## Assign accountable roles

Name an accountable owner for each decision and an operational owner for each control. Depending on the project, roles may include:

- Product or service owner for impact, release criteria, and accepted risk.
- Development and dependency owners for source changes, lockfiles, and remediation.
- Build platform owner for protected builders, provenance generation, and logs.
- Security or vulnerability owner for triage, verification expectations, and escalation.
- Signing administrator for key or identity policy, trust roots, revocation, and audit.
- Release owner for evidence review and hold or proceed decisions.
- Procurement or supplier owner for vendor evidence, contract conditions, and reassessment.
- Consumer or deployment owner for verification at installation and runtime boundaries.

The same person may hold more than one role if project policy permits. Record who may approve a temporary exception, who receives an escalation, and who can suspend a release or revoke a trust identity. Do not treat an agent, scanner, vendor response, or task closure as approval unless local policy explicitly grants that authority.

## Set project-specific expectations

Document locally approved requirements for:

- Which release artifacts require an SBOM, what scopes must be represented, and how completeness is described.
- Which builders, source revisions, build definitions, signing identities, and trust roots are acceptable.
- Which dependency, vulnerability, and license checks apply and how findings are triaged.
- What supplier evidence is needed for each relevant criticality or access level.
- Which failures hold a release, which mitigations are allowed, who can authorize an exception, and how long the decision remains valid.
- Where evidence is stored, who can access it, how long it is retained, and how it is protected from silent replacement.
- Which events trigger a fresh review, including a new release, relevant vulnerability, signing key event, supplier incident, service change, or support end date.

Set thresholds and review intervals from the product's impact, exposure, obligations, available evidence, and risk authority. Do not copy numeric values from an unrelated example or impose one score on every supplier and dependency.

## Capture a baseline

Before enabling a gate, inventory the release process and note existing evidence, uncovered paths, owners, dependencies, supplier connections, and operational limits. Record the intended improvement sequence and a date or event for reviewing remaining gaps. Avoid changing release behavior without the approvals and rollout controls required by the project.

## Evidence and failure handling

Keep a scoped record of the system, artifact, release path, owners, decisions, policy source, review date, and known gaps. If a control has no owner or no way to produce evidence, mark it as an unresolved gap and assign follow-up. Do not infer that a control exists because a tool is installed or a supplier advertises a capability.
