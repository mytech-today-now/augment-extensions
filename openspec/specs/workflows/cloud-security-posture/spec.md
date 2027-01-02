# workflows/cloud-security-posture Specification

## Purpose

Provides project-agnostic static guidance for continuously assessing cloud configuration risk and routing approved, evidence-backed remediation through verification and drift review.

## Requirements

### Requirement: Assessment scope and authorization are explicit
The workflow SHALL guide teams to record the in-scope cloud organizations, accounts, projects, subscriptions, resources, environments, owners, business context, sources, and authorization before assessment. Assessment guidance SHALL default to read-only and leave scope and approval decisions to the consuming organization.

#### Scenario: An asset is outside the approved scope
- **WHEN** an inventory or assessment identifies an asset with no documented owner or authorization
- **THEN** the workflow records it as an unresolved scope decision and routes it to the responsible owner
- **AND** it does not direct a scan or change against that asset

### Requirement: Policies and findings retain versioned evidence
The workflow SHALL guide teams to identify the policy or benchmark, version, scope, assessment time, source, and coverage for each result. Findings SHALL preserve relevant observations, provenance, confidence, assumptions, and limitations without recording secrets or claiming evidence that was not collected.

#### Scenario: No applicable policy covers a configuration
- **WHEN** an assessment cannot match a resource to an approved policy version
- **THEN** the result is recorded as unassessed or a documented coverage gap
- **AND** it is not reported as compliant or as a confirmed violation

### Requirement: Configuration risks cover the stated posture scope
The workflow SHALL guide detection and recording of misconfigurations, excessive permissions, and unintended public exposure within authorized scope. It SHALL distinguish observed configuration from inferred reachability, exploitability, or impact and preserve unresolved validation needs.

#### Scenario: A policy flags public access settings
- **WHEN** a configuration result shows a public access control is enabled
- **THEN** the finding records the observed setting, affected resource, policy version, and evidence source
- **AND** it does not claim public reachability unless that reachability was separately established

### Requirement: Findings are prioritized with local context
The workflow SHALL guide teams to consider exposure, privilege, exploitability, affected assets, business impact, existing controls, and confidence when prioritizing findings. Scores SHALL remain inputs with documented rationale and uncertainty, not automatic severity or deadlines.

#### Scenario: A high score conflicts with asset context
- **WHEN** a published score or policy severity conflicts with the resource's verified exposure or business impact
- **THEN** the owner records the local priority, evidence, confidence, and reassessment triggers
- **AND** the score alone does not determine remediation order

### Requirement: Ownership and exceptions remain accountable
The workflow SHALL guide routing each finding to an accountable owner and recording the decision, rationale, approval authority, and next review. An exception SHALL be scoped, justified, time-bounded or review-dated, and include compensating controls and a removal or reassessment plan; it SHALL remain distinct from remediation and verified closure.

#### Scenario: A team requests a temporary exception
- **WHEN** an owner cannot remediate a finding within the locally defined process
- **THEN** the record captures the authorized approver, scope, rationale, controls, review or expiry date, and removal plan
- **AND** an unapproved or expired exception remains unresolved

### Requirement: Remediation requires authorization and controlled rollout
The workflow SHALL treat assessment as read-only by default and state that changes to real cloud environments require explicit authorization and applicable change controls. Remediation guidance SHALL address impact, blast radius, dependencies, staged rollout, validation, rollback, monitoring, and evidence retention.

#### Scenario: A proposed change can affect multiple workloads
- **WHEN** a remediation plan may change access, availability, data exposure, or dependent resources
- **THEN** the plan identifies the authorized approver, affected scope, staged validation, monitoring, rollback, and retained evidence
- **AND** static guidance does not execute or implicitly authorize the change

### Requirement: Closure and drift decisions use verification evidence
The workflow SHALL guide independent verification of the intended configuration after remediation and reassessment for recurrence, scope changes, or drift. Records SHALL state the verification source, time, coverage, residual risk, and limits, and SHALL not treat an unexecuted plan or missing observation as proof of closure.

#### Scenario: A finding is absent from an incomplete reassessment
- **WHEN** a follow-up assessment does not observe a finding but does not cover the affected resource or setting
- **THEN** the workflow records incomplete verification and the remaining coverage gap
- **AND** it does not mark the finding closed or the risk absent

### Requirement: Guidance and examples stay static and technology-neutral
The module SHALL provide reusable guidance and clearly synthetic examples without selecting unsupported providers or tools. It SHALL NOT use credentials, scan live accounts, modify cloud resources, claim that the guidance guarantees security or compliance, or present fictional observations as live evidence.

#### Scenario: A reader adapts the lifecycle example
- **WHEN** a reader uses an example record or policy-as-code recommendation
- **THEN** the example is identified as synthetic and requires local authorization, testing, approval, monitoring, and rollback planning before any real change
- **AND** the module makes no certification or provider-capability claim

### Requirement: The workflow uses canonical Augx discovery and GUI browsing
The module SHALL use the canonical ID `workflows/cloud-security-posture` and declare a complete file inventory with contained static GUI assets so existing Augx discovery, search, show, validation, listing, and GUI browsing can expose it without a module-specific registry.

#### Scenario: A user browses the workflow in Augx GUI
- **WHEN** a user selects the workflow from the existing module browser
- **THEN** the GUI displays its declared name, category, description, README, rules, and examples as readable static content
- **AND** existing loading, missing-asset, and error behavior for other modules remains unchanged
