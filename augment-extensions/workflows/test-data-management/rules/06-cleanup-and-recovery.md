# Cleanup and Recovery

Plan cleanup before creating data or related resources. Cleanup is limited to resources the test owns in the confirmed target. Follow the consuming project's recovery, audit, and retention rules.

## Plan an exact cleanup boundary

Record the owner, environment, exact identifiers or allowlisted scope, creation method, dependencies, responsible cleanup role, and project-approved expiration or retention rule. Include only resource types the test actually creates, such as temporary files, rows, accounts, buckets, queues, snapshots, caches, or service fixtures. Identify evidence or logs that must be retained and who can approve their deletion.

Prefer cleanup that is safe to repeat when the platform and operation support it. Separate the resource inventory from the cleanup method, and include a plan for partial setup, failed tests, timeouts, cancellation, and interrupted sessions. Do not invent a universal retention period.

Before setup:

1. List only the resources this test will create and identify their exact target and owner.
2. Choose the approved cleanup method and verify its scope with a preview when available.
3. Assign a cleanup owner and define how failure, cancellation, and interruption are handled.
4. Confirm which evidence must be retained and which approved retention rule applies.

## Remove only owned resources

Before cleanup, reconfirm the exact environment, identity, owner, and resource identifiers. Use explicit identifiers, project-supported ownership labels, and a reviewed preview or dry run where available. Limit the operation to the recorded test-owned scope. Do not delete by guessed path, wildcard, similar name, shared parent, or broad environment selection.

After normal completion, failure, or interruption, check each planned resource and record whether cleanup was attempted and independently verified. A command returning success is evidence of that command's response; verify the resource state when the project supports an independent check.

## Handle uncertainty and failed cleanup

If the target or ownership is uncertain, do not delete. If cleanup fails or its result is unclear, stop further destructive attempts, protect or isolate the remaining resource where the approved process allows, and notify the responsible owner. Record the exact known scope, last confirmed state, safe evidence, and assigned follow-up without exposing the data. Resume cleanup only after the owner confirms the target and plan.

Preserve required audit and diagnostic evidence. Redact sensitive values before sharing it, and do not broadly delete logs, backups, or snapshots without explicit authority and a retention check. Record unresolved cleanup as open follow-up for its owner; do not report it as complete.
