# Testing and Verification

Choose checks to answer questions about this change, not to accumulate tool output. Revisit the selection when requirements, design, dependencies, data, authority, or deployment behavior changes.

## Build a proportionate verification plan

Start from each applicable security requirement and material design decision. Identify the failure behavior that matters, the check most likely to provide evidence, the environment and data required, and the limitation of that check. Consider, when relevant:

- Unit or property checks for validation, authorization decisions, transformations, and denial behavior.
- Integration checks for identity, storage, queues, external interfaces, configuration, and failure handling.
- Security-focused checks or code review for the changed trust boundary or control.
- Dependency, build-artifact, infrastructure, and runtime-configuration review.
- Browser, device, accessibility, or manual checks when the changed behavior cannot be established by lower-level evidence.
- Authorized security assessment when the project determines that its scope and risk warrant it.

Use tools and test environments selected by the consuming project. A named category is an option, not a requirement to install a particular tool. Avoid live systems or sensitive data unless the project has authorized and scoped that activity.

## Record what the evidence means

For each check, preserve the requirement or risk it addresses, method and relevant version when useful, scope, environment class, test-data type, result, limitations, and evidence location. Separate checks that passed from checks that were not run, could not run, or only covered part of the path.

A passing unit test covers its assertions. A dependency report reflects its data and detection limits. A configuration review covers the examined configuration. A manual assessment covers its authorized scope. None alone establishes that the system is secure or compliant.

Use synthetic or approved test data. Follow the project's access and retention policy for logs, screenshots, traces, artifacts, and security findings. Do not include credentials or unnecessary production details in evidence.

## Handle findings and retest

Connect a finding to the affected requirement, design decision, asset, or boundary. Preserve the source, observed behavior, confidence, impact context, uncertainty, status, and next step according to local policy. Distinguish a confirmed finding from a hypothesis or unverified observation.

Track remediation through the project's issue or vulnerability process. A mitigation, exception, deferral, or acceptance must follow the project's decision authority and recordkeeping rules. After a change, select a retest that exercises the affected behavior and any relevant regression path. Record what the retest covered and what remains unknown.

Use workflows/vulnerability-management when findings need deeper triage, ownership, prioritization, exceptions, or closure. Use workflows/penetration-testing only when an authorized assessment is separately scoped and approved through the consuming project's process.

## Handoff

Pass release-relevant results, unresolved findings, retest evidence, limitations, and environment differences forward. A new finding or failed control may require a design or requirement update as well as a code fix.
