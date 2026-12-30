# Observability Rules Index

These rules help teams select a small, useful record for AI agent and long-running harness runs. They do not prescribe one event schema or replace the consuming project's privacy and operations policies.

## Choose the relevant rules

1. [Structured events](01-structured-events.md) - Record run lifecycle and stage outcomes with stable names, explicit time, useful correlation, and bounded attributes.
2. [Decision traces](02-decision-traces.md) - Record material choices as brief summaries with approved evidence references and visible uncertainty.
3. [Usage and cost](03-usage-and-cost.md) - Preserve data source, units, retries, partial results, estimates, and missing usage.
4. [Privacy and operations](04-privacy-and-operations.md) - Minimize sensitive fields, protect records, define telemetry failure behavior, and assign owner decisions.

## A practical sequence

1. State the operational questions the record must answer.
2. Select only the events and fields needed to answer them.
3. Mark whether values are provider-reported, locally measured, estimated, or unavailable.
4. Remove or redact sensitive data before it crosses the logging boundary.
5. Check success, retry, failure, cancellation, timeout, and logging-failure cases using synthetic examples.

## Boundaries

- Treat all field names and examples as adaptable. The consuming project defines any schema, severity vocabulary, sampling policy, and storage format.
- This module provides static guidance only. It does not collect telemetry, install a logger, connect to a provider, run an agent, or monitor a system.
- Never treat a concise decision summary as a transcript of the model's private reasoning.
