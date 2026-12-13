# Discounting and Promotional Pricing Rules

Purpose: govern any temporary, conditional, or reduced price as an auditable change to price terms.

## Policy fields

Every discount or reduced-price rule must define:

- Eligible offering, cohort, geography, contract type, and start date.
- Reference price and evidence supporting its use.
- Discount type, calculation basis, maximum approved limit, and any minimum contribution floor.
- Duration, expiry, renewal treatment, and whether the price is recurring or one-time.
- Required commitment, quantity, payment timing, or other condition.
- Interaction with existing discounts, credits, add-ons, taxes, and other offers.
- Approver, authorized operator, reason code, record location, and review date.
- Customer notice and applicable price-reduction disclosure requirements.

Use placeholders for local limits until an authorized owner approves them. Do not infer a discount limit from an example or another organization.

## Approval and administration

- Apply the same eligibility and approval criteria to materially similar cases.
- Require approval before a discount below the approved floor or outside standard policy.
- Keep the undiscounted basis, applied reduction, final payable amount, duration, and renewal price separately visible in the record.
- Limit each exception to a named reason, scope, and expiry. Review repeated exceptions for a broken price structure or policy.
- Prevent stacking unless the policy explicitly permits the combination and the billing system can calculate it deterministically.
- Test the complete invoice, including mandatory fees, tax, credits, rounding, refunds, and renewal.
- Stop new enrollment when an offer expires; preserve existing contractual terms as required.

## Reference prices and truthful reduction claims

Use a comparison or prior price only when the applicable jurisdiction permits it and the evidence supports it. Preserve price history by product, channel, geography, and customer eligibility. Never raise a reference price merely to make a later reduction appear larger. State the actual term and conditions before the customer commits.

For example, EU Directive 98/6/EC Article 6a generally defines the prior price for covered goods price-reduction announcements by reference to the lowest price applied during a period of at least 30 days, subject to national options and scope. This is not a universal rule for every product or jurisdiction. Check the current national implementation before applying it.

## Anti-patterns

- Never create a false regular price or an offer that is always described as temporary.
- Never hide eligibility, duration, renewal, or mandatory purchase conditions.
- Never grant exceptions based on protected traits or undisclosed personal characteristics.
- Never let a discount stack or renew unintentionally.

## Checklist

- [ ] Eligibility, basis, amount rule, duration, and renewal are explicit.
- [ ] The reference price is genuine and supported by preserved history.
- [ ] Approval and exception records are complete.
- [ ] Billing, taxes, refunds, expiry, and renewal behavior are verified.
