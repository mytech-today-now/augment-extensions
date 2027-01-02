# Spec Delta

## Purpose

Guide teams through an owned, adaptable credential lifecycle from inventory and recurring detection to exposure response, rotation, removal, verification, and prevention. The capability provides static guidance and does not operate scanners, secret stores, or credential controls.

## ADDED Requirements

### Requirement: Secret scope and ownership follow local policy

The workflow SHALL guide teams to identify relevant credential types, repositories, services, environments, owners, trust boundaries, authorized information sources, and applicable local handling policy. It SHALL distinguish credentials from public configuration and clearly synthetic test placeholders.

#### Scenario: An affected credential has no known owner
- **WHEN** inventory or a finding has no accountable service or credential owner
- **THEN** the workflow directs the team to record the ownership gap and route it through the consuming organization's process
- **AND** it SHALL NOT infer authority or invent a policy decision

### Requirement: Detection and prevention cover configured development and delivery paths

The workflow SHALL describe how teams can combine approved repository scanning, local development and pre-commit checks, CI gates, periodic scans, and relevant build or deployment artifact checks. It SHALL guide safe treatment of duplicates, false positives, baselines, and exclusions without presenting any particular vendor or policy as universal.

#### Scenario: A scan finds a duplicate candidate
- **WHEN** configured checks report the same candidate in multiple paths or report a possible false positive
- **THEN** the workflow directs reviewers to correlate findings and assess the candidate without copying its value into a record
- **AND** any baseline or exclusion SHALL have a narrow scope, owner, and review condition under local policy

### Requirement: Suspected exposure receives safe, evidence-based triage

The workflow SHALL distinguish suspected from confirmed exposure and guide teams to treat a potentially live credential as compromised until the authorized process assesses it. It SHALL preserve only minimum useful evidence and SHALL NOT place secret values in logs, tickets, examples, reports, or AI prompts.

#### Scenario: A potentially live credential is reported
- **WHEN** a finding could contain a live credential but its validity or exposure is not yet confirmed
- **THEN** the workflow directs the team to escalate through the local incident process, establish scope and ownership, and use a safe reference to the protected source evidence
- **AND** it SHALL NOT delay authorized containment while seeking stronger proof

### Requirement: Containment and credential rotation account for dependencies

The workflow SHALL guide authorized owners to decide whether to revoke, disable, replace, or rotate an exposed credential, coordinate dependent services and rollout order, validate intended operation, and verify invalidation of the old credential. It SHALL NOT prescribe universal deadlines or imply that deploying a replacement alone makes the old credential safe.

#### Scenario: A shared credential has dependent services
- **WHEN** an exposed credential is used by more than one service or environment
- **THEN** the workflow directs owners to coordinate a bounded replacement and validation plan while containing exposure as required by local policy
- **AND** it directs them to verify that the old credential is rejected after cutover

### Requirement: Removal and storage decisions include copies and history limits

The workflow SHALL cover inappropriate secret copies in source, configuration, documentation, test data, logs, build arguments, artifacts, and other relevant locations. It SHALL recommend approved secret-management facilities, scoped access, least privilege, and short-lived credentials or workload identity where supported. It SHALL explain that environment variables do not by themselves make a secret safe and that history rewriting does not revoke credentials or guarantee removal from copies.

#### Scenario: A secret is removed from the current tree
- **WHEN** a credential has been deleted from current source but may remain in repository history, clones, caches, archives, forks, or external systems
- **THEN** the workflow directs the team to verify credential invalidation first and follow an authorized repository-specific recovery process for history or copy cleanup
- **AND** it SHALL NOT claim that rewriting history removes every copy

### Requirement: Verification and recurrence claims stay within collected evidence

The workflow SHALL guide teams to verify old credential invalidation, replacement behavior in its intended scope, scanner and gate coverage, relevant artifacts, and owned exceptions or exclusions. It SHALL bound claims to checked paths and evidence and SHALL identify untested sources or remaining gaps.

#### Scenario: Repository checks omit a deployment artifact
- **WHEN** repository scans pass but a relevant built or deployed artifact was not checked
- **THEN** the workflow records that coverage gap and avoids claiming complete credential elimination
- **AND** recurrence-prevention work SHALL identify an owner and a verifiable follow-up

### Requirement: Records and reports exclude credential values

The workflow SHALL guide teams to record useful metadata such as credential type, affected location, owner, timestamps, response status, actions, and verification evidence without recording the credential value or a reversible encoding. Records SHALL follow local access, privacy, retention, and incident policies.

#### Scenario: A response record is prepared for a shared tracker
- **WHEN** responders document a suspected or confirmed exposure
- **THEN** the record uses a safe path or protected-evidence reference and states what was verified and what remains unknown
- **AND** it SHALL omit the credential value and unnecessary sensitive evidence

### Requirement: The workflow remains static and uses standard module discovery

The module SHALL provide synthetic, clearly nonfunctional examples and a valid canonical workflow manifest with contained user-facing guidance assets. Standard CLI and GUI behavior SHALL support discovery, search, display, static browsing, and reversible linking without module-specific execution behavior.

#### Scenario: A consuming project browses the installed module
- **WHEN** the installed CLI discovers `workflows/secrets-hygiene` from its manifest
- **THEN** its declared guide and example assets are available as static text through the generic workflow browser
- **AND** linking or browsing SHALL NOT execute a scanner or rotate a credential
