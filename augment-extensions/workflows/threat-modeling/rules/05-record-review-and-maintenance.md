# Record, Review, and Maintenance

Keep the model where the consuming project already records design decisions, security reviews, change proposals, or follow-up work. Do not create a new mandatory repository location or approval gate. Use the [record template](../examples/threat-model-record-template.md) only when it fits the local process.

## Report the result

Summarize the scope and evidence reviewed, important assets and boundaries, major threats, proposed or existing mitigations, residual risks, assumptions, decisions, and unverified areas. Keep the level of detail proportionate to the change. Explain material exclusions and open questions rather than treating missing information as safe.

Before closing the record, confirm that it:

1. Names the change and scope that were considered.
2. Distinguishes evidence from assumptions and open questions.
3. Describes important threats, controls, their verification status, and residual risk.
4. Lists follow-ups in the consuming project's existing process.
5. States which changes or new evidence should trigger another review.

Track unresolved risks and follow-ups through the project's established process. Record acceptance, deferral, or ownership only when the project's policy defines who may make that decision and how it is recorded. Keep the distinction between proposed, implemented, and verified controls clear.

## Revisit the model

Update the record when design or implementation changes affect its assumptions, assets, data or control flows, entry points, dependencies, trust boundaries, or mitigations. Revisit relevant areas after an incident or newly discovered failure path. Note what changed and which earlier conclusions need another look. Do not preserve a stale model as evidence for a materially different design.

## Handle information carefully

Minimize sensitive details in threat-model records and prompts. Follow project access and retention rules, and share confidential architecture or data externally only when the consuming project's policy authorizes it. Avoid placing secrets, customer data, or sensitive production architecture in reusable examples. Do not publicly disclose exploitable details when a protected project channel is available.

A threat model is an aid to analysis, not proof of security or exhaustive coverage. State its scope, evidence limits, assumptions, and unverified paths so readers do not overstate what the review established.
