# Roll Back and Recover

Recovery should reduce the incident’s effects without creating a wider or less understood change. Establish what changed, who owns the affected state, whether a scoped correction is possible, and who is authorized to approve it.

## Assess reversibility and scope

Inventory the agent’s observed changes, including writes, deletions, messages, publications, deployments, permission changes, queued work, and downstream copies. Confirm which records are authoritative and whether the system has a verified restore or correction path.

Consider whether a proposed rollback would remove legitimate later changes, lose evidence, restore unsafe settings, repeat an external side effect, or affect unrelated work. Prefer a scoped, verified recovery with a clear target and review over a broad or blind revert. Record the proposed scope, expected result, prerequisites, and stop condition before acting.

Do not assume every action can be undone. Data deletion, external messages, transactions, published content, and copies held by other systems may be irreversible or need separate correction and escalation. Keep unrecovered, unverified, or unknown effects visible in the record.

## Approve and verify recovery

Before an authorized operator makes a consequential change:

- Confirm the relevant system owner and approval authority.
- Preserve required evidence according to local rules.
- Verify the target, backup or restore point, and scope against current state.
- Review agent-produced changes before retaining or reverting them.
- Check dependencies, downstream systems, and whether the correction could trigger more work.
- Define how the operator will confirm the result and stop if the expected state is not reached.

After recovery, verify the relevant data and service state with an authoritative view. Confirm affected outputs and downstream actions were corrected or separately escalated. Record the actor, approval, time, scope, verification source, result, and remaining uncertainty.

## Reactivate in stages

Before resuming affected automation or restoring a capability, validate system state, inspect relevant agent-produced changes, confirm the safeguards that matter for this incident, and obtain required approval. Where the system supports it, use a staged reactivation with limited scope, an existing monitoring path, and clear stop conditions. Do not imply that a canary or monitoring is available when the consuming system has none.

If a required safeguard is missing or the outcome cannot be verified, keep the affected work paused when authorized and escalate to the owner for a decision. Re-enable only the scope approved for return. Document what remains disabled or unrecovered.

```text
changed state: observed change and authoritative source
recovery proposal: target, scope, prerequisites, and possible side effects
approval: authorized role and recorded decision
verification: check performed, result, and stop condition
reactivation: staged scope, safeguards confirmed, and owner
remaining gaps: unrecovered effects, unknowns, or deferred work
```

This record is guidance for a human-reviewed decision. It does not perform or guarantee a rollback.
