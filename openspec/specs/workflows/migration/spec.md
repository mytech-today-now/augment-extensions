# workflows/migration Specification

## Purpose

Provides reusable, evidence-based guidance for planning and validating framework, language, runtime, and AI coding-tool migrations while keeping owner decisions, safe recovery, and version compatibility explicit.

## Requirements

### Requirement: Migration scope and inventory are established before changes
The module SHALL guide an agent to record the source and target state, constraints, supported versions, owners, affected systems, dependencies, success criteria, and relevant code, configuration, data, release, test, integration, permission, user, and operational workflows before proposing changes.

#### Scenario: Prepare a migration plan
- **WHEN** an agent begins planning a migration
- **THEN** the plan records the source and target, project constraints, affected surfaces, owners, dependencies, and observable success criteria
- **AND** it identifies which inventory items are verified, missing, or awaiting an owner

### Requirement: Compatibility claims use pinned versions and evidence
The module SHALL require checking the consuming project's resolved versions and authoritative version-specific documentation before relying on compatibility, APIs, defaults, feature support, or provider behavior. It SHALL classify material risks as verified, uncertain, unsupported, or requiring an owner decision.

#### Scenario: A proposed target capability is uncertain
- **GIVEN** the project version or authoritative documentation does not establish that a proposed capability is supported
- **WHEN** the agent records the compatibility assessment
- **THEN** the capability is labeled uncertain or unsupported with its evidence gap
- **AND** dependent changes remain gated until evidence or an owner decision resolves the risk

### Requirement: Migration strategy reflects verified constraints
The module SHALL guide agents to select and explain a strategy that fits the observed constraints, including staged or route-by-route migration, adapters, compatibility layers, parallel operation, feature flags, or direct cutover where suitable, without presenting one strategy as universally safe.

#### Scenario: More than one migration strategy is viable
- **GIVEN** the inventory identifies materially different rollout and recovery options
- **WHEN** the agent recommends a strategy
- **THEN** the recommendation compares relevant compatibility, operational, validation, and rollback tradeoffs
- **AND** it identifies the assumptions that would change the recommendation

### Requirement: Migration phases have explicit gates and recovery points
The module SHALL guide agents to break work into small reviewable phases with prerequisites, responsible owners, recoverable checkpoints or backups, validation gates, stop conditions, and rollback or recovery criteria.

#### Scenario: A phase fails its validation gate
- **GIVEN** a migration phase has a failed check, unexpected behavior, or unresolved blocker
- **WHEN** the agent evaluates whether to continue
- **THEN** the plan stops dependent phases and identifies the checkpoint, owner, and evidence needed to recover or revise the plan

### Requirement: Validation covers relevant source and target behavior
The module SHALL require a source baseline and phase-appropriate checks of target behavior, selecting unit, integration, contract, end-to-end, performance, accessibility, security, data-integrity, and operational validation when relevant to the affected behavior.

#### Scenario: The target builds but important behavior is unverified
- **GIVEN** a target build succeeds while a relevant behavior check is missing, failing, or unavailable
- **WHEN** the agent reports migration progress
- **THEN** the missing or failed check is reported accurately as unverified or failed
- **AND** a successful build alone is not described as completed migration evidence

### Requirement: Cutover and cleanup preserve approved recovery options
The module SHALL guide teams to plan deployment, monitoring, cutover, reconciliation, communication, and delayed cleanup. It SHALL require explicit owner approval before destructive, irreversible, or externally visible actions and a tested recovery or forward-fix plan when rollback after transformation is not possible.

#### Scenario: A data transformation cannot be reversed
- **GIVEN** the approved migration includes a transformation without a tested reverse operation
- **WHEN** cutover readiness is reviewed
- **THEN** readiness requires an owner-approved, tested recovery or forward-fix plan and reconciliation criteria
- **AND** old paths and cleanup remain gated until the stated post-cutover evidence is reviewed

### Requirement: AI coding-tool migrations map intent and security boundaries
The module SHALL guide an inventory of rules, prompts, instructions, commands, skills, MCP connections, models, permissions, context limits, secrets, and user workflows. It SHALL require deliberate semantic mapping, destination behavior checks, permission and credential-boundary tests, and current evidence for feature or provider support.

#### Scenario: A source tool feature has no verified destination equivalent
- **GIVEN** a source rule, command, permission, model, or integration has no verified equivalent in the target tool
- **WHEN** the mapping plan is reviewed
- **THEN** the item is marked unsupported, uncertain, or awaiting an owner decision rather than copied as if equivalent
- **AND** secrets are re-provisioned through approved credential handling rather than copied into instruction files

### Requirement: Examples are synthetic and version-aware
The module SHALL include clearly labeled synthetic examples for Cursor to Claude Code and Next.js Pages Router to App Router. The examples SHALL use project-pinned versions as inputs, distinguish illustrative plans from executed actions, identify non-equivalent or uncertain behavior, and contain no credentials or private project data.

#### Scenario: A reader adapts a representative example
- **WHEN** a reader applies either representative migration example
- **THEN** the example directs them to verify the consuming project's exact versions, official documentation, project rules, and owner decisions
- **AND** it does not claim feature parity, completed configuration, execution, or test results

### Requirement: The migration workflow uses canonical Augx discovery and browsing
The module SHALL use the canonical ID `workflows/migration` and declare contained distributable files and safe text GUI assets so existing Augx CLI and GUI flows can discover, search, show, browse, link, unlink, and package it without a migration-specific runtime branch.

#### Scenario: Find and browse the workflow in a packaged consumer
- **GIVEN** an installed package contains the valid migration manifest and its declared assets
- **WHEN** a user searches for migration guidance and opens the workflow in Augx
- **THEN** its README, rules, source references, and synthetic examples are available as static text
- **AND** linking or unlinking uses existing module controls and preserves unrelated project configuration
