# Contain Ongoing Activity

## Stage 3: Limit further impact

Containment is a decision for authorized responders. Use only controls that exist in the affected environment and that the acting person is permitted to use. The right action depends on evidence, service needs, dependencies, and local policy.

Possible options, when available and approved, may include pausing a workflow, isolating an affected component, limiting a session or identity, restricting a tool or integration, blocking a known malicious input, or temporarily disabling a specific path. These are examples for local evaluation, not commands or instructions to change a live system.

Before acting, consider:

- Whether activity is ongoing and what additional harm is plausible.
- Which smallest scope can interrupt that activity.
- Whether stopping or isolating a component could disrupt a critical service, destroy volatile evidence, or affect other users.
- Whether the suspected cause may remain active through another identity, integration, dependency, or downstream copy.
- Who can authorize the action and who should be told under local procedure.

Do not delay urgent, authorized containment solely to collect more evidence. Preserve relevant original records where practical and consistent with local rules. Record who acted, when, under what authority, what was changed, why it was selected, the observed result, and any collateral effects or remaining activity.

For AI systems and agents, do not blindly retry a potentially harmful run or grant broader permissions to let an affected agent recover itself. Consider tool access, queued work, delegated tasks, generated changes, and external side effects separately. A pause may stop new activity while prior messages, transactions, copies, or actions still require assessment.

If the available control or its consequence is unclear, pause the proposed change and contact the responsible system owner or incident decision-maker. Do not infer that this static module can stop a process or enforce containment.
