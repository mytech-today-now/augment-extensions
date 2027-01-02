# Threat Modeling Rules Index

Use this index before a significant feature, integration, data-flow, or architecture change. Start with the consuming project's security and privacy policies, then scale the work to the change. The workflow is static guidance and does not create a project gate or approval requirement.

## Workflow stages

1. [Trigger and scope](01-trigger-and-scope.md): choose triage or a full model; record context, system boundary, facts, assumptions, questions, and exclusions.
2. [Assets, flows, and boundaries](02-assets-flows-and-boundaries.md): map relevant assets, actors, entry points, data and control flows, and trust boundaries.
3. [Threats and risk](03-threats-and-risk.md): describe plausible paths to impact, assess them using project policy, and mark uncertainty.
4. [Mitigations and evidence](04-mitigations-and-evidence.md): connect controls to threats and enforcement points, then track implementation, validation, and residual risk.
5. [Record, review, and maintain](05-record-review-and-maintenance.md): use existing records, summarize results, handle follow-ups, and revisit changed assumptions.

## Minimum useful record

For the chosen level of detail, record the change and scope, important assets and boundaries, plausible threats, evidence consulted, assumptions and unknowns, proposed or existing controls, their verification status, and residual risks. Explain meaningful exclusions. Do not treat a missing answer as evidence that no risk exists.

Use the [record template](../examples/threat-model-record-template.md) if the project has no suitable starting point. Adapt it to the established local format rather than introducing a new mandatory record location.
