# Spec Delta

## Purpose

This workflow helps teams carry proportionate security decisions and evidence across requirements, design, implementation, testing, release, and operations. It keeps unresolved questions and findings connected to later work without enforcing a policy or claiming assurance.

## ADDED Requirements

### Requirement: Security work is proportionate to change risk
The workflow SHALL help teams identify change triggers, inspect relevant assets, data, users, trust assumptions, exposed capabilities, dependencies, policies, and unknowns, then select a scope proportionate to risk and uncertainty. It SHALL NOT impose a universal risk scale, activity, role, or threshold.

#### Scenario: A low-impact change is triaged
- **WHEN** a team determines that a change has limited security impact
- **THEN** the guidance supports recording the basis, applicable requirements, and conditions that would trigger a deeper review

#### Scenario: A change adds sensitive data or authority
- **WHEN** a change materially affects sensitive data, external exposure, identity, privileged action, dependency trust, or a significant uncertainty
- **THEN** the guidance prompts a broader review and identifies specialist work that may apply

### Requirement: Lifecycle decisions and evidence remain traceable
The workflow SHALL connect observable security requirements and acceptance criteria to design decisions, implementation changes, verification evidence, findings, release context, and later feedback. It SHALL distinguish verified facts, assumptions, claims, unknowns, and unverified controls.

#### Scenario: A requirement moves into design and implementation
- **WHEN** a security requirement is carried into a planned change
- **THEN** the guidance preserves its rationale, observable outcome, responsible follow-up when known, and planned verification across later stages

#### Scenario: A design control cannot yet be verified
- **WHEN** evidence for a proposed control is unavailable or incomplete
- **THEN** the guidance records the control as a claim or open question and carries the needed evidence into implementation or testing

### Requirement: Testing and release preserve finding disposition
The workflow SHALL guide teams to choose checks based on relevant risks, record their scope and limitations, connect findings to remediation and retesting, and compare the released artifact and configuration with the reviewed change. Finding dispositions and residual risk SHALL follow the consuming project's policy.

#### Scenario: A verification check finds an issue
- **WHEN** a selected check or review reports a security concern
- **THEN** the guidance connects the finding to its affected requirement or design decision, disposition, remediation, and retest evidence

#### Scenario: A release has unresolved security findings
- **WHEN** a candidate release contains a finding or exception that is not resolved
- **THEN** the guidance directs the team to the consuming project's decision process and to record the disposition without inventing a universal gate or approval role

### Requirement: Operational feedback updates future security work
The workflow SHALL explain how relevant incidents, security findings, dependency changes, configuration changes, and operational evidence can update requirements, design decisions, tests, or follow-up records. Ongoing monitoring and incident response SHALL remain the responsibility of applicable project processes or focused guidance.

#### Scenario: Operational evidence changes an assumption
- **WHEN** an incident, recurring finding, dependency change, or observed control behavior challenges an earlier assumption
- **THEN** the guidance prompts the team to update the affected record and reconsider relevant requirements, design, implementation, or verification

### Requirement: Guidance remains static and project-agnostic
The module SHALL describe recommendations separately from consuming-project requirements. It SHALL NOT install or run tools, access systems, authorize testing, enforce approval, define universal policy, certify compliance, or claim that a scan, checklist, or completed workflow proves security.

#### Scenario: A consumer links the workflow
- **WHEN** a project links workflows/secure-sdlc
- **THEN** the available content is static guidance and the project retains its own security, privacy, risk, release, and incident policies

### Requirement: The module uses generic manifest discovery
The module SHALL declare its canonical workflow identity, complete contained file inventory, and human-browsable Markdown assets so existing CLI and GUI paths can list, search, show, browse, link, and unlink it without a module-specific registry or GUI branch.

#### Scenario: A consumer browses the installed workflow
- **WHEN** Augx discovers the valid module manifest
- **THEN** its declared README, rules, and examples are available through existing static browsing and its manifest is not presented as guidance
