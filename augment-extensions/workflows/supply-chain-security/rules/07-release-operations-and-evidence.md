# Release Operations and Evidence

Apply supply-chain checks at the points where they can influence development, build, release, deployment, and consumption. The consuming project decides which checks are required, who can release or accept residual risk, and what actions follow each result.

## Connect controls to the lifecycle

| Stage | Responsible owner | Evidence to review | Decision or response |
|---|---|---|---|
| Source change | Maintainer or dependency owner | Reviewed revision, dependency updates, lockfiles, policy checks | Approve, request changes, or route a finding |
| Build | Build platform owner | Builder identity, build definition, resolved inputs, logs, provenance | Hold output if required source or build evidence is absent or inconsistent |
| Candidate release | Release and security owners | Artifact identity, SBOM and scope, scan results, provenance, signatures, exceptions | Hold, remediate, request evidence, or proceed under project authority |
| Supplier adoption or change | Supplier and service owners | Criticality, access and data map, dated evidence, gaps, obligations, review date | Approve with conditions, restrict, defer, or reject under local policy |
| Deployment or consumption | Deployment or consumer owner | Digest match, signature and trust result, approved source and release | Accept only after required checks; otherwise hold and escalate |
| Operations and incident | Service and security owners | Affected artifacts and components, advisories, supplier notices, key status, response record | Reassess, patch, revoke trust, notify, replace, or recover under incident policy |

Adapt roles and evidence to the project. Where several teams own a stage, name one accountable person for the decision and identify each contributor's evidence.

## Establish a release evidence bundle

For a release that requires these checks, retain references or records sufficient to identify:

- Product, release, source revision, artifact names and immutable digests.
- SBOM format and version, generator, validation, covered scope, completeness review, and limitations.
- Provenance, its subject digest, builder and source checks, verifier policy, and result.
- Artifact and attestation signatures, expected identity policy, verification result, and trust material version.
- Dependency inventory, scanner and advisory source versions, vulnerability and license findings, dispositions, and rescan results.
- Supplier assessments relevant to the release, evidence dates, conditions, gaps, and upcoming reviews.
- Exceptions and approvals, control owners, release decision, timestamps, evidence locations, and escalation or follow-up.

Protect the bundle from unauthorized modification and apply project privacy, access, retention, export, and deletion requirements. Keep secrets out of the bundle. Use stable references to large reports rather than copying confidential material into records without need.

## Make gates observable

For each required check, define its input, scope, responsible owner, expected result, evidence location, and what happens if it fails or cannot run. Keep the difference between a successful verification and an exception visible. Record the policy version and exact artifact digest so a result cannot be reused for different bytes.

Before release, compare the evidence bundle with the candidate artifact. Confirm checks ran against the current source revision and dependency resolution. Mark results stale after changes that affect source, build inputs, artifact bytes, signer or builder identity, supplier scope, or relevant policy. Re-run the affected checks.

## Respond to failures and incidents

When a gate fails, evidence is missing, a scan is unavailable, or a trust identity is uncertain:

1. Hold the affected release or consumption action when required by local policy.
2. Preserve the artifact digest, check name and version, scope, time, raw result or error, and relevant evidence references.
3. Notify the operational owner and accountable release or security decision maker.
4. Determine whether the issue is a false positive, a missing input, a control failure, a compromised source or builder, a vulnerable component, or a supplier concern.
5. Correct the issue through the trusted process and re-run checks against the resulting artifact.
6. If an exception is permitted, record its authority, scope, owner, rationale, controls, expiry or review trigger, and residual risk. Keep the failed or unavailable status visible.

For a new vulnerability, supplier incident, or signing key compromise, use the SBOM and release records to identify affected artifacts and consumers. Follow incident procedures to contain exposure, revoke or distrust affected identities, rebuild or update software through an approved path, verify replacements, notify affected parties when required, and preserve the investigation record.

## Review effectiveness

Periodically review whether inventories cover actual release contents, consumers verify the intended identity, dependency owners close or revisit findings, supplier evidence remains current, and release exceptions expire or receive a fresh decision. Look for bypasses, repeated unavailable checks, findings without owners, unreviewed trust changes, and evidence that is difficult to associate with artifact bytes. Assign improvements and recheck them through the consuming project's normal governance process.
