# Operations and Continuous Review

## Preserve ownership and change history

Keep the purpose, source, destination, decision, rule owner, enforcing component, evidence, exception, and review status linked to the consuming project's approved record. Record changes and dispositions using its change and retention processes. Limit access to sensitive maps, addresses, identifiers, and log excerpts.

## Monitor relevant changes and drift

Where local operations support it, use approved configuration history, policy drift reporting, and security or reliability telemetry to identify changes that could invalidate a decision. Define who reviews the signal, how a suspected mismatch is escalated, and how false or incomplete observations are handled.

Keep logs and telemetry proportionate. Apply local privacy, access, and retention policy. Do not infer that a missing event proves traffic was blocked or that a current display captures every enforcement point.

## Revisit decisions when inputs change

Review affected flows and rules after material changes to:

- services, identities, endpoints, routes, DNS, or shared dependencies;
- hosting, gateways, failover behavior, data sensitivity, or recovery;
- applicable policy, ownership, evidence, or a recorded exception.

Reassess ownership and exceptions under local policy and at locally required intervals. Do not invent a universal recertification period.

When a suspected compromise or control failure requires response, use the consuming project's incident process and [Incident Response](../../incident-response/README.md). This workflow does not detect, contain, recover, or notify.

## Revise or retire controls

When a purpose ends or evidence changes, record the local decision to retain, narrow, redesign, or retire the control. Plan an authorized change with expected behavior, validation, recovery, and evidence. Keep unresolved risks and questions visible, and route them to the accountable owner.
