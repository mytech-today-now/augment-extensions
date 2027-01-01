# Design Debt Workflow

## Purpose

Provide an evidence-based process for identifying, deciding, remediating, verifying, and preventing harmful design debt while leaving each consuming project in control of product decisions and approval routes.

## ADDED Requirements

### Requirement: Audit scope and limits are explicit

The workflow SHALL require a stated review scope, sampled areas and states, applicable sources, evidence limits, and date or revision when available. It SHALL prohibit claiming complete audit coverage from a sample.

#### Scenario: Begin a bounded audit
- **WHEN** a team reviews representative screens, flows, components, content, platforms, or states
- **THEN** it records the boundary, sampled coverage, sources of truth, evidence, and known blind spots

### Requirement: Variation is not debt by itself

The workflow SHALL define design debt as an evidenced mismatch with a current applicable expectation that causes a supported user, accessibility, functional, maintenance, or delivery cost. It SHALL distinguish that mismatch from intentional variation, approved exceptions, platform constraints, experiments, and product evolution.

#### Scenario: Observe a product difference
- **WHEN** an observed difference may be intentional or harmful
- **THEN** the finding records the applicable expectation and evidence when known and does not classify the difference as debt solely because it varies

### Requirement: A finding has a reusable evidence record

The workflow SHALL provide record fields for the observed condition, affected area and journey, expected or approved behavior when known, evidence, suggested direction, and status.

#### Scenario: Record an observed condition
- **WHEN** a contributor records a candidate finding
- **THEN** the record separates the observation from interpretation and recommendation and links the available evidence

### Requirement: A finding preserves uncertainty and ownership

The workflow SHALL record supported impact, scope or reach, recurrence, confidence, relevant design source or implementation, dependencies, and owner or decision route. Unknown information SHALL remain explicitly unknown.

#### Scenario: Record incomplete context
- **WHEN** impact, recurrence, authority, ownership, or a source cannot be established
- **THEN** the record states the gap and does not replace it with an invented value or claim

### Requirement: Evidence handling protects sensitive data

The workflow SHALL require evidence capture to follow the consuming project's privacy and confidentiality rules and to minimize personal, customer, confidential, and secret data in records, screenshots, and examples.

#### Scenario: Attach a screenshot
- **WHEN** a screenshot or log could expose sensitive information
- **THEN** the contributor follows local access and redaction rules and records only the minimum useful evidence

### Requirement: Findings can be classified consistently

The workflow SHALL offer categories for inconsistency, duplicated patterns, obsolete guidance, token or component drift, interaction or content mismatch, accessibility concerns, responsive or platform divergence, and unclear ownership.

#### Scenario: Categorize a cross-discipline finding
- **WHEN** a finding crosses design, accessibility, product, and implementation boundaries
- **THEN** its category and handoff preserve the boundary without assigning every decision to one role

### Requirement: Assessment does not hide uncertainty in a score

The workflow SHALL guide separate assessment of user impact, scope, recurrence, accessibility or functional risk, confidence, effort, and dependencies. It SHALL NOT prescribe a universal numeric formula, weighting, threshold, or product metric. Any example model SHALL be labeled illustrative and adaptable.

#### Scenario: Compare findings for sequencing
- **WHEN** a team assesses several findings
- **THEN** it keeps available evidence, impact, confidence, effort, dependencies, and local priority policy distinguishable

### Requirement: Decisions follow local authority

The workflow SHALL describe outcomes such as fix, consolidate, migrate, document, defer, and accept as an intentional exception. It SHALL direct decisions through local goals, ownership, and approval routes.

#### Scenario: Propose an exception without authority
- **WHEN** no authorized decision is recorded for a proposed variation
- **THEN** its state remains unresolved or pending and it is not described as accepted

### Requirement: Deferral and acceptance retain rationale

The workflow SHALL require a rationale, authorized decision owner, known impact, and any project-established review trigger when work is deferred or a variation is accepted. It SHALL NOT invent an expiry date.

#### Scenario: Defer or accept through an authorized route
- **WHEN** a locally authorized owner defers work or accepts an intentional exception
- **THEN** the record includes the rationale, owner, impact, and locally established review trigger

### Requirement: Remediation follows project sources and compatibility

The workflow SHALL connect findings to authoritative design decisions, guidance, implementation work, owners, compatibility policy, review processes, and incremental migration. It SHALL preserve approved behavior unless an authorized decision changes it.

#### Scenario: Plan a shared pattern change
- **WHEN** remediation changes a shared pattern, component, content rule, or foundation
- **THEN** the plan names affected consumers, local owners, migration steps, communication, and recovery considerations when needed

### Requirement: Closure requires current verification evidence

The workflow SHALL prohibit closing a finding solely because its ticket is marked complete. Closure SHALL link evidence of the intended change and consider relevant states, affected platforms, accessibility, responsive behavior, content, interactions, and regression checks.

#### Scenario: Verify a remediation
- **WHEN** remediation is reported complete
- **THEN** the record links current checks for relevant journeys and states and leaves skipped or unavailable checks visible

### Requirement: Prevention and agent behavior stay evidence-based

The workflow SHALL recommend proportionate review habits, shared patterns, decision records, ownership, and feedback into local delivery. Measurements SHALL be scoped and available; counts and scores SHALL be identified as proxies rather than proof of impact or quality. Agents SHALL inspect project sources, state gaps, avoid unsupported claims and broad unsolicited redesigns, and request an owner decision only when needed to proceed safely.

#### Scenario: Evidence or authority is unclear
- **WHEN** available project evidence cannot establish the current source, impact, authority, or owner
- **THEN** the agent records what is unknown, avoids presenting an inference as fact, and asks only for a decision needed to proceed safely

#### Scenario: Report a sampled audit
- **WHEN** an audit or remediation review is reported
- **THEN** it states scope and evidence limits and presents any counts or scores only as scoped proxies
