# Use a Bounded Quarantine

Quarantine is a temporary exception for a specific test under project policy. It preserves awareness of a risk while investigation or remediation proceeds. It is not a fix or a pass, and it is not evidence that the affected behavior is safe.

## Decide under local policy

Use quarantine only when the consuming project permits it and the failure is confirmed or sufficiently concerning to require a narrow containment decision. Follow the project's owners, authorization, release policy, and CI controls. If no safe mechanism can keep the failure visible, escalate through the project process instead of silently skipping it.

Do not quarantine a whole suite to avoid a specific failure, suppress the result without a record, or use retries until green as a substitute. Preserve the test's failing or quarantined outcome in reports using the project's terminology. Make the exception visible to reviewers and people making release decisions.

## Record a reviewable exception

For every quarantined test, record:

- Exact test identity and the narrow scope of the exception.
- Observed failure and why quarantine is being considered.
- Evidence link, current classification, uncertainty, and known product risk.
- Named owner or accountable project role.
- Tracking issue or incident.
- Start date and a review date or expiry point required by local policy.
- Removal criteria and the next investigation or remediation action.
- Any affected CI or release policy decision and the authorized decision maker.

Do not invent a universal review interval or expiry duration. If ownership, tracking, visibility, review, or removal criteria are missing, the exception is not adequately controlled. Revisit it at the recorded point and earlier when evidence or risk changes.

## Keep quarantine separate from remediation

Continue root-cause investigation and permanent repair while quarantine is active. Report quarantined outcomes separately from passes. At review, either remove the exception because project criteria are met, or seek a new explicit decision and updated record under local policy. Do not let an expired, ownerless, or indefinite quarantine become an unnoticed skip.

See [fix and close](04-fix-and-close.md) for verification and removal criteria.
