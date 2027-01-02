# Policy and Evidence

An assessment result is interpretable only when the evaluated policy, scope, source, time, and evidence are known. Keep policy expectations distinct from observed configuration and from conclusions about risk.

## Select an explicit policy version

For each assessment, record the policy or benchmark identifier, version or revision, source, owner, effective date, applicable resource types, and intended scope. Follow the consuming organization's approved baseline and any licensing or attribution rules. Do not assume that the newest external benchmark is approved locally or applies to every environment.

For policy-as-code or automated checks:

1. Keep policy definitions versioned and reviewed by their owner.
2. Define the property, permitted values, resource scope, exclusions, and expected evidence for each rule.
3. Test policy logic with synthetic fixtures for compliant, violating, missing, malformed, unsupported, and boundary values.
4. Separate evaluation from enforcement or mutation. A passing policy test proves only the fixture behavior that was tested.
5. Record the policy version used for each assessment so later changes can be compared honestly.
6. Before enabling blocking or automated action, require local approval, staged rollout, monitoring, a safe override path, and rollback planning.

Do not silently change a benchmark version, exception, severity mapping, or resource selector. Explain the impact, obtain approval under local policy, and retain the effective version for historical findings.

## Capture useful, minimal evidence

For each result, preserve the smallest evidence set that supports the decision:

- A finding or observation identifier and the safe asset reference.
- The configuration property or permission observed, with sensitive values omitted or redacted at the source where possible.
- Policy identifier and version, assessment source and method, collection time, and relevant scope version.
- Evidence provenance and integrity or custody information required by local policy.
- Coverage, freshness, confidence, assumptions, unavailable data, and known parser or source limitations.
- The relation between observed fact and any derived conclusion, with the derivation recorded separately.

Use approved storage and access controls for detailed evidence. Keep tickets and dashboards limited to the references and summaries required for routing. Follow local retention and deletion rules; do not copy raw configuration into multiple systems for convenience.

## Report result states precisely

Use statuses that distinguish at least: finding observed, suspected, awaiting validation, false positive with rationale, not assessed, accepted exception, remediation in progress, verification pending, and verified closed. A tool's `pass`, `fail`, `unknown`, or empty result is an input, not a complete risk decision.

If a source is unavailable, a property is unsupported, a policy does not apply, or the inventory is stale, record the limitation. Do not label an unobserved control compliant. Do not describe an empty result as absence of risk unless the scope and method establish that conclusion.

## Validate and correlate findings

Compare policy output with the underlying evidence and resource context. Confirm that the result uses the correct asset, property, policy version, and time. Record whether the result is reproducible, whether duplicate findings refer to the same condition, and what validation remains.

False-positive decisions need the evidence and rationale, reviewer, policy version, and condition that would trigger reassessment. Preserve source observations and correlation history. Do not delete an inconvenient or duplicate result in a way that loses provenance.

## Treat evidence as sensitive

Cloud configuration may expose names, network boundaries, identity structure, customer details, or secrets. Minimize fields at collection, avoid logging raw payloads, redact before export, restrict access, and follow local rules for storage, retention, and deletion. Do not use real account identifiers or credentials in examples or test fixtures.
