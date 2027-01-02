# Proposal

## Why

Teams need a proportionate way to carry security decisions from planning through operation instead of treating each review or test as an isolated event. Existing Augx guidance covers focused activities such as threat modeling, architecture review, secrets hygiene, vulnerability management, penetration testing, and monitoring, but does not connect them as one project-agnostic lifecycle.

## What Changes

- Add a static workflows/secure-sdlc module with risk-based guidance for requirements, design, implementation, testing, release, and operational feedback.
- Add a synthetic end-to-end example and an adaptable lifecycle record template that show how requirements, decisions, findings, evidence, and unresolved questions move between stages.
- Link to focused security workflow modules when deeper activity is warranted, without duplicating their instructions or requiring them as dependencies.
- Register the module in its manifest, inventories, catalogs, coordination records, source integration coverage, and installed-package GUI verification.
- Keep existing CLI and GUI behavior manifest-driven. Do not add scanners, runtime enforcement, approval gates, provider integrations, or module-specific GUI code.

## Capabilities

### New Capabilities

- workflows/secure-sdlc: Risk-based security lifecycle guidance with traceable requirements, design decisions, implementation practices, verification evidence, release context, and operational feedback.

### Modified Capabilities

None.

## Impact

The change adds static module content under augment-extensions/workflows/secure-sdlc, one focused CLI integration test, installed-package verifier coverage, catalog and coordination entries, and this OpenSpec change. It adds no dependency, runtime security behavior, GUI branch, or consuming-project policy.
