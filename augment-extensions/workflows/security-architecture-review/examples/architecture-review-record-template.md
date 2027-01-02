# Architecture Review Record Template

Adapt or remove fields to match the consuming project's review, risk, approval, and record-retention policies. This template does not establish required roles, scoring, deadlines, or approval gates.

## Review context

- Review ID and title:
- System, change, or decision in scope:
- Purpose and relevant environment:
- Review trigger and date:
- Reviewer and relevant owners, if recorded locally:
- Scope, boundaries, exclusions, and related decisions:
- Consuming-project policies and terms used:

## Architecture context

- Important assets and data:
- Components, dependencies, and owners:
- Actors and human or workload identities:
- Interfaces and entry points:
- Data and control flows:
- Trust boundaries, tenant boundaries, and deployment zones:
- Privileged, administrative, support, and recovery paths:
- Material assumptions:

## Evidence examined

| Source and version or date | Area supported | Evidence status | Limitation or conflict |
| --- | --- | --- | --- |
|  |  | Observed fact / design claim / assumption / question / unverified |  |

Record only evidence actually examined. Identify material sources that were unavailable, stale, incomplete, or contradictory.

## Principle assessments

### Least privilege

- Identities, permissions, reachability, and protected operations considered:
- Ownership, grant, review, revocation, scope, and duration evidence:
- Enforcement points and alternate paths:
- Concerns, questions, assumptions, and evidence limits:

### Defense in depth

- Scenario or failure path considered:
- Preventive, detective, and recovery controls and their placement:
- Shared dependencies, common failure modes, bypass, and degraded behavior:
- Evidence and remaining uncertainty:

### Zero trust

- Representative subjects, resources, and access paths:
- Policy decision and enforcement points:
- Context and signals used, including source and failure behavior:
- Network-location assumptions, alternate paths, and evidence limits:

## Findings and questions

Use one record per item. Keep a confirmed design weakness distinct from missing evidence, an unverified claim, an observation, or an open question.

- Identifier and concise title:
- Kind: design weakness / question / missing evidence / unverified claim / observation
- Affected system, component, interface, identity, or trust boundary:
- Relevant principle and concern:
- Evidence source and what it establishes:
- Scenario or failure path and potential impact:
- Confidence, assumptions, and unanswered questions:
- Recommendation or options:
- Local severity or priority, if assigned:
- Owner and status, when known:
- Follow-up evidence and target condition, if locally defined:
- Residual risk and local decision or exception reference:

## Decision and follow-up

- Outcome using the consuming project's terms:
- Decision authority and record reference, if known:
- Scope and limitations of this outcome:
- Unresolved risks, evidence gaps, or conditions:
- Follow-up owner and next review trigger, if locally assigned:
- Information-handling or disclosure notes under local policy:

## Limitations

This record is not a security guarantee, compliance certification, or authorization to access or test systems. It documents only the stated scope, examined evidence, assumptions, and local decisions.
