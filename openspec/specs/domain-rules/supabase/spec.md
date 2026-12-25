# domain-rules/supabase Specification

## Purpose

Provides project-agnostic, current Supabase platform guidance through a versioned Augx domain-rules module with clear service, security, and PostgreSQL boundaries.

## Requirements

### Requirement: Supabase guidance is platform-specific and project-aware
The Supabase module SHALL distinguish managed Supabase services and platform workflows from underlying PostgreSQL behavior, and SHALL leave project versions, enabled features, deployment model, and operational choices authoritative to each consuming project.

#### Scenario: Apply guidance to a Supabase feature
- **WHEN** an agent reviews a change involving a Supabase service or managed workflow
- **THEN** the guidance identifies provider-specific behavior and links to the applicable PostgreSQL, SQL, database, or security module for shared topics
- **AND** version-sensitive claims identify the affected compatibility or configuration boundary

#### Scenario: Review a schema or migration change
- **WHEN** an agent plans a Supabase schema change
- **THEN** the guidance describes local migration validation and requires an explicit target review before any hosted change
- **AND** it does not treat self-managed PostgreSQL behavior as proof of hosted service behavior

### Requirement: Supabase security guidance covers service trust boundaries
The module SHALL give actionable security guidance for Auth identity and JWT claims, PostgreSQL grants and RLS, browser and server clients, current and legacy API key terminology, Storage, Realtime, and Edge Functions.

#### Scenario: Review data access authorization
- **WHEN** an agent reviews a client or database access change
- **THEN** the guidance treats authentication and authorization separately, checks grants as well as policies, and does not claim that enabling RLS alone secures the application
- **AND** it keeps secret and legacy service-role credentials out of browser code, committed files, logs, and public artifacts

#### Scenario: Review a Supabase managed service policy
- **WHEN** an agent reviews Storage access, Realtime subscriptions, or an Edge Function
- **THEN** the guidance identifies the relevant service authorization boundary and requires tests for allowed and denied callers
- **AND** it does not assume that a policy for one service protects the others

### Requirement: Supabase operations guidance is compatibility-aware
The module SHALL guide local testing, troubleshooting, observability, upgrades, and feature adoption using the consuming project's current Supabase service configuration and supported versions.

#### Scenario: Validate compatibility and diagnose an issue
- **WHEN** an agent proposes a version-sensitive feature or investigates a production symptom
- **THEN** the guidance directs the agent to check current service versions, feature limits, logs, and official release documentation
- **AND** it distinguishes static checks from evidence obtained from an authorized project

### Requirement: Supabase examples remain static and safe
The module SHALL provide useful examples with fictional identifiers and unmistakable placeholders, state relevant prerequisites and side effects, and avoid connecting to or changing any Supabase project.

#### Scenario: Read or browse a Supabase example
- **WHEN** a user reads an example or opens it through Augx
- **THEN** the content is displayed as static text and uses no real project URL, credential, token, or production data
- **AND** any command capable of changing a hosted project is clearly identified as an explicit operation that requires a reviewed target and a safe disposable validation path
