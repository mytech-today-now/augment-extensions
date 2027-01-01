# Network Security Workflow

## Overview

This module provides static, project-agnostic guidance for deciding which network paths are needed, limiting them to the intended parties and purposes, and maintaining the supporting evidence. It covers flow inventories, segmentation, firewall policy, and service-to-service controls.

Network reachability is one control in a larger design. A reachable service must still authenticate its caller and authorize each operation. Network zones, firewalls, gateways, and service meshes do not by themselves establish identity or grant application permission.

## Scope and limitations

Use the workflow for a focused review of planned or existing network controls, such as a new service path, a firewall rule change, a boundary change, or a control recertification. Involve architecture review or threat modeling when the change alters a major trust boundary, sensitive data flow, identity model, privileged path, or system design.

This module supplies static guidance only. Linking or browsing it does not configure a firewall, cloud account, host, network, service mesh, or gateway. It does not scan, probe, capture traffic, test connectivity, monitor a system, approve a change, or enforce a control. It does not prove security, compliance, or production behavior.

The consuming project's authorization, architecture, threat model, privacy, records, change-management, and incident-response policies are authoritative. The workflow does not set universal approval roles, rule formats, port values, topology, thresholds, or review periods.

## Workflow

1. [Set scope, owners, and authority](rules/01-scope-authorization-and-evidence.md). Define the boundary, evidence sources, assumptions, exclusions, and local decision authority.
2. [Map paths and record flows](rules/02-network-map-and-flow-inventory.md). Trace relevant entry, exit, service, administrative, control-plane, and recovery paths, including meaningful denied or absent flows.
3. [Review segmentation](rules/03-segmentation-and-trust-boundaries.md). Consider least reachability, blast radius, shared dependencies, exceptions, failover, and the actual enforcement points.
4. [Manage firewall policy](rules/04-firewall-policy-lifecycle.md). Trace each applicable rule from a justified need through review, authorized change, validation, monitoring, recertification, and retirement.
5. [Review service-to-service controls](rules/05-service-to-service-controls.md). Keep reachability, service identity, authentication, authorization, transport, discovery, and operational behavior distinct.
6. [Plan bounded validation](rules/06-validation-and-implementation-evidence.md). Define expected allow and deny behavior, safe evidence, failure handling, rollback, and remaining uncertainty.
7. [Maintain controls](rules/07-operations-and-continuous-review.md). Keep ownership and history current, monitor relevant drift, and revisit decisions when their inputs change.

## Contents

- [Rules index](rules/00-index.md) links to each workflow stage.
- [Examples guide](examples/README.md) explains the synthetic scenario and adaptable record.
- [Network flow and rule review template](examples/network-flow-rule-review-template.md) provides optional fields to tailor to local process.
- [Synthetic segmentation review](examples/synthetic-segmentation-review.md) follows a fictional decision through review and illustrative validation expectations.
- [Sources](sources.md) records checked primary references, versions, and limits.

## Related guidance

Use [Security Architecture Review](../security-architecture-review/README.md) for architecture-level principles and broader design decisions. Use [Threat Modeling](../threat-modeling/README.md) to enumerate abuse paths and assess mitigations. [Security Review](../security-review/README.md) covers change-level security checks, while [Access Control Review](../access-control-review/README.md) covers detailed authorization design and reassessment.

For data classification and transport, consult [Data Protection Coding Standards](../../coding-standards/data-protection/README.md). For provider posture assessment, use [Cloud Security Posture Management](../cloud-security-posture/README.md) when that module is part of the consuming project's available guidance. [Security Monitoring](../security-monitoring/README.md), [Incident Response](../incident-response/README.md), and [Observability](../observability/README.md) cover their distinct operational, response, and telemetry concerns.

Each module has its own scope. This workflow does not replace those processes or duplicate their full content.

## Privacy and safe use

Collect only the network and service details needed for the authorized review. Apply local data classification, access, retention, disclosure, and incident-handling rules. Do not place credentials, customer or personal data, private production topology, live indicators, or identifying incident details in examples or external prompts.

All examples are synthetic and illustrative. They are not deployed configuration, evidence, policy, approval, or a reference topology. Do not copy them into production without project-specific design, review, and authorization.

## Installation

Linking makes the static guidance available to a consuming project:

```sh
augx link workflows/network-security
```

## Usage

Search or inspect it through the canonical commands, or browse it in the generic GUI:

```sh
augx search "network security"
augx search segmentation
augx show workflows/network-security README.md
augx gui
```

The GUI lists it under Workflows and browses the Markdown assets declared by the module manifest. Linking, browsing, and unlinking do not change or test network controls.

## Character Count

Module version: 1.0.0. Character Count: 40,096. The canonical recursive count includes this README and the manifest and is verified by the module validator.
