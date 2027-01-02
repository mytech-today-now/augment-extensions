# Scope and Evidence

## Choose a proportionate review

Consider a focused architecture review when a proposal introduces or materially changes:

- A system, service, external integration, or dependency with security responsibilities.
- A sensitive data flow, storage boundary, tenant boundary, or exposure to a new actor.
- A trust boundary, deployment zone, privileged operation, administrative path, or recovery path.
- Human or workload identity, authorization policy, identity provider, policy decision point, or control plane.
- A shared service or control whose failure could affect several components or environments.

These are prompts, not mandatory triggers. Use local policy to determine required reviews. For a change with limited effect on architecture, record a lightweight triage decision: the change considered, the boundaries or paths checked, why a full review is not warranted, any assumptions, and conditions that would trigger a broader review.

Escalate from triage when the change reaches a sensitive asset, crosses a new boundary, expands authority or exposure, depends on an important unknown, or could create a material failure path. The consuming project's process determines who makes that decision.

## Set the boundary

State the system or change in scope, its purpose, relevant environments, connected systems, actors, and exclusions. Identify upstream and downstream dependencies where they affect identity, data, policy, operations, or recovery. Record the reviewer and review date only as local process requires.

Do not infer that a diagram's border is the system boundary. Note shared identity services, third-party services, administrative planes, deployment pipelines, support channels, and emergency paths when they affect the design under review.

## Gather and qualify evidence

Use relevant authorized material when available, for example:

- Context, deployment, sequence, component, and data-flow diagrams.
- Interface contracts, data classifications, identity and permission models.
- Infrastructure definitions, service configurations, and documented design decisions.
- Operational, incident, recovery, and access procedures.
- Test or assessment summaries that the consuming project has made available and authorized for this review.

Record each source actually examined, its version or date when known, the architecture area it supports, and any limitation. A document name alone does not show that a control is deployed or effective. Do not require live-system access, intrusive testing, or exploitation as part of this workflow.

## Track evidence status

Use clear labels in notes and findings:

- **Observed fact:** directly represented in the material examined, with its source identified.
- **Design claim:** asserted by a diagram, owner, contract, or description but not independently supported by the evidence examined.
- **Assumption:** treated as true for the current analysis, with the reason and consequence if it is false.
- **Open question:** a specific answer is needed to complete or decide part of the review.
- **Unverified area:** a control, path, or behavior could not be confirmed from the available evidence.

When sources conflict, preserve both references, describe the conflict, identify which decision it affects, and request an appropriate resolution. Do not silently select the most favorable account. A missing diagram or artifact is an evidence gap, not proof that a control is absent.

```text
source: synthetic-deployment-draft v0.4
status: design claim
supports: intended worker-to-storage path
does not establish: effective runtime permission
follow-up: request current grant evidence if material to decision
```
