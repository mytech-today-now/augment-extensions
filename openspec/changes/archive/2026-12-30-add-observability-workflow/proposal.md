# Proposal

## Why

Teams building AI agents and long-running harnesses need a practical way to record run events, material decisions, and usage without collecting more sensitive data than they need. Existing guidance covers cost policy and tool-call boundaries, but there is no focused, provider-neutral workflow for lifecycle logs, concise decision traces, and honest usage provenance.

## What Changes

- Add a static `workflows/observability` module with indexed guidance and clearly synthetic examples for structured logs, decision summaries, usage and cost tracking, privacy, and operational failure handling.
- Define that consuming projects choose their own event fields, access controls, retention, alerting, budgets, and production approvals.
- Integrate the module through existing manifest discovery, CLI search and show, generic GUI browsing and linking, catalogs, coordination records, and installed-package verification.
- Update the root README, curated module catalog, generated CLI catalog, and line-ending rules required to keep the calculated module inventory stable.
- Add focused source and packaged-consumer coverage for the module's content, metadata, assets, search, browsing, link and unlink behavior, and preservation of unrelated project state.
- Add an OpenSpec capability that records the static guidance contract and its discoverability requirements.

## Capabilities

### New Capabilities

- `workflows/observability`: Provider-neutral static guidance for privacy-conscious structured logs, concise decision traces, and AI usage and cost records.

### Modified Capabilities

None. Existing terminal manager behavior already supports valid manifest-driven workflow modules.

## Impact

The change adds files under `augment-extensions/workflows/observability/`, a specification under `openspec/specs/workflows/observability/` after archival, focused tests, the installed GUI package verifier, README and catalog entries, a line-ending rule, and coordination metadata. It does not change CLI or GUI runtime code, add dependencies, contact providers, collect telemetry, install tools, or execute agents.
