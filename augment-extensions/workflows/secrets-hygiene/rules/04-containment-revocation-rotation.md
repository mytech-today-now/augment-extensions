# Containment, Revocation, and Rotation

Credential actions belong to authorized owners using the consuming organization's incident and change processes. This guide does not revoke or rotate anything and does not set a universal response deadline.

## Choose the containment action

Based on the credential type, exposure, service dependencies, and local policy, an authorized owner decides whether to revoke, disable, replace, or rotate. Consider access scope, privilege, environment, ability to contain use, dependent services, availability, audit evidence, and recovery options. If validity is uncertain and it could be live, use the approved process to assess it while treating it as compromised.

Do not assume that changing one password, removing one source line, or deploying a new value invalidates every old copy or session. Some systems require separate revocation of sessions, certificates, keys, tokens, cached values, or dependent credentials.

## Plan dependent changes

Inventory the known services, jobs, integrations, environments, deployment paths, and owners that depend on the credential. Choose a rollout sequence with explicit operators, health checks, communication, change control, and stop conditions. Limit replacement credentials to the intended service and permissions. Keep both old and new values out of plans and logs.

Plan for partial rollout and service failure. Roll back application changes only through an approved safe path. Do not reactivate a credential that may be exposed merely to restore availability; use an approved replacement or recovery credential instead.

## Verify cutover and invalidate the old credential

Validate the replacement in its intended scope using an approved method that does not disclose it. Confirm each dependent service has moved to the replacement. Then verify the old credential is disabled or rejected through a safe authorized check. Record the evidence reference, scope, result, and limitations without storing either credential value.

If service validation or invalidation is incomplete, keep the response open, identify the remaining owner and affected scope, and escalate according to local policy. A deployed replacement alone is not evidence that the old credential is harmless.

## Keep cleanup from blocking containment

Credential invalidation is a control decision. Git history cleanup and removal of old copies are separate work. Do not wait for a history rewrite, cache purge, backup expiration, or a complete copy inventory before taking authorized containment action.

## Rotation checklist

1. Confirm the decision owner and the action permitted by local incident and change policy.
2. Identify dependent services, environments, rollout order, health checks, and stop conditions.
3. Provision a scoped replacement through an approved facility and keep its value out of logs.
4. Validate intended service behavior, then verify the old credential is rejected.
5. Record evidence and unresolved dependencies without copying either value.

Synthetic plan only. Both values below are deliberately nonfunctional:

```yaml
replacement_value: EXAMPLE_ONLY_NOT_A_SECRET
old_value: EXAMPLE_ONLY_NOT_A_SECRET
replacement_scope: demo-service-only
old_credential_status: invalidation-not-yet-verified
```
