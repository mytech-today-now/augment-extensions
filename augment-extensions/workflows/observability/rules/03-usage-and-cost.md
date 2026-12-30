# Usage and Cost Records

Usage and cost records are only as reliable as their source and accounting boundary. Preserve provenance and uncertainty so that an estimate does not look like a provider invoice or a complete total.

## Capture available usage with provenance

When the provider or harness exposes the information, consider recording:

- Provider and model identifiers, including a revision or deployment name when available and useful.
- Request, attempt, stage, and run correlation identifiers.
- Input and output units, their unit names, cached usage when reported, and the source of each value.
- Retry number, partial completion, and success or failure state.
- Whether the value was provider-reported, measured locally, or estimated.

Providers differ in what they return and when. Do not assume that token counts, cached usage, or billing details are always available or comparable across providers. Distinguish a missing field from a reported zero. Mark unavailable data and preserve enough context to explain why it is unavailable.

## Make retries and partial calls visible

Give each attempt an identity or otherwise make retries distinguishable. Decide which attempts are included in an aggregate based on the data source and billing semantics available to the consuming project. Avoid counting the same attempt twice when both a run summary and detailed call record are present. Do not assume that a failed call was free or billed unless an authoritative source establishes that fact.

For partial calls, record what completed and which measures are absent. Keep request outcome, usage source, and any cost estimate as separate facts. Do not fill missing measures with zero to make totals easier to calculate.

## Label cost values and rate provenance

When recording an amount, identify the currency and whether the value is final, provider-reported, locally calculated, or estimated. When known, include the rate source or version and its effective or pricing date. A locally calculated estimate should identify the usage inputs and rate source it used.

Do not embed current provider prices in project-agnostic guidance. Teams must consult the authoritative pricing or billing source for their provider, plan, region, and time period. A synthetic example rate is not a current or generally applicable price.

## Define aggregate boundaries

For totals by run, stage, or time period, document the included records, time basis, units, currency, source, and treatment of retries, failed calls, partial calls, and missing usage. Make duplicate handling explicit. Keep known subtotals separate from unknown amounts instead of presenting an incomplete estimate as a complete total.

The consuming project defines budgets, alert thresholds, and any action taken on a cost signal. A usage record does not authorize throttling, model routing, or production changes.

## Synthetic example

See [the synthetic examples](../examples/README.md) for fabricated run records and a review that keeps an unpriced call visible rather than counting it as zero.
