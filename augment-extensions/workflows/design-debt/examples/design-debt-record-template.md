# Design Debt Record Template

Copy this template into the consuming project's established tracker and adapt names and statuses to local conventions. Replace each prompt with evidence, or leave it explicitly unknown. Do not add sensitive data that local policy does not permit.

## Identity and scope

- **Record ID and title:** [Local identifier and concise condition]
- **Status:** [Local status; for example proposed, evidence needed, pending decision, planned, verification pending, or closed]
- **Recorded or reviewed at:** [Date, revision, or `Unknown from available evidence`]
- **Audit scope:** [Product area, journey, screens, components, content, platforms, states, versions, and sample boundary]
- **Affected area and journey:** [Where the condition appears and which task is involved]
- **Source of expected behavior:** [Current applicable requirement or `Unknown from available evidence`]

## Observation and evidence

- **Observed condition:** [What was directly seen, with interpretation kept separate]
- **Evidence references:** [Authorized source, revision, state, date, and what it supports]
- **Evidence limits:** [Sampling, missing states, stale sources, unavailable platforms, or `None identified within this scope`]
- **Privacy handling:** [Approved evidence location and redaction or access controls; do not paste sensitive content]
- **Expected or approved behavior:** [What the current source says, or `Unknown from available evidence`]

## Assessment

- **Category:** [Local category or one or more categories from rule 03]
- **Potential or observed user impact:** [Task and effect; label a hypothesis as a hypothesis]
- **Scope or reach:** [Verified affected area and denominator, if available; otherwise `Unknown from available evidence`]
- **Recurrence:** [Verified instances and sample boundary, if available]
- **Accessibility or functional risk:** [Applicable local requirement and evidence, or unknown]
- **Confidence and basis:** [How well the evidence supports the conclusion]
- **Effort:** [Local estimate and source, or unknown]
- **Dependencies and constraints:** [Related decisions, work, platforms, releases, or unknown]
- **Related design source or implementation:** [Current references]

## Direction and decision

- **Suggested direction:** [Proposal only, not an approved decision]
- **Owner or decision route:** [Local owner or process; otherwise unknown]
- **Disposition:** [Fix, consolidate, migrate, document, defer, accept as an intentional exception, investigate, or close with no debt]
- **Decision rationale and authority:** [Record only after the local decision is made]
- **Known impact of deferral or exception:** [Impact and affected scope]
- **Review trigger:** [Only a trigger established by the consuming project]

## Delivery and verification

- **Remediation work and owner:** [Links and locally assigned responsibility]
- **Compatibility and migration:** [Affected consumers, staged steps, communication, and recovery considerations when relevant]
- **Verification evidence:** [Changed behavior, journey, states, platforms, checks, results, and revision]
- **Skipped or unavailable checks:** [State why; do not treat them as passes]
- **Residual uncertainty or follow-up:** [Unknowns, learning, and local follow-up]

## Record quality check

- Are observed facts separate from inference, impact, and recommendation?
- Does each evidence item support the claim attached to it?
- Are scope and sample limits visible?
- Are unknown fields marked unknown rather than guessed?
- Is the decision authorized under local policy?
- Is closure based on current verification evidence?
