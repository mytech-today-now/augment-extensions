# Offline Examples

All data in these examples is synthetic and fictional. The recorded checks, review decisions, approval, and escalation are illustrative fixture values used to show valid artifact shapes. They are not results from a model, provider, external source, or real human review.

## Approved example

[The approved run](approved-run/brief.json) shows a fictional brief, one synthetic release note, a claim-to-evidence map, a draft, an independent review, durable state, and a final handoff bound to the reviewed draft revision. Its `approved` status is fixture data only.

## Escalation example

[The review escalation](review-escalation/review-decision.json) shows a draft with a claim that its available synthetic source does not support. The revision allowance is exhausted, so the state and handoff remain `needs-human-review`. The missing evidence is visible and no approval is recorded.

Validate both examples offline from the repository or installed package:

```sh
node augment-extensions/workflows/ai-content-pipeline/scripts/validate.cjs
```
