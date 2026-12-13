# Pricing Operations and Governance

Purpose: keep approved prices consistent across catalog, contracts, billing, invoices, and customer-visible records.

## Ownership and change record

Assign pricing, catalog, billing, finance, and legal reviewers as appropriate. Define local decision rights. Separate proposal, approval, publication, and reconciliation where feasible.

Record stable offering and price IDs; version and status; currency, amount, unit, cadence, and tax treatment; effective and expiry times with time zone; eligibility and contract scope; approver, reason, evidence, prior version; migration and renewal treatment; monitoring and rollback.

## Catalog controls

Treat the catalog as the source of truth. Keep plans, entitlements, prices, fees, discounts, and taxes distinct. Use immutable versions or an audit log. Validate unique IDs, allowed combinations, date order, currency, and overlapping rules. Reject ambiguous matches and retain the catalog version used for every charge.

## Implementation lifecycle

1. Approve and version the decision.
2. Validate catalog and billing in a non-production environment.
3. Reconcile totals across normal and edge cases.
4. Confirm displayed price, cadence, fees, taxes, renewal, and cancellation terms.
5. Deploy at the approved time and monitor invoices, refunds, disputes, and support.
6. Reconcile records to billed amounts or execute rollback.

Use staged release when a defect could affect many transactions. Rollback configuration and customer-visible terms without rewriting valid contracts.

## Existing customers

Classify affected groups by contract and renewal date. Review notice, consent, renewal, and migration obligations first. Do not backdate a change or silently substitute terms. Retain old versions through invoice and dispute resolution.

## Do not

- Edit a live price without preserving prior value and effective time.
- Let billing and display use different active versions.
- Make manual adjustments without reason and reconciliation.
- Assume caches, exports, or mirrors contain the approved catalog.

## Checklist

- [ ] Owners and approvals are clear.
- [ ] Catalog versions and eligibility are auditable.
- [ ] Billing, display, invoice, tax, and renewal agree.
- [ ] Monitoring and rollback are ready before activation.