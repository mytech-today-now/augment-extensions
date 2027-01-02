# Detect and Prioritize

Assess only the authorized configuration and policy version. Validate that the result describes an observed condition, then consider how it affects the specific asset and environment.

## Cover the posture risks in scope

Use explicit policy checks to identify:

- **Misconfigurations**: a setting conflicts with an approved baseline or documented system requirement.
- **Excessive permissions**: a principal has broader actions, resources, duration, or trust than its approved purpose requires.
- **Unintended public exposure**: a configuration permits public access or broad external trust contrary to the intended boundary.

These are separate observations. A public-access setting does not alone prove a resource is reachable from the public internet. A broad permission does not prove it has been used or abused. A configuration mismatch does not establish exploitability. Record the configuration fact, then state what additional approved evidence would support any stronger conclusion.

## Validate results before assigning priority

Check the asset and environment, observed property, policy version, source freshness, applicable exception, and confidence. Ask the owner to confirm intended use where required. Distinguish confirmed observation, plausible interpretation, assumption, and unknown. If a result is stale, unsupported, or ambiguous, keep it in validation rather than presenting it as certain.

For permission findings, identify the principal type, actions, resource scope, conditions, duration, trust relationship, and business purpose where available. Do not copy credential material. For exposure findings, separately assess intended audience, network path, access controls, authentication, data sensitivity, and evidence limits under approved methods.

## Prioritize using local context

Use the consuming project's severity and response model. Explain the rationale using relevant factors, such as:

- External or cross-boundary exposure and whether reachability was verified.
- Breadth and sensitivity of the permissions or data involved.
- Exploitability and required preconditions, supported by current evidence.
- Asset criticality, data classification, business impact, and affected scope.
- Existing controls and their verified effectiveness for this condition.
- Confidence, evidence freshness, source coverage, and unresolved assumptions.

Record a score or severity as a decision aid. Do not let a numerical score, external catalog, scanner label, or default deadline automatically determine remediation order. Do not invent universal thresholds or service-level deadlines. Where policy is absent, ask the responsible owner to define the local decision and rationale.

## Preserve uncertainty and coverage gaps

State what has not been established. Examples include public reachability, actual use of a permission, exploitability, affected data, owner intent, full resource coverage, and the completeness of inherited policies. A clean assessment can still have blind spots due to stale inventory, missing regions, unsupported properties, inaccessible resources, parser limitations, or policy gaps.

When new evidence changes the interpretation or priority, preserve the earlier decision and record the update, reviewer, source, and time. Use reassessment triggers such as exposure changes, privilege changes, new threat evidence, policy revision, ownership transfer, or expired compensating controls.

## Avoid misleading aggregate risk

When grouping findings by account, team, policy, or time range, disclose the population, exclusions, duplicate handling, source coverage, and severity method. Keep missing, not assessed, and accepted-exception counts distinct from passing results. Trends help direct review but do not prove that a cloud estate is secure or compliant.
