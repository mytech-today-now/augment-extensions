# Observability, Cost, and Verification

Design observability and cost controls with the same care as application and infrastructure behavior. Use the platform and tools selected by the consuming project, and confirm service-specific ingestion, retention, access, and billing behavior.

## Make operations observable

- Instrument important user and service flows with useful logs, metrics, traces, and health signals. Correlate events across components with trace context or request identifiers supported by the application and Azure services.
- Use Azure Monitor, Application Insights, OpenTelemetry, or the project's approved observability stack where appropriate. Keep instrumentation aligned with the supported language, runtime, distribution, and package versions; do not initialize duplicate agents or exporters.
- Record actionable service outcomes, latency, dependency health, throttling, retry counts, queue age, and capacity where they help operators make decisions. Include Azure service request IDs and sanitized error codes when a provider response supports them.
- Avoid secrets, access tokens, personal data, customer payloads, and signed resource URLs in logs, traces, metrics, exception messages, and alert descriptions. Set retention and access according to data policy, and account for telemetry ingestion and query charges.
- Use alerts tied to user or business impact and a documented response. Reduce duplicate or low-value alerts, test notification routes, and keep ownership and runbooks current.
- Establish diagnostic settings for relevant resource logs and platform metrics. Check destination access, retention, category selection, data residency, and cost. A resource being deployed does not prove its diagnostics are being collected or reviewed.

## Track and manage cost

- Identify owners and cost allocation dimensions for subscriptions, resource groups, and workload resources. Use approved tags or resource organization to distinguish service, environment, team, and cost center where supported.
- Estimate normal, peak, recovery, logging, network transfer, and idle costs before adopting a service, SKU, zone or region strategy, private endpoint, managed key, or retention setting.
- Review actual usage and forecasts regularly. Configure budgets, anomaly checks, and notifications at useful thresholds. Azure budget alerts inform operators; they should not be treated as automatic spending caps unless a separate control explicitly enforces one.
- Right-size and scale based on measured demand and service limits. Include autoscaling bounds, queue growth, diagnostic data volume, backup retention, and failover capacity in cost reviews.
- Balance cost with security, reliability, performance, and compliance requirements. Do not remove a control solely because it has a price, and do not add a premium service without a requirement and owner.

## Verify with evidence appropriate to the layer

- Use deterministic local tests for application behavior, permission selection logic, retry decisions, template structure, naming and parameter validation, and policy checks when those tests can answer the question without Azure.
- Treat JSON parsing, schema or template linting, Bicep compilation, mocked SDK calls, and generated plans as offline evidence. State what they establish and what they do not establish about Azure authorization, resource provider behavior, network access, or production service operation.
- Use a disposable or approved non-production Azure environment only when live behavior is required and the user or project has authorized that operation. Record the exact environment, operation, cleanup, result, and limits of the evidence.
- Recheck official Microsoft documentation for API versions, service capabilities, regional availability, limits, SDK defaults, and pricing when those facts affect a decision. Do not describe an old example or local check as current Azure deployment proof.

## Evidence path

```text
static validation -> isolated application tests -> approved non-production checks -> production monitoring
```

State which layer ran and which claims remain unverified. Do not infer live provider behavior from a lower layer.

## Review references

- [Use OpenTelemetry with Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable)
- [Azure Monitor overview](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [Azure Well-Architected Framework pillars](https://learn.microsoft.com/en-us/azure/well-architected/pillars)
- [Collect and review Azure cost data](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/collect-review-cost-data)
- [Microsoft Cost Management overview](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management)
