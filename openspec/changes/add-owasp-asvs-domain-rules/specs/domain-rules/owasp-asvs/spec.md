# Spec Delta

## Purpose

Provides static, project-agnostic guidance for focused application security reviews that use a verified, version-qualified OWASP ASVS release to scope expectations, examine evidence, record uncertainty, and communicate findings.

## ADDED Requirements

### Requirement: ASVS guidance is versioned, source-backed, and distinct from general security advice

The `domain-rules/owasp-asvs` module SHALL identify the stable ASVS release checked, link to authoritative OWASP sources, and provide original review guidance without reproducing the standard or asserting certification, compliance, legal advice, or guaranteed security.

#### Scenario: Use a version-qualified standard reference
- **WHEN** an agent records an ASVS chapter or requirement in a review
- **THEN** the selected release is stated with the reference and the official source is linked
- **AND** an unverified identifier or definition is omitted rather than guessed

#### Scenario: Keep general secure-coding scope separate
- **WHEN** a reviewer needs implementation advice beyond ASVS review workflow
- **THEN** the module points to relevant general security guidance
- **AND** it does not duplicate that guidance as a second secure-coding standard

### Requirement: ASVS review guidance requires explicit scope and applicability

The module SHALL direct reviewers to establish the application boundary and review purpose, select a suitable stable ASVS release and verification level, and record requirement applicability using project evidence and risk context.

#### Scenario: Scope a review from available evidence
- **WHEN** an agent begins an application security review
- **THEN** it records the target, architecture, data sensitivity, interfaces, trust boundaries, deployment context, purpose, exclusions, and evidence sources
- **AND** unknown scope details remain explicit questions or limitations

#### Scenario: Select applicable expectations
- **WHEN** a reviewer chooses an ASVS level and requirements for a project
- **THEN** the release and level are stated and applicability is reasoned from the standard and documented project context
- **AND** requirements are not assumed applicable or inapplicable solely from a technology label

### Requirement: Review results preserve evidence limits and uncertainty

The module SHALL define consistent per-requirement dispositions, require evidence or rationale for each disposition, and distinguish source review from tests, dynamic assessment, penetration testing, production verification, and formal assessment.

#### Scenario: Record incomplete evidence honestly
- **WHEN** a requirement lacks sufficient evidence, its implementation has not been reviewed, or it is outside scope
- **THEN** the review records the appropriate non-pass disposition and a concise reason
- **AND** missing evidence or an unrun test is never reported as verified

#### Scenario: Record a reasoned non-applicable disposition
- **WHEN** a reviewer marks an expectation not applicable
- **THEN** the record identifies the relevant architecture or feature evidence and explains why the expectation does not apply

### Requirement: Findings and review summaries are actionable and contextual

The module SHALL guide reviewers to report verified evidence, affected surfaces, security impact, reproduction or verification detail when available, and practical recommendations while keeping severity and priority tied to a documented method and project context.

#### Scenario: Report a confirmed finding
- **WHEN** evidence supports a security defect
- **THEN** the finding distinguishes observed facts from assumptions and suggestions
- **AND** it includes a verified location or affected surface and enough detail for a follow-up reviewer to validate it

#### Scenario: Summarize assurance limits
- **WHEN** an agent reports review outcomes
- **THEN** the summary states the examined evidence and work not performed
- **AND** it makes no unsupported compliance or universal severity claim

### Requirement: Review examples are static, synthetic, and non-operational

Examples shipped with the module SHALL use fictional inert data, label themselves illustrative, preserve review disposition distinctions, and require no external service or live target.

#### Scenario: Browse a synthetic review example
- **WHEN** a user reads a module example
- **THEN** it is clear that the example is not evidence of an actual assessment
- **AND** it contains no credentials, personal data, live target, or instruction that acts on an external system
