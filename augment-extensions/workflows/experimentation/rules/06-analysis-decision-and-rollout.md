# 06. Analysis, Decision, and Rollout

## Record what happened

The final record should include the decision question, protocol version, exact variant references, task population, assignment and run conditions, evaluation period, primary outcome, guardrails, exclusions, retries, missing results, observed evidence, uncertainty, limitations, and analysis changes. Keep raw evidence only as allowed by the consuming project's privacy and retention rules.

Separate observations from interpretation. Show results against the baseline and include meaningful tradeoffs. Report negative and inconclusive outcomes with the same care as positive outcomes. Do not call a candidate a winner when evidence is too limited, the comparison is confounded, or a material guardrail regressed.

## Make a bounded decision

Choose among retaining the baseline, revising a candidate, collecting more evidence, or advancing to a separately authorized stage. Explain which predefined criteria were met, which were not, and what remains unknown. Do not rewrite criteria after seeing results. A statistical difference is one input to a decision, not a substitute for correctness, safety, user impact, or operational readiness.

## Preserve and advance carefully

If a variant merits further use, preserve the exact approved version and the evidence that informed the decision. Follow the consuming project's release and approval process for any rollout. Define monitoring, stop conditions, escalation, staged exposure where supported, and rollback before exposure. A successful offline evaluation does not itself authorize a live rollout.

Use failures and uncertainty to choose targeted follow-up cases or a new protocol. Keep follow-up hypotheses and criteria separate from the completed experiment so the original record remains intact.

Close the evaluation by recording:

1. Which predefined criteria were met, missed, or could not be assessed.
2. Why the result supports keeping the baseline, revising, collecting more evidence, or advancing.
3. What exact variant and evidence must be preserved for any approved next stage.
