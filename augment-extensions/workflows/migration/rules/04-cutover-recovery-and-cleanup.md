# Cutover, Recovery, and Cleanup

Treat release, cutover, data reconciliation, and retirement as separate controlled steps. A migration plan is incomplete until it identifies who can authorize each consequential action and how the team will detect and recover from failure.

## Prepare deployment and communication

Before an externally visible change, confirm the project has:

- A release sequence, environment-specific configuration, dependency ordering, maintenance or traffic plan, and named operator.
- A verified backup or checkpoint with a tested restoration procedure when restoration is a viable recovery path.
- Monitoring and alerts for the behaviors that can fail, an observation window selected by the project owner, and a person responsible for responding.
- A list of affected users, support contacts, communication timing, and a way to report issues.
- A written cutover checklist, stop criteria, owner approval, and a tested rollback or forward-fix plan.

Do not invent a default observation or retention duration. Use the project's service objectives and owner decision.

## Plan cutover and reconciliation

Specify how the new path becomes authoritative, how in-flight work is handled, and how the team will know that expected behavior has transferred. Compare relevant records, requests, outputs, permissions, events, and operational signals against the baseline. If two paths run in parallel, identify duplicate side effects, ordering differences, conflicting writes, and the reconciliation authority.

Require explicit approval before destructive, irreversible, externally visible, privacy-impacting, or permission-expanding steps. The agent must present the exact action, affected resources, evidence, and recovery limits. A human approval in a plan does not prove the action succeeded.

## Define rollback or forward recovery

Set triggers from project-owned acceptance thresholds and state who can halt the rollout. For each trigger, specify:

- How to stop new traffic or writes without losing required evidence.
- Which source version, configuration, routing, or data state is recoverable.
- What happens to changes accepted by the target after cutover.
- How to restore, replay, reconcile, or apply a forward fix and verify the outcome.
- Which actions are irreversible and what owner-approved recovery replaces rollback.

Do not roll back code while leaving incompatible data or side effects unexplained. If a transformation has no tested reverse operation, require a tested recovery or forward-fix plan before cutover. Keep enough evidence to reconcile partial outcomes.

```text
stop_trigger: <project-approved threshold>
recovery: <tested rollback, reconciliation, or forward fix>
owner: <person authorized to approve cutover>
cleanup_gate: <evidence and approval required before retirement>
```

## Delay cleanup

Retain old routes, adapters, compatibility code, credentials, and operational procedures until the new path has passed the agreed observation and reconciliation gates and an authorized owner approves retirement. Then remove obsolete components in a separate reviewable phase. Verify that no supported consumer, backup restore, job, integration, or rollback path still depends on them.

Record the final decisions, deployed versions, observed results, unresolved limitations, owner sign-offs, support instructions, and any follow-up work. Do not call cleanup complete when a required approval or check is still pending.
