# 02. Select release, level, and applicability

## Purpose

Bind every review record to a specific ASVS release and a project-supported scope. The official standard is the source of exact requirement text, level markings, and definitions.

## Confirm a stable release

1. Read the current official [ASVS downloads](https://asvs.owasp.org/downloads/) and [release history](https://github.com/OWASP/ASVS/releases) when the review begins.
2. Prefer the version selected by an applicable project policy, contract, or review owner. If none is selected, have the owner approve a stable release that fits the review. Do not substitute an in-progress or bleeding-edge branch for a stable release.
3. Record the exact release tag, source link, and date checked. This module records v5.0.0 as the stable release checked on 2026-12-31. That dated note is not a claim that v5.0.0 will always be current.
4. Check chapter, section, requirement identifiers, and level markings in the selected release. Identifiers can change between versions. If you cite an individual requirement, use the official version-qualified reference format and include the standard version with it.

## Select a level from review context

ASVS describes three verification levels with increasing depth and complexity. Its v5.0.0 introduction describes Level 1 as a minimum starting point with critical or basic first-layer protections, Level 2 as the level most applications should strive toward, and Level 3 as the highest level for applications seeking the highest assurance. These descriptions inform a decision; they do not select a level for a consuming project.

- Record the selected level and why it fits the review purpose, exposure, data, consequences, assurance needs, and available evidence.
- Confirm the exact level markings and cumulative requirements in the selected release. Do not assume that a level is a particular industry, application category, test method, or certification.
- If the project has not selected a level, state that as a decision to be made. A review may still cover a specifically selected set of sections if its limits are explicit.

## Decide applicability per expectation

Use the official requirement and the scoped architecture, feature inventory, data flows, and operational context:

- Mark an expectation **not applicable** only when evidence supports why its relevant feature, interface, or control is absent from the reviewed boundary. Record that evidence and the rationale.
- If the feature may exist but the available evidence is incomplete, mark **needs evidence** and identify what would resolve it.
- If a requirement depends on deployment or operation that was not examined, keep that dependency visible. Source code alone cannot establish the state of a hosted configuration or production environment.
- Preserve exceptions, compensating controls, and accepted risks as separate owner decisions. They do not change the requirement's wording or silently convert a finding into a verified result.
- Avoid applying every requirement to every project without analysis. Also avoid excluding a requirement solely because the project uses a different language, framework, or hosting model.

## Deliverable

Record release, level, scope, applicable expectations, exclusions, and decisions in the evidence matrix. Use the [official source list](../sources.md) to start version checks, then verify against the release selected for the review.
