# Security Architecture Review Rules Index

Use this workflow to examine how an architecture addresses least privilege, defense in depth, and zero trust. Follow the consuming project's policies, risk vocabulary, approval process, and evidence-handling rules.

## Stages

1. [Scope and evidence](01-scope-and-evidence.md): choose a proportionate review, set its boundary, and track evidence and unknowns.
2. [Map architecture](02-map-architecture.md): identify the assets, actors, components, interfaces, flows, trust boundaries, zones, and privileged paths in scope.
3. [Assess least privilege](03-least-privilege.md): examine identity, permission, ownership, lifecycle, enforcement, and bypass paths.
4. [Assess defense in depth](04-defense-in-depth.md): connect layers to scenarios and examine independence, shared dependencies, failure, and recovery.
5. [Assess zero trust](05-zero-trust.md): examine explicit access decisions for relevant subjects, workloads, devices, and resources.
6. [Record findings, decisions, and follow-up](06-findings-decisions-follow-up.md): describe evidence, uncertainty, options, residual risk, and review limits.

## Review boundaries

- Review design evidence that is available and authorized for the reviewer. Live-system access and intrusive testing are not prerequisites for an ordinary architecture review.
- Distinguish observed facts, design claims, assumptions, open questions, and unverified areas.
- Use the consuming project's existing risk and decision terms. This workflow does not define a universal score or approval path.
- Refer detailed threat enumeration, authorization lifecycle, change-level code review, and vulnerability disposition to the related workflows linked from the [README](../README.md).
- Keep example material synthetic and protect real records according to local policy.

## Minimum review record

Record enough information to understand the review boundary, evidence examined, material gaps, findings or questions, local decision, and follow-up. Adapt the [record template](../examples/architecture-review-record-template.md) to the consuming project. An outcome is scoped to the reviewed material and is not a guarantee of security or compliance.

```text
scope: stated boundary and exclusions
evidence: sources actually examined
unknowns: material questions and unverified areas
outcome: local decision and limitations
follow-up: owner or trigger when known
```
