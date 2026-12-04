# Operations, Observability, and Cost

Design operation and cost controls around the user-visible behavior and business impact of the workload. Use managed Google Cloud services when they fit, and retain the consuming project's approved telemetry, incident, retention, and financial governance.

## Observe outcomes and investigate safely

- Define service indicators and objectives for availability, latency, errors, throughput, and data correctness where applicable. Alert on user impact and actionable symptoms rather than every resource metric.
- Use Cloud Logging, Cloud Monitoring, Error Reporting, and tracing where they fit the runtime and service. Confirm the selected language library and managed runtime's collection behavior before adding duplicate agents or exporters.
- Correlate requests and jobs across services with stable request or trace identifiers. Keep identifiers free of secrets and personal data. Avoid high-cardinality metric labels that increase cost or reduce query usefulness.
- Protect operational data. Limit who can read logs, traces, dashboards, and audit sinks. Set retention and export policy to meet incident, audit, privacy, and cost needs.
- Enable and review the Cloud Audit Logs categories relevant to the threat model and service. Admin Activity logging and Data Access logging have different scope and volume; do not assume every access event is logged or free of charge.
- Maintain actionable runbooks for credential failure, quota exhaustion, dependency outage, unexpected spend, data recovery, and policy change. Record ownership, escalation, and evidence to preserve.

## Manage cost without confusing alerts for enforcement

- Assign ownership and cost purpose to projects and supported resource labels. Review billing reports or exports by project, service, environment, and workload. Labels support analysis but do not prevent spending.
- Configure budget thresholds and notifications with named recipients. Billing budgets are alerting mechanisms and do not automatically cap spend. Use supported quotas, rate limits, policy controls, and workload safeguards when hard usage limits are needed.
- Review idle resources, logs and metric ingestion, network egress, storage lifecycle, snapshots, replicas, request volume, and data retention. Deleting data or reducing redundancy can reduce cost while harming recovery or availability; make that tradeoff explicit.
- Compare locations and service tiers for residency, latency, feature support, durability, and cost. Avoid selecting a storage class or multi-region design from price alone.
- Treat unexpected cost as an incident signal. Identify the producing principal, service, project, request pattern, and data flow. Rate-limit or pause the responsible workload only through a reviewed, safe response plan.

## Match verification to the claim

Separate evidence from source inspection, schema or static validation, mocked behavior, offline tests, package consumer tests, deployed service checks, and recovery exercises. A successful local test does not prove effective IAM, live network reachability, service quota, regional availability, or cloud deployment behavior.

## Review references

- [Google Cloud Well-Architected Framework](https://cloud.google.com/architecture/framework)
- [Cloud Audit Logs](https://cloud.google.com/logging/docs/audit)
- [Cloud Monitoring service-level objectives](https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring)
- [Cloud Billing budgets](https://cloud.google.com/billing/docs/how-to/budgets)
- [View and manage quotas](https://cloud.google.com/docs/quotas/view-manage)
