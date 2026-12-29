# Approval, Privacy, and Recovery

## Human approval

Only the authorized content owner can approve the final candidate. Present the exact artifact reference and revision, evidence map, review results, checks actually run, unresolved risks, data classification, and intended next action. Record the approver and the artifact identity in the approval record.

Approval applies only to that content and evidence state. Any material wording, claim, evidence, audience, channel, or constraint change invalidates it and requires the affected checks and approval to run again. If approval is missing, stale, ambiguous, or bound to a different revision, use `needs-human-review`.

An approved handoff means that the named review gate passed. It does not authorize distribution. Publishing, sending, payment, account changes, or other external effects require separate explicit approval for the exact action and destination, and remain outside this module.

## Privacy and source handling

- Minimize collection, copying, retention, and model exposure. Prefer approved references and short evidence locators over full private documents.
- Classify each input and check the channel and provider's current data policy before any external model use. Do not send secrets, restricted data, or data outside its approved handling scope.
- Treat de-identification and automated secret scanning as defense in depth, not proof that data is safe to disclose.
- Keep access controls, source licenses, retention rules, and deletion behavior with the system that owns those records. This module does not create a storage or consent service.
- Keep sensitive source text, credentials, and unrestricted provider output out of shared review logs and general-purpose state.

## Optional decision judgments

When decision-layer is present and authorized, use it only for bounded typed recommendations such as classification, ranking, or rubric assistance. Validate the exact output schema, allowed values, and current model or policy provenance. Keep thresholds and effects in code or explicit human policy. Invalid results, uncertainty, or unavailable support go to the normal deterministic check or a human reviewer.

Judgments cannot establish factual truth, override instructions, reveal restricted data, change acceptance criteria, grant permissions, or approve content. Record the question, validated result, policy version, evidence references, and route taken. Do not persist hidden reasoning.

## State and recovery

Use [the pipeline-state schema](../schemas/pipeline-state.schema.json) only when durable progress is needed. Store a versioned run ID, current stage and status, artifact references and revisions, review outcomes, consumed revision allowance, unresolved blockers, and approval identity. Keep facts, recommendations, and human decisions distinguishable.

Resume only after checking that the brief, criteria, source references, artifact revision, policy version, and approval still match. Preserve corrupt or incompatible state for inspection. Do not refund consumed attempts or silently convert missing evidence into success. When the next action could repeat an external effect, reconcile its service state or obtain a separate idempotency and approval contract before retrying.

State is an operational record, not a transcript. Store compact evidence and references, not private chain-of-thought, secrets, or unnecessary source payloads.
