# Network Security Rules Index

Use these rules to make network-control decisions traceable and proportionate to the consuming project's architecture, risk, and local policy. Keep reachability separate from service identity and authorization. Use only evidence the reviewer is authorized to access.

## Workflow stages

1. [Scope, authorization, and evidence](01-scope-authorization-and-evidence.md): state the goal, boundary, owners, authority, evidence, assumptions, and limits.
2. [Network map and flow inventory](02-network-map-and-flow-inventory.md): map relevant zones, trust boundaries, services, paths, and allowed, denied, or intentionally absent flows.
3. [Segmentation and trust boundaries](03-segmentation-and-trust-boundaries.md): evaluate least reachability, blast radius, shared services, operational paths, exceptions, and enforcement.
4. [Firewall policy lifecycle](04-firewall-policy-lifecycle.md): justify, review, change, validate, monitor, recertify, and retire rules through local controls.
5. [Service-to-service controls](05-service-to-service-controls.md): assess service identity, authentication, authorization, transport, discovery, secrets, failure, and observability.
6. [Validation and implementation evidence](06-validation-and-implementation-evidence.md): plan authorized, staged, non-live checks and record expected results, evidence, rollback, and uncertainty.
7. [Operations and continuous review](07-operations-and-continuous-review.md): preserve ownership and history, monitor relevant drift, and revisit controls when inputs change.

## Boundaries

- Follow the consuming project's authorization, security, privacy, records, change, risk, and incident policies.
- Treat network location and allow rules as reachability decisions. They do not authenticate a caller or authorize an operation.
- Do not infer that a diagram, source review, synthetic fixture, policy-as-code check, or linked module proves a deployed control is effective.
- Do not run scans, probes, captures, or connectivity tests against real systems as part of using this static module.
- Use local terms and review intervals. This workflow does not set universal thresholds, roles, topology, tools, or rule formats.

## Minimum useful record

Adapt the [flow and rule review template](../examples/network-flow-rule-review-template.md). At minimum, record the stated scope, evidence examined, material flows and decisions, accountable owner, validation status, unresolved questions, and limits of the conclusion. Do not collect fields that are unnecessary or unauthorized.

An outcome describes only the reviewed scope and evidence. It is not a guarantee of security or proof of enforcement.
