# Price Experimentation and Testing

Purpose: estimate a price change with a controlled design, prespecified outcomes, and safeguards.

## Experiment brief

Record the decision and hypothesis; control and treatment; eligible population; randomization unit; sample and duration rationale; primary metric and guardrails; exclusions and analysis plan; owner and approvals; and stop and rollback conditions. Define the smallest effect that would change the decision. If the sample cannot support a conclusion, report it as inconclusive.

## Design

- Randomize at the level where price is experienced, such as account or contract; use an A/B or multi-arm design.
- Keep eligibility and terms constant except for the intended factor.
- Prefer concurrent control or holdout; justify historical comparisons.
- Prevent overlapping tests from changing the same price or population unless interactions are modeled.
- Preserve assignment, exposure, purchase, refund, renewal, and cancellation events with minimal identifiers.
- Treat existing contracts and renewals as separate legal and operational decisions.

## Outcomes

Choose one primary economic outcome, such as contribution per eligible account over a defined period. Add relevant guardrails for conversion, margin, retention, refunds, disputes, support burden, and comprehension. Conversion alone is insufficient if economics, fairness, or trust worsens.

Analyze by original assignment for the primary estimate; report exposure and adherence separately. Include absolute outcomes, uncertainty, sample size, duration, and limitations. Separate statistical uncertainty from commercial importance.

## Sequential tests and safeguards

For sequential monitoring, prespecify a valid stopping method that controls repeated looks. Do not repeatedly check ordinary fixed-sample significance and stop at a favorable result. Keep holdouts long enough to measure billing, renewal, and refund effects.

Do not use protected traits or sensitive personal data as assignment inputs. Review proxies, terms, privacy, and essential-service impacts. Provide a billing correction path and pause mechanism. Obtain review before testing individualized prices or materially different treatment.

## Checklist

- [ ] Hypothesis, assignment, metric, sample, and stop rule are prespecified.
- [ ] Test isolates the intended price factor.
- [ ] Economic and customer-harm guardrails are included.
- [ ] Fairness, privacy, approval, and rollback are addressed.
- [ ] Results state uncertainty and limitations.
