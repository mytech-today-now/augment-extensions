# Analytics and Measurement

Purpose: Make marketing results interpretable, reproducible, and privacy-aware.

## Define measures before launch

For each campaign:

- Record the objective, primary KPI and formula, source, time window, audience, exclusions, owner, and reporting cadence.
- Define reach, impression, view, engaged visit, registration, and completion. Compare like with like.
- Use leading indicators to diagnose delivery and outcome measures to evaluate the objective.
- Keep awareness, engagement, traffic, registration, and retention distinct. Click rate alone does not prove value.

## Standardize campaign tracking

Use a small, documented set of UTM keys. Keep values lowercase and consistent, for example:

    utm_source=linkedin
    utm_medium=paid-social
    utm_campaign=2026-workshop-awareness
    utm_content=short-video-a

Use stable campaign names and preserve the mapping from ad-platform IDs to reports. Never put names, email addresses, account IDs, health data, or other personal information in URLs or analytics labels.

## Treat attribution as a model

Document click-through and view-through windows, cross-device limits, consent state, channel coverage, and modeled or platform-reported conversions. Separate observed association from causal lift. Use holdouts or incrementality tests when suitable.

Do not add conversion tags, pixels, or analytics tools until the privacy purpose, consent, retention, access, and vendor role are understood. Honor applicable opt-outs and consent signals. Minimize data and aggregate reports where possible.

## Report with context

Show the time period, source, sample size, definitions, caveats, and changes from the prior period. Avoid cherry-picked intervals, unexplained percentages, vanity totals, and false precision. Protect small groups from re-identification.

Limit raw data access. Retain data only as long as justified by the stated purpose and applicable policy. Document corrections when a source or tracking defect changes a reported result.

## Quick check

A reader should be able to reproduce the KPI, understand its limits, distinguish correlation from causation, and see how privacy choices affected the result.