# workflows/observability Specification

## Purpose

Provides provider-neutral guidance for recording useful AI agent and harness events, concise decision summaries, and honest usage and cost data while limiting sensitive collection.

## Requirements

### Requirement: Structured event guidance supports useful run diagnosis
The module SHALL guide consuming projects to use stable event names and documented field meanings, represent time with an explicit timezone, and include suitable severity, component or stage, run correlation, outcome, and duration fields when available. It SHALL cover lifecycle events, bounded attributes, honest value states, and deliberate verbosity or sampling without mandating one universal schema.

#### Scenario: Record a run lifecycle
- **WHEN** a team defines events for a long-running agent or harness
- **THEN** the guidance covers start, progress, retry, completion, failure, cancellation, and timeout as applicable
- **AND** it distinguishes absent, unknown, estimated, and measured values

### Requirement: Decision trace guidance records concise, auditable summaries
The module SHALL guide projects to record material decisions with useful identifiers, stage, selected action, brief rationale summary, approved evidence references, outcome, and timestamp. It SHALL distinguish observations from conclusions and uncertainty from facts, and SHALL NOT recommend storing hidden chain-of-thought or full prompts, raw responses, or untrusted input by default.

#### Scenario: Review a recorded decision
- **WHEN** an agent makes a material decision that needs an audit record
- **THEN** the guidance shows how to record a concise summary and references to approved, redacted evidence
- **AND** it does not treat private internal reasoning as an audit requirement

### Requirement: Usage guidance preserves source and availability
The module SHALL explain how to record provider and model identifiers, request or run correlation, input and output usage, cached usage when reported, retries, and partial or failed calls when available. It SHALL distinguish provider-reported, locally measured, and estimated values and represent unavailable usage honestly.

#### Scenario: Usage data is incomplete
- **WHEN** a provider or harness omits usage for a failed or partial call
- **THEN** the guidance records the missing or unavailable value without implying it is zero or exact
- **AND** it retains enough call and retry context to interpret any aggregate

### Requirement: Cost guidance makes estimates and aggregation interpretable
The module SHALL explain how to identify cost amount and currency, rate source or version, and pricing date when known, while labeling estimates and avoiding claims about current prices. It SHALL describe aggregation across runs or stages with safeguards against double-counting retries and partial calls.

#### Scenario: Summarize estimated run cost
- **WHEN** a team calculates an aggregate from incomplete usage or a local rate table
- **THEN** the guidance requires the record to identify its estimate, currency, and rate provenance when known
- **AND** it explains which calls or retries the aggregate includes

### Requirement: Observability guidance minimizes sensitive data
The module SHALL tell consuming projects to omit secrets, credentials, personal data, and sensitive customer content; avoid raw prompts, responses, and tool output by default; and redact or omit sensitive values before they cross the logging boundary. It SHALL treat retrieved content and tool output as untrusted data and defer access, retention, and deletion policy to approved project controls.

#### Scenario: Event fields contain sensitive input
- **WHEN** a proposed log or trace field could expose a secret or sensitive content
- **THEN** the guidance directs the project to omit or redact it before recording
- **AND** it does not rely on downstream redaction as the only protection

### Requirement: Observability failures preserve the original operation outcome
The module SHALL explain that logging or telemetry errors must not silently change task outcomes or conceal the original operation failure. It SHALL leave provider configuration, access controls, retention, budgets, alert thresholds, and production approval to the consuming project's owners.

#### Scenario: Recording fails during a run
- **WHEN** a logging operation fails while the agent or harness is handling another result
- **THEN** the guidance requires the original operation result or failure to remain visible
- **AND** any fallback behavior follows the consuming project's explicit policy

### Requirement: Static guidance uses clearly synthetic examples
The module SHALL provide written guidance without collecting telemetry, enforcing schemas, connecting to providers, running agents, installing tools, or automatically monitoring a system. Its examples SHALL use synthetic data and identify fabricated values as illustrative.

#### Scenario: Browse an example without external services
- **WHEN** a reader opens a module example
- **THEN** the example is understandable as static text and all invented values are labeled synthetic
- **AND** it requires no credentials, provider request, network service, or runtime tool

### Requirement: Canonical guidance is discoverable and browsable
The module SHALL use the canonical ID `workflows/observability` and declare valid contained documentation and example assets for standard CLI and GUI discovery, search, display, browsing, linking, unlinking, and packaged-consumer use.

#### Scenario: Find the canonical module in a consumer
- **WHEN** a user searches for observability guidance or opens the packaged module in Augx
- **THEN** the canonical module appears once with its declared static assets available through existing CLI and GUI behavior
- **AND** linking and unlinking preserve unrelated project configuration and authored rules
