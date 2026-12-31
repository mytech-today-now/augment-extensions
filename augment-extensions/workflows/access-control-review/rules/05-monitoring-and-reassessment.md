# Monitoring and Reassessment

Choose operational signals and review triggers to fit the consuming project's services, risks, and policy.

## Select proportionate signals

Consider whether the service needs signals for:

- Privileged grants and revocations.
- Policy or configuration changes.
- Unusual allow or deny patterns, access drift, or repeated authorization failures.
- Policy evaluator outages or other failures that affect authorization decisions.

Define signal meaning, ownership, and response under local policy. Event monitoring can show activity, but it does not by itself establish that the policy is correct or that every access path is covered.

For each selected signal, identify its source, what it can and cannot establish, who reviews it, and which local process handles a confirmed concern. Choose only enough detail to support the intended review.

Keep audit evidence useful and limited. Record only fields needed to investigate or review a decision. Follow local privacy, security, and retention rules. Do not log credentials, tokens, or unnecessary sensitive payloads. Protect access to logs and review records according to their sensitivity.

## Handle alerts and findings

Use the consuming project's incident and operational processes. When a signal needs follow-up:

1. Validate the event and distinguish confirmed activity from noisy or incomplete evidence.
2. Preserve only the evidence needed for the investigation and protect it according to local policy.
3. Route suspected bypasses or material findings through the appropriate local process.
4. Record disposition and remediation ownership where policy calls for it, then recheck relevant policy and implementation.

## Reassess after meaningful change

Review the authorization design when changes affect protected data or operations, identities, tenant boundaries, trust relationships, entry points, service ownership, policy inputs, or revocation behavior. Keep temporary access and exceptions visible to their owners and expire or renew them under local policy where the system supports it.

Set periodic access and policy review cadence from the service's risk, change rate, and applicable requirements. Event monitoring and periodic review serve different purposes: monitoring can trigger investigation and reassessment, but does not replace a planned review of who has access, whether that access remains needed, or whether policy still matches requirements.
