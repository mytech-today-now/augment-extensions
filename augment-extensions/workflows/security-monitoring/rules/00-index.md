# Security Monitoring Rules Index

Use these rules to connect an authorized security objective to signals, detections, alert decisions, bounded response guidance, and ongoing review. Work within the consuming project's security, privacy, legal, access-control, incident, and records policies. If a required decision is missing, record the gap and route it to the responsible project owner.

## Lifecycle

1. Define the objective, system boundary, permitted sources, owners, and constraints.
2. Minimize telemetry and assess its reliability, access, and local retention and deletion rules.
3. Document a detection use case, including its risk, conditions, context, blind spots, dependencies, owner, and validation evidence.
4. Validate with authorized safe methods. Tune only with evidence and record possible coverage loss.
5. Triage and route alerts under local policy. Keep uncertain signals distinct from confirmed incidents.
6. Maintain bounded playbooks that identify action authority, prerequisites, risks, verification, rollback where feasible, and handoff.
7. Review coverage, signal quality, operational load, response timeliness, ownership, and change triggers.

## Example decision record

This placeholder illustrates the information to capture. It is not a policy or authorization.

```text
Objective: <approved purpose>
Authorized sources: <source owner and permitted source>
Decision needed: <local decision, accountable owner, revisit condition>
```

## Rule map

- [01. Scope, objectives, and authority](01-scope-objectives-authority.md) establishes purpose, boundaries, source authorization, owners, and decisions.
- [02. Telemetry and data handling](02-telemetry-and-data-handling.md) minimizes data and records source quality, access, retention, and deletion.
- [03. Detection use cases](03-detection-use-cases.md) makes each detection understandable and testable.
- [04. Validation and tuning](04-validation-and-tuning.md) evaluates evidence and noise without hiding meaningful activity.
- [05. Alert triage and escalation](05-alert-triage-and-escalation.md) records context, uncertainty, local routing, and incident handoff.
- [06. Response playbooks](06-response-playbooks.md) bounds investigation, evidence handling, containment, communication, recovery, and follow-up.
- [07. Measurement and maintenance](07-measurement-and-maintenance.md) keeps the monitoring program current and interpretable.

## Boundaries and related guidance

- This module is static guidance. It does not install, configure, or run monitoring tools; collect or ingest telemetry; create live alerts; or perform response actions.
- A detection or alert is a signal to assess. It does not by itself confirm an incident or prove that other activity was absent.
- Do not infer universal severity, threshold, retention, response deadline, approval, or vendor choices from these rules.
- Use [Threat Modeling](../../threat-modeling/README.md) to identify risks and boundaries, [Observability](../../observability/README.md) for general application and agent telemetry, and [Security Review](../../security-review/README.md) for change-focused review.
- Use [Vulnerability Management](../../vulnerability-management/README.md) for vulnerability findings and [Incident Response](../../incident-response/README.md) for incident decisions and actions.
- Follow [Privacy Engineering and Data Protection](../../../domain-rules/data-protection/README.md) for deeper personal-data processing guidance.

The [synthetic lifecycle example](../examples/synthetic-security-monitoring-lifecycle.md) and [adaptable record template](../examples/security-detection-playbook-template.md) illustrate how to apply these rules. They are not policy, approval, live evidence, or tool configuration.
