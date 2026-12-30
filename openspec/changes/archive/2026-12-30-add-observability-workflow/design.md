# Design

## Context

See [proposal.md](proposal.md) for motivation and [the spec delta](specs/workflows/observability/spec.md) for behavior requirements. The repository discovers valid modules from manifests, validates declared file and GUI asset inventories, and provides generic CLI and GUI browsing and link flows. Existing cost-control guidance addresses budgets and policy, while tool-calling guidance addresses tool boundaries. The new module can remain documentation only.

## Goals / Non-Goals

**Goals:**

- Provide an indexed workflow module with rules for structured run events, concise decision traces, usage and cost provenance, and privacy-conscious operations.
- Make every intended README, rule, and example available through the generic GUI and packaged module.
- Use small synthetic examples that demonstrate both available and missing usage without claiming current prices.
- Prove canonical discovery, search, display, asset browsing, and reversible linking in source and installed-package checks.

**Non-Goals:**

- Define a universal event schema, storage product, retention duration, alert threshold, budget, or price table.
- Add instrumentation, a logger, provider SDK, telemetry exporter, database, network service, or automatic enforcement.
- Change generic CLI or GUI behavior unless the focused checks reveal a concrete discovery or browsing defect.

## Decisions

### Keep event, decision, and usage guidance separate

Organize the module around an index and focused rules for structured events, decision traces, usage and cost, and privacy and operations. This keeps lifecycle fields, evidence summaries, usage provenance, and sensitive-data controls easy to locate without requiring a single record format. The alternative of prescribing one shared schema is rejected because consuming projects have different providers, harnesses, and policies.

### Use manifest inventories as the discovery contract

Declare the complete module file inventory in `module.json` and list every user-browsable document in `guiAssets`, excluding the manifest itself. Retain canonical `workflows/observability` identity and generic workflows category behavior. No registry or GUI branch is needed because current discovery and browsing already read these fields.

### Make examples synthetic and uncertainty visible

Use one clearly labeled JSON Lines run example and one short example for missing usage and a local cost estimate. Any identifiers, token counts, currency amounts, dates, and outcomes are fabricated for illustration. The examples demonstrate provenance and uncertainty, not provider pricing or a production policy.

### Verify source behavior and packaged behavior separately

Add focused source tests for manifest validity, content coverage, search, safe GUI assets, browsing, and link/unlink preservation. Extend the installed GUI package verifier to check the actual packed module inventory, CLI access, all assets, and generic GUI lifecycle. Update the root README and curated root catalog, pin module line endings for stable character counts, and regenerate the CLI catalog from its established generator.

## Risks / Trade-offs

- Readers may mistake illustrative fields for a required schema. Keep field meanings optional where appropriate and repeat that the consuming project owns its format.
- Fabricated cost data may be mistaken for current prices. Label all values synthetic and include no general provider price claims.
- Text tests cannot prove that future implementations follow the guidance. Keep claims limited to documentation coverage and package behavior.
- Logging can expose sensitive information. Make omission and redaction before recording explicit, and leave approved access and retention controls to project owners.

## Migration Plan

No migration is required. The module is opt-in static guidance. Rollback consists of removing the module and its catalog, test, verifier, OpenSpec, and coordination references.
