# Pricing Models and Structures

Purpose: select a billing structure with understandable units that can be measured and tied to value.

## Model definitions

| Model | Billing basis | Fit and principal risk |
|---|---|---|
| Flat or fixed | One amount for defined scope and term. | Stable scope; heavy users may consume excess capacity. |
| Tiered | Amount per package or quantity band. | Explainable differences; avoid threshold cliffs and arbitrary gates. |
| Seat-based | Amount per licensed person or role. | Each seat yields value; shared or automated users can make the unit unfair. |
| Usage-based | Rate per measured event or resource. | Consumption tracks value; control volatility, bill shock, and meter errors. |
| Freemium | Free entitlement with defined paid boundaries. | Free tier is useful and has a cost ceiling; prevent unclear or unbounded usage. |
| Hybrid | Fixed commitment plus variable usage or another unit. | Base service and variable demand differ; explain included amounts and overage. |
| Dynamic | Governed algorithm changes price under stated conditions. | Justified capacity or supply conditions; control unfair targeting, opacity, and instability. |

These are model definitions, not recommendations or market-share claims. Combine components only when each has a distinct purpose and unit.

## Choose with these criteria

Check value alignment, bill predictability, meter accuracy, cost coverage, fairness, behavior at spikes and refunds, and billing-system support. Prefer the simplest model that meets them. Ensure customers can estimate normal and high-use bills.

## Variable charges

Define the event, unit, rounding, aggregation window, included amount, rate, currency, measurement source, late-data treatment, dispute path, and correction. Provide estimates, alerts, or customer-set limits when bills can vary materially. Define expiry, carryover, refunds, renewal, and unused balances for prepaid commitments.

## Dynamic pricing controls

Document allowed inputs, update frequency, floors, ceilings, audit logs, manual override, monitoring, and emergency pause. Check for proxies of protected or sensitive traits. Technical ability does not imply permission for individualized prices.

## Do not

- Meter events customers cannot identify or reasonably control.
- Combine fixed and variable charges without explaining each purpose.
- Change an active term retroactively.
- Launch a free tier without a cost ceiling and owner.
- Call a charge usage-based if its unit cannot be verified.

## Checklist

- [ ] Each component has a clear unit and purpose.
- [ ] Metering and edge cases are verified.
- [ ] Variable charges are estimable and controllable.
- [ ] Terms define overages, credits, corrections, and changes.