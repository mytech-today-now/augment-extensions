# Metrics and Performance Measurement

Purpose: define pricing measures with consistent units, cohorts, time windows, and financial meaning.

## Definitions

| Metric | Definition | Guardrail |
|---|---|---|
| ARPU | Revenue recognized in a period divided by average active users in the same population and period. | State treatment of free, trial, refunded, and inactive users. |
| ARPA | Revenue recognized in a period divided by average active accounts in the same population and period. | Do not compare with ARPU without explaining the denominator. |
| Realized price | Net amount after stated discounts, credits, refunds, and adjustments divided by stated billed units. | Name adjustments and unit. |
| Gross margin after discounts | (Net revenue minus attributable direct costs) divided by net revenue for the same cohort and period. | Define costs consistently and show usage-mix effects. |
| Price elasticity | Percentage change in quantity divided by percentage change in price over a stated range and population. | State method and uncertainty; correlation alone is not causal elasticity. |
| Price-related purchase outcome | Purchase, non-purchase, renewal, downgrade, or cancellation rate grouped by price shown or billed. | Control exposure, eligibility, cohort mix, and time. |
| LTV | Expected discounted cohort gross profit over an observed or modeled customer lifetime. | State retention, margin, horizon, discount, and uncertainty assumptions. |
| Price realization | Realized price divided by the approved reference amount for the same unit and period. | Explain eligibility and exclusions; validate the reference amount. |

## Measurement rules

Define numerator, denominator, cohort, unit, currency, period, recognition basis, and exclusions before comparison. Keep recognized revenue, bookings, cash, and invoice value separate. Segment by plan version, contract, usage, and currency where aggregation hides differences. Include relevant delivery, payment, support, and refund costs in contribution. Do not silently drop zero, negative, missing, or delayed outcomes. Minimize customer-level data.

For finite elasticity estimates, disclose the formula, quantity measure, range, and uncertainty. Own-price elasticity is conventionally negative when quantity falls as price rises, but magnitude varies by segment, time, and substitutes. Use a controlled experiment or justified causal method for causal claims; label extrapolations.

Use LTV as a cohort estimate, not guaranteed individual value or standalone justification for a price increase. Show sensitivity to retention, margin, horizon, and discounting. Recompute when assumptions or cohort mix change.

## Reporting

Show definitions, segments, sample size, time window, data freshness, uncertainty, and confounders. Separate descriptive results from causal estimates and recommendations. A conversion increase is insufficient if contribution, retention, fairness, or customer outcomes worsen.

## Checklist

- [ ] Numerator, denominator, cohort, and period are consistent.
- [ ] Revenue, cash, and contribution are distinct.
- [ ] Price effects are separated from selection and mix effects.
- [ ] Estimates state uncertainty and assumptions.