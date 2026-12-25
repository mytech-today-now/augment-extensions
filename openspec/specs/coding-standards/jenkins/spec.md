# coding-standards/jenkins Specification

## Purpose

Defines independent, project-agnostic Jenkins Pipeline and Jenkinsfile standards for agents working in consuming repositories. The capability keeps Jenkins-specific advice distinct from general Groovy and CI guidance and leaves each consumer's controller, plugins, agents, and toolchain authoritative.

## Requirements

### Requirement: Jenkins guidance has an independent canonical identity

The module SHALL use the canonical ID `coding-standards/jenkins` and SHALL be usable independently of language or framework modules. It SHALL not map generic Groovy files or other file extensions to Jenkins guidance.

#### Scenario: Discover Jenkins guidance independently
- **WHEN** Augx discovers the Jenkins module
- **THEN** it SHALL expose the single canonical ID `coding-standards/jenkins` with synchronized metadata and SHALL leave other language and CI module identities unchanged

#### Scenario: Apply guidance to a Jenkinsfile
- **GIVEN** a consuming repository has a Jenkinsfile
- **WHEN** an agent applies Jenkins guidance
- **THEN** it SHALL use Jenkins Pipeline rules without treating unrelated Groovy files as Jenkins Pipelines

### Requirement: Consumer compatibility remains authoritative

Version-sensitive guidance SHALL direct agents to inspect the consumer's Jenkins LTS or weekly line, Java requirements, agent platform, Pipeline and plugin versions, and selected build tools. The module SHALL make no universal Jenkins, Java, plugin, agent, or toolchain support promise.

#### Scenario: Review a version-sensitive pipeline change
- **GIVEN** a recommendation depends on Jenkins, Java, a plugin, or a build tool version
- **WHEN** an agent applies that recommendation
- **THEN** the agent SHALL verify it against the consuming project's declared baseline and matching official documentation

### Requirement: Pipeline structure and execution are explicit

Guidance SHALL cover Declarative and Scripted Pipeline choices, readable stages and steps, shared configuration, conditions, parameters, agents, workspace isolation, timeouts, retries, resource use, cleanup, and concurrency. It SHALL make controller build execution an explicit exception and SHALL identify plugin-specific syntax as conditional.

#### Scenario: Select a pipeline structure and agent
- **GIVEN** a project needs a new or changed Jenkins Pipeline
- **WHEN** an agent selects syntax and execution resources
- **THEN** the recommendation SHALL reflect the project's complexity and available agents without assuming a plugin or routine controller executor

### Requirement: Pipeline secrets and untrusted code remain isolated

Guidance SHALL limit credential scope, treat log masking as incomplete protection, keep secrets out of logs and command interpolation, and distinguish trusted code from untrusted branch or pull-request code. It SHALL preserve sandbox and approval boundaries and SHALL NOT recommend disabling security controls to make a build pass.

#### Scenario: Handle a credential in a build step
- **GIVEN** a pipeline needs a credential or a user-controlled parameter
- **WHEN** the value reaches a command, log, artifact, or environment
- **THEN** guidance SHALL prevent Groovy interpolation and disclosure and SHALL keep untrusted code away from trusted credentials

#### Scenario: A pipeline encounters a sandbox rejection
- **GIVEN** Jenkins rejects a Pipeline operation under the sandbox
- **WHEN** an agent proposes a resolution
- **THEN** the agent SHALL explain the required review and approval boundary and SHALL NOT disable the sandbox or security policy as a shortcut

### Requirement: Plugins and shared configuration are governed

Guidance SHALL treat plugins, shared libraries, and Jenkins Configuration as Code as explicit controller capabilities. It SHALL address provenance, compatibility, controlled updates, library contracts and trust, and SHALL NOT assume that an optional plugin is installed.

#### Scenario: Add an optional Pipeline integration
- **GIVEN** a proposed step or configuration requires a plugin or shared library
- **WHEN** an agent updates a pipeline
- **THEN** the agent SHALL identify the dependency and verify its approved version, trust model, and configuration with the Jenkins administrators or project records

### Requirement: SCM delivery and build outputs are traceable

Guidance SHALL cover branch and pull-request triggers, stale or duplicate build control, cancellation, idempotent deployment boundaries, artifact provenance and retention, reproducible tools, verified downloads, and cache isolation across trust boundaries. Provider-specific behavior SHALL be labeled as such.

#### Scenario: Build a change request and publish an artifact
- **GIVEN** a Pipeline validates a branch or pull request and produces an artifact
- **WHEN** an agent reviews its trigger, output, or deployment behavior
- **THEN** guidance SHALL keep untrusted validation separate from privileged delivery and preserve traceability to the source revision and selected tools

### Requirement: Validation advice and examples are safe to inspect

Guidance SHALL describe appropriate static, shared-library, and integration validation and distinguish local evidence from a live Jenkins build. Examples SHALL be static, use unmistakable placeholders, identify prerequisites, and require no real credentials, controller, cloud account, production repository, or provider access.

#### Scenario: Browse or validate an example
- **GIVEN** a user browses a Jenkins example through Augx
- **WHEN** the example is displayed or reviewed locally
- **THEN** Augx SHALL display it as text without execution and the documentation SHALL not describe it as proof of a live Jenkins build
