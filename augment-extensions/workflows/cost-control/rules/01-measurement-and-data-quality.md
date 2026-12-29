# Measurement and Data Quality

Cost controls are only as useful as their source data and attribution. Establish what each signal means before using it for an alert or action.

## Define the evidence class

Label every record and dashboard series as one of the following:

- **Estimate:** derived from observed usage and a rate or cost model. Store the rate source, effective date, calculation version, assumptions, and confidence or coverage limits. A changed rate table can revise an estimate without changing usage.
- **Provider-reported usage or cost:** emitted by a provider usage endpoint, export, or billing view. Store the source identifier and collection time, provider reporting time when available, provisional or final state, and documented coverage.
- **Confirmed cost:** reconciled invoice or finance-approved billing record. Store the billing period, currency, adjustments included or pending, and reconciliation state.

Keep source data separate from transformed totals. If dimensions are allocated or normalized, retain enough lineage to reproduce the transformation without retaining prompt or response text.

```text
evidence_class: estimate | provider-reported-usage | confirmed-cost
source_reference: operator-maintained source identifier
observed_at: event or invoice time with timezone
collected_at: time the consuming system received the record
currency_and_window: operator-configured currency and reporting period
coverage: complete | partial | unknown
```

This is a field sketch, not a provider payload. Use only the evidence class and dimensions actually supplied by the source.

## Track useful dimensions when available

Choose a consistent event grain and capture the following only when the source supports them:

- event, ingestion, and source update times, with a defined timezone and reporting window;
- provider, account or tenant reference, project, environment, workload, team or cost center;
- model or deployment identifier and model version where exposed;
- request class, outcome, retries, and whether a request was interactive, background, batch, evaluation, or other workload;
- input and output usage separately, plus cache, reasoning, image, audio, or other billed units only when the source reports them;
- currency, unit, rate source and effective date for estimates, and the applicable invoice period for confirmed cost;
- attribution completeness, source freshness, and whether a value is measured, estimated, provisional, or reconciled.

Use stable internal workload identifiers where possible. Avoid placing customer names, prompts, outputs, or unnecessary personal information in these dimensions. A pseudonymous request correlation key can help investigation without retaining content.

## Handle missing and inconsistent data

- Missing usage is unknown, not zero. Represent absent dimensions explicitly and exclude or qualify incomplete totals.
- Distinguish event time from collection time. Late or out-of-order events can revise a window; expose whether a chart is provisional and when it was last refreshed.
- Document whether retries, cached units, failed requests, credits, discounts, taxes, or shared platform costs are included. Do not assume sources use the same rules.
- Compare records only after aligning currency, units, account scope, time boundaries, and included adjustments. If conversion is required, record the authoritative exchange source and effective date selected by finance.
- Record attribution gaps, shared-cost allocation methods, rounding, and duplicate suppression. Do not conceal a residual or force it into a workload without an agreed rule.
- Treat a model or rate-card change as a change in measurement assumptions. Preserve the old effective period so a historical graph is interpretable.

## Reconcile at a useful cadence

Use timely usage signals for operational awareness and reconcile them against confirmed cost when it becomes available. Select reconciliation cadence based on source delays, billing cycles, and operational risk. Compare totals over the same scope and period, explain material variance, and correct the transformation or attribution process through change control. Do not overwrite an estimate with a confirmed value without preserving which value and source were used for earlier decisions.

## Measurement contract

Before a series drives an alert or action, document its owner, definition, source, evidence class, dimensions, freshness expectation, currency and window, known exclusions, reconciliation method, retention, and behavior when any of those properties are unknown. Consumers should be able to tell whether a value is suitable for a dashboard, an alert, a budget review, or an automatic control.
