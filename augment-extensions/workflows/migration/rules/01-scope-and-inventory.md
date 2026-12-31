# Scope and Inventory

Establish what the project does today and what the proposed target must preserve before changing files. Follow the consuming project's instructions and use its change, issue, approval, and evidence records.

## Record the migration boundary

Write down:

- The source product, framework, language, runtime, tool, exact resolved version, current configuration, and documented supported version range.
- The proposed target and exact candidate version. If it is not selected or verified, label it as a proposal rather than a fact.
- The problem the migration should solve, intended outcomes, constraints, supported environments, and explicit non-goals.
- Affected repositories, applications, packages, services, data stores, external systems, deployment targets, user workflows, and owners.
- Dependencies between the migration and other releases, schema changes, integrations, certificates, credentials, or operational changes.
- Measurable success criteria, acceptable service impact, communication needs, and the authority for approval and rollback.

If more than one change can be isolated, split it into separate proposals or phases. Record interaction risks when changes must be combined.

## Inventory the current behavior

Inspect project evidence rather than relying on memory or a proposed file layout. Include the areas that apply:

| Area | Look for |
|---|---|
| Code and contracts | Entry points, routes, public APIs, shared components, data models, serialization, error behavior, and consumers. |
| Configuration | Manifests, lockfiles, toolchain pins, build flags, environment names, feature flags, and checked-in tool settings. |
| Build and release | Local scripts, CI workflows, package outputs, deployment stages, rollback mechanisms, release owners, and supported platforms. |
| Data and integrations | Persisted state, migrations, external APIs, event formats, authentication, webhooks, scheduled jobs, and dependent services. |
| Tests and quality | Existing unit, integration, contract, end-to-end, performance, accessibility, security, and operational checks. |
| Security and permissions | Secret sources, service identities, file and network access, tool permissions, scopes, audit requirements, and trust boundaries. |
| User and operations | User-visible workflows, support procedures, monitoring, alerts, dashboards, runbooks, incident response, and training. |

For each relevant item, record the evidence path or source, owner, current behavior, target expectation, and whether the information is verified. A missing inventory item remains unknown until someone checks it.

## Establish a baseline

Before edits, capture representative source behavior and available health or data measures. Select observations that can be compared after each phase, such as response contracts, route outcomes, generated artifacts, permission denials, data counts, freshness behavior, latency ranges, or user task completion. Use project-owned acceptance thresholds. Do not invent measurements or treat a snapshot as a target guarantee.

Record the exact command or procedure, tool and dependency versions, environment, input fixture, result, and date. If a baseline check is unavailable, identify the gap and whether the migration can proceed safely without it.

```text
source_version: <read from project-controlled files>
target_version: <approved candidate or unresolved>
owner: <responsible role or team>
success_criterion: <observable project outcome>
```

## Output

Produce an inventory and scope record that is small enough to review. It should show verified facts separately from assumptions, open questions, and owner decisions. Use [the compatibility and strategy rule](02-compatibility-and-strategy.md) before selecting an implementation approach.
