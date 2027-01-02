# Telemetry and Data Handling

## Select sources for a defined purpose

For each candidate source, record its purpose, owner, event types, useful fields, collection boundary, time behavior, availability, known gaps, and approved destination. Select the smallest set of signals that can support the stated use case. More events do not automatically mean better coverage.

Assess whether events are complete, timely, correctly attributed, consistently parsed, and protected against unauthorized alteration. Record missing fields, clock differences, sampling, delays, outages, and enrichment dependencies. Do not interpret absence of an event as evidence that an action did not occur unless source coverage supports that conclusion.

## Minimize and protect data

Collect only fields needed to evaluate the use case. Avoid recording credentials, secret values, authentication tokens, raw message bodies, unnecessary personal data, or customer content. Where some context is required, prefer stable approved identifiers, scoped classifications, or references to protected records over copying their contents.

Decide where minimization or redaction occurs and verify it before collection or retention. Do not rely only on downstream masking to control exposure. Document data classifications, access groups, permitted uses, export paths, and any separation between operational and investigative access under local policy.

## Set lifecycle rules locally

Use the consuming project's approved retention, deletion, backup, legal-hold, and records processes. Record the applicable rule, owner, trigger, and deletion path for each telemetry store. This module does not prescribe a duration or legal basis.

Before forwarding data to another system or provider, identify the destination, fields, purpose, access, location constraints, and applicable approvals. Stop and route unresolved privacy or legal questions to the responsible owner.

For each source, record its purpose and owner, required fields, sensitive values excluded, reliability limits, access path, and applicable retention and deletion references. Verify minimization with synthetic or specifically approved data.

## Verify handling and quality

Use synthetic or specifically approved data to:

1. Confirm expected fields are present and unnecessary sensitive values are absent.
2. Check the effects of missing, delayed, duplicated, malformed, or out-of-order events.
3. Record what the check did not cover and re-evaluate it after source or schema changes.

```text
Source: <approved source and owner>
Required context: <minimum fields and purpose>
Excluded data: <secrets and unnecessary sensitive fields>
Quality limits: <gaps, delay, sampling, or clock behavior>
Lifecycle: <local access, retention, and deletion references>
```
