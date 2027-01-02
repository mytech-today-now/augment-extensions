# Cloud Security Posture Workflow Index

Use these rules to manage authorized cloud configuration assessment from scope definition through evidence-backed decisions, approved remediation, verification, and reassessment. Follow the consuming project's cloud access, security, privacy, change-management, incident, and records policies. If authority or policy is missing, identify the decision and route it to the responsible owner.

## Safety boundaries

- Treat assessment as read-only by default. Confirm permitted assets, data sources, methods, identities, and time bounds before any real assessment.
- Real cloud changes require explicit authorization and the applicable approval and change controls. This module does not perform assessments or changes.
- Separate configuration observations from inferred reachability, exploitability, impact, and business risk.
- Keep credentials, secrets, unnecessary personal data, and unrelated configuration out of findings and examples.
- Do not claim compliance, certification, complete coverage, or safety from a score, scan, benchmark, or remediation plan alone.

## Lifecycle

1. [Scope and authorization](01-scope-and-authorization.md): map assets, owners, context, sources, permitted methods, and coverage gaps.
2. [Policy and evidence](02-policy-and-evidence.md): select a versioned policy, preserve provenance, and state what was actually assessed.
3. [Detect and prioritize](03-detect-and-prioritize.md): validate misconfigurations, excessive permissions, and public exposure, then set local priority.
4. [Owners and exceptions](04-owners-and-exceptions.md): assign decisions, record false positives, and bound temporary exceptions.
5. [Remediate and verify](05-remediate-and-verify.md): obtain approval, manage rollout and rollback, and verify the observed result.
6. [Continuous review and audit](06-continuous-review-and-audit.md): reassess drift, recurrence, source coverage, ownership, and evidence handling.

## Record and decision checklist

For each finding, capture enough to understand and reproduce the decision without retaining unnecessary sensitive values:

- Finding ID, status, first and most recent observation times, source, and policy name and version.
- In-scope asset and environment, owner, business context, and safe resource reference.
- Observed setting or permission, evidence provenance, scope coverage, confidence, assumptions, and unknowns.
- Risk factors, local priority and rationale, due date if locally defined, and applicable controls.
- Accountable remediation owner, decision, approval authority, planned validation, rollback, and evidence retention.
- Any exception's scope, rationale, approver, compensating controls, review or expiry date, and removal plan.
- Verification result and source, residual risk, closure decision, and reassessment trigger.

The [finding record template](../examples/cloud-posture-finding-template.md) and [synthetic lifecycle](../examples/synthetic-cloud-posture-lifecycle.md) illustrate this structure. They are not policy or live evidence.

## Related guidance

- [Access Control Coding Standards](../../../coding-standards/access-control/README.md) covers authorization design. This workflow applies posture assessment to observed cloud configuration.
- [Security Review Workflow](../../security-review/README.md) covers change-focused review. It does not replace repeated posture assessment.

This module is project-agnostic static guidance. It does not select a provider, enable an integration, scan an account, approve an exception, or execute a remediation.
