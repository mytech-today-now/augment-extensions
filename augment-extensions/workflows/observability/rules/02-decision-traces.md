# Decision Traces

Use a short decision record when an agent choice materially affects later work, access, cost, safety, or a user's outcome. The purpose is to show what was chosen and what evidence supported the choice, not to preserve private internal reasoning.

## Record the decision boundary

When useful and approved by the project, include:

- A run ID and decision ID that are scoped and non-identifying.
- Timestamp, stage, and relevant component.
- The selected action or disposition.
- A brief rationale summary written in ordinary, reviewable language.
- References to approved, redacted evidence or applicable rule sections.
- The observed outcome, unresolved question, or next verification step.
- Uncertainty, assumptions, or confidence labels when they help a reviewer interpret the choice.

Adapt these fields to the consuming project's decision model. A decision trace can be a structured event or a linked record, as long as its ownership and retention are clear.

## Keep evidence and conclusions distinct

State what was directly observed separately from the agent's conclusion. Use a reference to an approved evidence record instead of copying sensitive source text. Describe uncertainty concretely, such as "the fixture has no timestamp," rather than converting it into a fact. Record an outcome as pending when it has not been independently verified.

Do not make a decision look more certain by omitting contrary evidence, failed attempts, or unresolved assumptions that materially affect interpretation.

## Do not store hidden reasoning by default

A rationale summary is a concise explanation of the selected action and its relevant basis. It is not a request to log hidden chain-of-thought, private internal reasoning, full system or developer prompts, full user prompts, raw model responses, or complete tool output. Avoid storing untrusted input as if it were verified evidence.

If a consuming project has an authorized need to retain a source artifact, it must separately define its purpose, legal and policy basis, access, minimization, security, and retention controls. A trace should normally point to an approved, redacted artifact rather than duplicate it.

## Synthetic example

```json
{
  "synthetic": true,
  "event": "decision.recorded",
  "timestamp": "2030-03-14T12:30:06Z",
  "run_id": "run-demo-0042",
  "decision_id": "decision-demo-0003",
  "stage": "review",
  "action": "request_source_check",
  "rationale_summary": "The draft cites a source whose date is not present in the fixture.",
  "evidence_refs": ["synthetic-fixture:case-17/check-3"],
  "observed": "No publication date appears in the supplied fixture.",
  "conclusion": "The date remains unverified.",
  "outcome": "follow_up_required"
}
```

This record and its fixture are fictional. It contains no prompt transcript or private reasoning.
