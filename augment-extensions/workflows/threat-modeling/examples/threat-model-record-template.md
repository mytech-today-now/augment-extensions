# Threat Model Record Template

Adapt this outline to the consuming project's existing design or security record. Remove fields that do not apply and explain material exclusions. Do not add a mandatory role, score, approval, tool, or record location that project policy has not established.

## Change and review context

- Change or proposal:
- Purpose and affected workflows:
- Review date or revision:
- Review level: triage / full model / other project-defined level
- Project policy, risk method, and record location consulted:
- Evidence reviewed, with paths or references:

## Scope

- System boundary and in-scope components:
- Out-of-scope components and reason:
- Relevant actors and capabilities:
- Security objectives:
- Data classifications, using project policy:
- Verified design facts and supporting evidence:
- Assumptions:
- Unanswered questions:

## Assets, flows, entry points, and boundaries

| Asset or flow | Source and destination | Data or authority | Entry point | Trust boundary | Why it matters | Evidence or uncertainty |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Add a diagram or more rows where useful. List applicable user, API, file, upload, command, job, event, administrative, integration, configuration, and deployment entry points. Explain meaningful exclusions.

## Threats and assessment

| ID | Actor or failure source and capability | Preconditions and path | Asset and security property | Plausible impact | Existing controls and evidence | Assessment method, rationale, and confidence | Unknowns |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

Use the project's risk method. If none exists, label any qualitative assessment and explain the reasoning. Do not create mandatory numeric thresholds or present a proposed mitigation as resolved risk.

## Mitigations and verification

| Threat ID | Proposed or existing control and enforcement point | Status | Evidence checked | Validation method and result | Residual risk | Follow-up or policy-defined owner |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Keep planned checks distinct from completed checks. Record owner and acceptance decisions only as the consuming project's process permits.

## Decisions and maintenance

- Decisions made under project policy:
- Unresolved risks and follow-ups:
- Assumptions or flows that would trigger another review:
- Changes that require updating this model:
- Summary for the change record:

State scope and evidence limits. A threat model supports analysis but is not proof of security or exhaustive threat coverage.
