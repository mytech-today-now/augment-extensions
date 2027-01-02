# Security Lifecycle Record Template

Adapt this structure to the consuming project's records and policies. It is a starting point, not a required approval form or evidence of security by itself.

## Change and scope

- Change or feature:
- Project record and source revision:
- Scope and affected components:
- Why security review is relevant:
- Change triggers and proportionate depth:
- Applicable project policies or requirements:
- People or expertise consulted, if applicable:

## Context and evidence

- Assets and data, including relevant sensitivity:
- Actors, identities, and authority:
- Interfaces, external parties, dependencies, and boundaries:
- Misuse cases or undesired outcomes considered:
- Evidence examined and its source:
- Verified facts:
- Assumptions and confidence:
- Unanswered questions:

## Requirements

| ID | Security need and rationale | Observable outcome | Acceptance evidence | Status or follow-up |
|---|---|---|---|---|
| | | | | |

## Design decisions

| Decision | Requirement or risk addressed | Evidence and alternatives | Control location and failure behavior | Open questions |
|---|---|---|---|---|
| | | | | |

- Deeper threat modeling or architecture review used, if applicable:
- Unverified design claims and evidence needed:
- Residual risk and project decision reference, if applicable:

## Implementation

- Code, configuration, dependency, or generated artifact changed:
- Existing coding, data handling, or secret guidance applied:
- Review evidence and limitations:
- Differences from the design and resulting reassessment:

## Testing and verification

| Requirement or risk | Check and scope | Environment and data class | Result | Limitation or evidence location |
|---|---|---|---|---|
| | | | | |

- Checks not run and reason:
- Findings and project record links:
- Remediation and retest evidence:
- Remaining unknowns:

## Release and deployment

- Candidate artifact and source revision:
- Configuration or environment comparison:
- Finding disposition under project policy:
- Exception or residual-risk reference, if any:
- Relevant rollback, disablement, containment, or recovery considerations:
- Post-deployment observations and limits:

## Operations and feedback

- Existing operational or incident process used:
- Relevant signal or evidence and its handling:
- Incident, vulnerability, or dependency change links:
- Earlier assumptions or decisions to revisit:
- Follow-up owner, due date, or review condition when set by project policy:

## Record maintenance

- Record location and access or retention policy:
- Last reviewed:
- Events that should trigger reassessment:
- Current state and known limitations:

Do not place secrets or unnecessary personal or customer data in this record. Follow local access, disclosure, and retention rules. A completed record does not establish that the system is secure or compliant.
