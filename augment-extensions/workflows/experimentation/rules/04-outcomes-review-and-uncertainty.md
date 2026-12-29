# 04. Outcomes, Review, and Uncertainty

## Predefine measures

Choose one primary outcome that matches the decision and define how it is calculated. Select guardrails for material risks. Depending on the task, these may cover correctness, answer quality, task completion, safety, privacy, latency, cost, or reliability. Include only measures that are relevant and actionable. Set outcome definitions, missing-data handling, comparisons, and decision criteria before viewing results.

Avoid choosing a primary outcome after seeing which metric favors a candidate. When several outcomes matter, distinguish the primary question from supporting and exploratory measures and explain how multiple comparisons affect interpretation.

## Use fit-for-purpose cases and review

Build evaluation cases from the intended task population and include important ordinary, difficult, and known failure cases. Record how cases were selected and what may be missing. Keep a frozen set for the comparison; use separate cases to explore failures discovered during the run.

Use blinded review when practical so reviewers do not know the variant identity. Define a rubric with observable anchors and examples. Calibrate reviewers on a small shared subset, record disagreements, and report how they were resolved. Inter-rater consistency can show whether a rubric is applied consistently; it does not establish that the rubric measures the right outcome.

## Plan and describe uncertainty

Choose the evaluation size based on the decision, expected variability, risk, available cases, and practical cost. For statistical claims, use a method appropriate to the design, outcome, dependence between observations, and planned comparisons. Report the estimate and an appropriate uncertainty summary, such as a confidence interval when its assumptions fit. Avoid treating a threshold or interval crossing as an automatic quality or safety decision.

Repeatedly checking results, selecting only favorable cases, changing exclusions, comparing many variants, and selecting metrics after the fact can make apparent differences misleading. Plan review points and correction methods when they matter. Note model or provider drift, configuration changes, time effects, and distribution shifts that may limit comparison. A study's assumptions may not hold, especially with small or nonrepresentative samples; state those limits plainly.

Before interpreting the comparison, check that:

1. The primary outcome and guardrails match the decision that was written in the protocol.
2. Case selection, exclusions, retries, and missing outcomes are reported by variant.
3. Reviewer disagreements, multiple comparisons, repeated checks, and relevant drift are described.
4. The conclusion stays within the evaluation's population and conditions.
