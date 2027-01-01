# Proposal

## Why

Teams need a repeatable way to interpret line, branch, and mutation measurements and set gates that match their code, risk, and evidence. Without clear scope, denominator, failure, and exception rules, a coverage percentage can change without improving confidence in tested behavior.

## What Changes

- Add an optional, static `workflows/coverage-enforcement` module for measuring and reporting coverage, choosing project-owned thresholds, enforcing them in the consuming project's existing verification process, and reviewing changes or exceptions.
- Include concrete safeguards against denominator changes, weak assertions, hidden exclusions, edited reports, and unsupported release claims.
- Add focused source and packaged-consumer coverage for generic CLI and GUI discovery, asset browsing, and linking behavior.
- Update maintained and generated catalogs and repository coordination records through existing mechanisms.
- Keep the change independent of any coverage runner, CI service, Augx command, GUI policy branch, dependency, or runtime enforcement service.

## Capabilities

### New Capabilities

- `workflows/coverage-enforcement`: Static guidance for measuring, setting, enforcing, and reporting meaningful line, branch, and mutation coverage policies in consuming projects.

### Modified Capabilities

None.

## Impact

The change adds files under `augment-extensions/workflows/coverage-enforcement/` and updates the root module inventory, generated CLI catalog, focused module tests, packaged GUI verifier, OpenSpec records, Beads task, and coordination manifest. It uses existing manifest-driven discovery and packaging. It does not change CLI APIs, GUI behavior, dependencies, or a consuming project's CI configuration.
