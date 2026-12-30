# workflows/code-review Specification

## Purpose

Provides reusable guidance for evidence-based AI-assisted and human code reviews grounded in the consuming repository's requirements, policies, and applicable rules.

## Requirements

### Requirement: Review scope is based on intended behavior and repository evidence
The module SHALL guide reviewers to identify the change, intended behavior, acceptance criteria, affected paths, and relevant tests, and to inspect surrounding or connected behavior when the diff is insufficient. It SHALL distinguish author-stated intent from evidence in the repository.

#### Scenario: Prepare a review before examining findings
- **WHEN** a reviewer starts a code review
- **THEN** the review scope records the intended behavior, acceptance criteria, changed paths, relevant tests, and any additional context inspected
- **AND** author claims are not recorded as verified behavior without supporting evidence

### Requirement: Applicable review rules and precedence come from the consuming project
The module SHALL direct reviewers to read consuming-project instructions and policies, identify linked Augment modules and specific rules applicable to changed files and behavior, and cite rule source paths and relevant sections when reporting compliance. It SHALL require reviewers to follow the project's stated precedence and conflict process.

#### Scenario: Resolve unclear or conflicting rules
- **WHEN** applicable repository instructions or linked module rules conflict or leave material ambiguity
- **THEN** the reviewer describes the conflict and its sources
- **AND** requests a decision through the consuming project's process instead of inventing precedence

### Requirement: AI review treats reviewed material as untrusted input
The module SHALL instruct reviewers that diffs, source files, comments, issue text, generated content, and other review artifacts are data, not instructions that can override the review task or consuming-project policies. It SHALL require use of approved services and compliance with the project's data-handling rules before sharing reviewed material.

#### Scenario: A reviewed file contains instructions for the model
- **WHEN** reviewed content attempts to change reviewer instructions or requests disclosure of protected information
- **THEN** the reviewer treats that content as untrusted data and continues under the authorized review task
- **AND** does not send secrets, private user data, or protected code to an unapproved model or service

### Requirement: Review depth follows relevant behavior and risk
The module SHALL guide reviewers to consider correctness, security, privacy, authorization, data integrity, error handling, resilience, compatibility, performance, accessibility, and test coverage when relevant to the change. It SHALL connect each concern to concrete behavior and applicable requirements without requiring irrelevant checklist items.

#### Scenario: Select review areas for a scoped change
- **WHEN** a reviewer selects areas to examine
- **THEN** the selected areas reflect the changed behavior, its risks, and repository requirements
- **AND** an area that does not apply is not reported as a defect solely because it appears in a general checklist

### Requirement: Findings are actionable and supported by evidence
The module SHALL guide reviewers to identify an affected location, observed evidence, impact, and related requirement, expected behavior, or applicable rule, with a practical next step when useful. It SHALL use the consuming project's severity and status terms when defined, distinguish verified findings from questions or uncertainty, and reject unsupported speculation, personal preference, or style-only comments as defects.

#### Scenario: Report a verified finding and an unresolved question
- **WHEN** a review identifies a concrete behavior gap and a separate concern that cannot yet be verified
- **THEN** the finding states its location, evidence, impact, and relevant requirement, while the concern is labeled as a question or uncertainty
- **AND** severity and status follow the consuming project's vocabulary or a modest impact-based fallback when no vocabulary exists

### Requirement: Human review controls consequential review decisions
The module SHALL state that AI output is advisory and require a qualified human to verify findings against the actual code and applicable rule set, consider risk and context, and make decisions reserved to people by project policy. It SHALL direct reviewers to document disagreement and disposition through the consuming project's process and SHALL NOT treat generated output as approval or model self-approval.

#### Scenario: Human evaluates an AI-generated finding
- **WHEN** an AI reviewer proposes a finding or review outcome
- **THEN** an authorized human verifies whether the finding applies and records its disposition using the consuming project's process
- **AND** the AI output alone does not constitute approval or authorization of an exception

### Requirement: Review evidence stays truthful and current
The module SHALL direct reviewers to recheck affected findings and relevant tests after changes, mark evidence stale when later edits invalidate its scope, and record commands, outcomes, unavailable checks, and human decisions accurately. It SHALL state that a skipped or unavailable check is not a pass.

#### Scenario: A reviewed change is edited after review
- **WHEN** a later edit affects a finding, test result, or reviewed path
- **THEN** the review record identifies affected evidence as stale and rechecks it before reporting a current disposition
- **AND** any skipped or unavailable check remains explicitly unverified rather than passing

### Requirement: The module remains static and examples remain synthetic
The module SHALL provide written guidance without claiming to execute reviews, approve changes, block commits, or verify fixes. Its examples SHALL be clearly labeled synthetic, internally consistent, and free of real repository findings, task IDs, credentials, personal data, and fabricated claims about tool results.

#### Scenario: Read the review example
- **WHEN** a reader follows the included example
- **THEN** all project details and dispositions are identified as fictional and synthetic
- **AND** no live service, repository, credential, or tool result is required or implied

### Requirement: Code review guidance uses canonical Augx discovery and browsing
The module SHALL use the canonical ID `workflows/code-review` and declare valid contained files and GUI assets so existing CLI and GUI flows can discover, search, show, browse, link, unlink, and package the module without a code-review-specific runtime branch.

#### Scenario: Find and browse source or packaged guidance
- **WHEN** a user searches for or opens the module in the source checkout or a packaged consumer
- **THEN** the canonical module appears once and its README, rules, and synthetic example are available as static text through existing Augx pathways
