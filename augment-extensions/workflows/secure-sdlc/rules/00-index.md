# Secure SDLC Rules Index

Use these rules as a connected workflow. Start with the smallest scope that fits the change, then add analysis when its data, authority, exposure, dependencies, or uncertainty warrants it.

## Lifecycle stages

1. [Requirements and planning](01-requirements-and-planning.md): establish scope, relevant policy, assets, actors, trust assumptions, security needs, and acceptance evidence.
2. [Design and risk analysis](02-design-and-risk-analysis.md): inspect boundaries, flows, identities, dependencies, privileged operations, controls, and failure behavior.
3. [Implementation](03-implementation.md): apply existing engineering guidance and keep security-relevant changes reviewable.
4. [Testing and verification](04-testing-and-verification.md): choose checks that address the risks, then connect findings to remediation and retest evidence.
5. [Release and deployment](05-release-and-deployment.md): compare the candidate artifact and configuration with what was reviewed and record local dispositions.
6. [Operations and feedback](06-operations-and-feedback.md): use the project's operational processes and feed relevant evidence into future work.
7. [Handoffs and risk-based depth](07-handoffs-and-risk-based-depth.md): keep stage outputs connected and scale the workflow to impact and uncertainty.

## Working loop

For each stage that applies:

- State what changed and why the activity is relevant.
- Identify the evidence examined and separate observed facts from assumptions, claims, and unknowns.
- Record the decision or result in the project's normal record system.
- Link unresolved questions, findings, exceptions, owners when known, and next evidence to the next relevant stage.
- Verify selected mitigations against their stated outcome and report the scope and limits of that verification.

The [synthetic callback lifecycle](../examples/synthetic-callback-lifecycle.md) shows these handoffs. The [record template](../examples/security-lifecycle-record-template.md) is optional; use the consuming project's established records when they fit.

## Tailoring

A low-impact change may need only a short scope note, confirmation that existing requirements still apply, and a focused verification result. A change involving sensitive data, broad authority, a new external boundary, important dependencies, or material uncertainty may warrant deeper threat analysis, architecture review, specialized testing, and explicit policy-based disposition of findings. Do not perform every possible activity by default.

The consuming project's policies determine required roles, risk methods, thresholds, approvals, exception handling, and records. A completed set of notes, test results, or checklist items is not proof that a system is secure or compliant.
