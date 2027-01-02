# Validation and Tuning

## Plan an authorized check

Identify the owner, test scope, approved environment, method, expected outcome, data, stop condition, and evidence location before validation. Prefer synthetic events, isolated fixtures, or an explicitly approved replay. Do not probe production, generate harmful activity, use real credentials, or contact a provider unless the consuming project's specific authorization covers that method and target.

Protect existing service behavior and records. If the planned check could affect availability, users, evidence, or another control, obtain the required local approval and use a bounded reversible setup where feasible. Stop if the actual scope or effect differs from the approved plan.

## Test expected and unexpected cases

Record the detection version and test assumptions. Where useful and safe, test:

- a synthetic case expected to match;
- a nearby case expected not to match;
- missing, delayed, duplicated, malformed, or conflicting source events;
- a known source or enrichment dependency being unavailable;
- the alert context and handoff needed by a reviewer.

Use the results to state what was covered and what was not. A test fixture is evidence about that fixture and version, not about every live system or future event.

## Evaluate quality before tuning

Review observed matches with authorized reviewers. Record coverage, source quality, duplicates, false positives, and false negatives when they can be measured. Define the cohort and limits of those measures. Keep unknown or unmeasured outcomes distinct from zero.

Before changing logic, explain which noise or gap the change addresses and whether it could suppress meaningful activity. Compare behavior on representative approved cases, including the important signal the change is meant to preserve. Avoid broad exclusions that remove the exact risk the detection addresses.

## Record and revisit changes

Record the old and new behavior, rationale, reviewer, validation evidence, affected coverage, deployment or activation approval under local policy, and rollback or disable path where available. Revalidate after material changes to sources, event schemas, system behavior, dependencies, or threat assumptions.

If evidence is insufficient, leave the result inconclusive and document the next safe check. Do not describe an untested detection as validated or tune until a desired metric is reached.

```text
Test scope: <authorized environment and method>
Expected and observed result: <record each separately>
Coverage and signal quality: <include missing data and duplicates>
Tuning and uncertainty: <change, evidence, and possible coverage loss>
Next check: <safe method and owner, if needed>
```
