# Operations and Feedback

This module does not operate monitoring or incident response. Use the consuming project's established operational policies and focused guidance to decide what to observe, who can act, and how evidence is handled.

## Feedback steps

1. Capture the source, scope, and limitations of the operational evidence.
2. Compare the evidence with the assumptions and controls in the lifecycle record.
3. Decide which requirement, design choice, implementation, or check needs review.
4. Link the follow-up to the project's existing issue, incident, or change record.
5. Recheck the decision after the relevant correction or policy-defined review point.

## Use relevant operational signals

For a changed capability, consider which approved signals can reveal meaningful failure or misuse, which data those signals contain, who can access them, and how they can lead to a safe investigation. Tune collection and retention to the project's privacy, access, and operational requirements. Do not log full sensitive payloads merely to make debugging easier.

Use workflows/security-monitoring when the project needs deeper guidance on detection objectives, telemetry, validation, alert handling, or response playbooks. Use workflows/incident-response when an observed event meets the consuming project's incident criteria.

## Turn evidence into maintenance

Revisit lifecycle records when an incident, repeated finding, new dependency information, configuration change, control failure, changed data classification, or changed threat assumption affects a prior decision. Determine whether requirements, architecture, implementation, test coverage, deployment, or ownership needs to change.

Record the evidence and its scope, the affected assumptions or controls, the resulting decision, and the follow-up in the project system of record. Distinguish observed facts from suspected causes and unresolved questions. Feed recurring themes into future planning when they reveal a gap in requirements or the development process.

## Preserve limits and privacy

Follow local authority, access, retention, disclosure, and response rules for operational evidence. Redact or avoid secrets and unnecessary personal or customer data. A quiet alert stream or lack of reported incidents is not evidence that no security issue exists.

## Handoff

Link material operational findings to the original change when useful, then open or update project records through the established process. Carry the verified lesson and any unresolved work into future requirements or design reviews without treating the old record as permanently current.
