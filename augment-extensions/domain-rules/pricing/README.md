# Pricing Standards

Pricing-only guidance for setting, structuring, testing, operating, and measuring prices. Marketing and sales guidance are out of scope. Canonical ID: domain-rules/pricing.

## Overview

This project-agnostic module provides decision rules and templates for pricing strategy, billing models, value metrics, packages, market evidence, discounts, experiments, governance, measurement, and transparency. It does not set organization-specific prices or replace financial or legal review.

## Key Benefits

- Choose a model and value metric based on measurable outcomes and economics.
- Define packages, comparisons, and discounts with clear units and terms.
- Test price changes with economic, fairness, and customer-harm guardrails.
- Govern changes and measure realized price, contribution, retention, and outcomes.

## Installation

```sh
augx search pricing
augx show domain-rules/pricing
augx validate domain-rules/pricing
augx link domain-rules/pricing
```

The module is static and has no runtime dependencies. Use augx export and link --mirror for cross-platform distribution.

## Usage

Start with the universal rule, then load only the rules that apply to the pricing decision. Record evidence, assumptions, and approval before changing a catalog:

```text
Decision: [objective and scope]
Evidence date: [date and sources]
Model and billing unit: [selected structure]
Outcome and guardrails: [defined measures]
Owner, effective date, rollback: [roles and date]
```

## Contents

### Rules

- rules/00-universal-pricing-standards.md: principles and decision records.
- rules/01-pricing-strategy-and-philosophy.md: methods and selection criteria.
- rules/02-pricing-models-and-structures.md: model definitions and billing controls.
- rules/03-value-metrics-and-packaging.md: units, packages, and entitlements.
- rules/04-competitive-and-market-pricing.md: evidence and competition safeguards.
- rules/05-discounting-and-promotional-rules.md: discount policy and administration.
- rules/06-pricing-psychology-and-perception.md: ethical price presentation.
- rules/07-price-experimentation-and-testing.md: controlled tests and safeguards.
- rules/08-pricing-operations-and-governance.md: catalog and billing lifecycle.
- rules/09-metrics-and-performance-measurement.md: pricing metric definitions.
- rules/10-ethics-compliance-and-transparency.md: fairness and legal review.

### Examples

- examples/pricing-model-comparison.md
- examples/value-metric-definition.md
- examples/packaging-matrix.md
- examples/discount-policy.md
- examples/price-test-design.md
- examples/pricing-schema.json

Templates contain no recommended prices or organization-specific policy.

## Scope

Pricing only. Marketing and sales guidance are out of scope, including campaigns, content, discovery, qualification, objection handling, closing, pitches, and negotiation.

## Character Count

The recursive character count across all module files is 49,911 characters, matching module.json.

## Version

Version 1.0.0, released 2026-12-13. SaaS and marketplace model guidance is a 2026-12-13 snapshot, not a market benchmark. Official compliance references were checked on that date. Recheck current law and market evidence before use.

## Related Modules

- domain-rules/api-design for APIs that expose a price catalog.
- domain-rules/software-architecture for system-level trade-offs.
- domain-rules/security for pricing, billing, and customer data protection.
