# 01. Scope the review

## Purpose

Define the application and review question before selecting ASVS expectations. Repository names, technology choices, and existing security documents do not by themselves establish the system boundary or its risk.

## Build a scope record

Use repository material and user-provided evidence to record:

1. **Purpose:** what decision or change the review supports, who requested it, and the intended depth.
2. **Target:** application or service components, repositories, versions or commits, environments, and deployments included.
3. **Architecture:** entry points, runtime components, data stores, identity services, integrations, queues, proxies, and other dependencies that affect the reviewed behavior.
4. **Data sensitivity and actions:** data classes and sensitive operations that cross the boundary. Use categories and synthetic labels in notes. Do not copy production records or secrets into a report.
5. **Interfaces and trust boundaries:** users, service callers, administrative surfaces, APIs, scheduled jobs, external parties, and the transitions between components with different trust or privilege.
6. **Deployment context:** relevant configuration, infrastructure, network exposure, secrets delivery, and operational controls. Distinguish reviewed configuration from assumptions about a deployed environment.
7. **Evidence available:** source revision, paths, design records, configuration, test results, runtime observations, and their dates or provenance where known.
8. **Exclusions and limitations:** components, providers, environments, tests, and artifacts not included, with a reason and owner follow-up if needed.

## Inspect and ask

- Use actual files, configuration, tests, diagrams, and explicitly supplied facts. A README statement can guide where to look, but it does not prove that a control is implemented.
- Trace important flows from entry point through authorization and data handling to storage or an external boundary. Record unknown hops instead of filling them in from framework conventions.
- When a material boundary, data classification, deployment fact, or ownership rule is missing, ask the project owner or record the scope gap. Do not invent the project's threat model or security posture.
- Keep the scope narrow enough to examine evidence. If the review expands, record the changed boundary and which expectations need re-evaluation.

## Deliverable

Start with the [review scope worksheet](../examples/review-scope-worksheet.md). Label illustrative examples as such. For a real review, store the scope record where the project owner approves and avoid including secrets or personal data.
