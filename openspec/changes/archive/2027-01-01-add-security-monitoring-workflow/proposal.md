# Proposal

## Why

Teams need a repeatable way to define security monitoring use cases, validate signal quality, route alerts, and maintain bounded response playbooks. A project-agnostic workflow can make ownership, evidence, privacy limits, uncertainty, and local approval boundaries explicit without choosing a provider or imposing organization-specific policy.

## What Changes

- Add a static `workflows/security-monitoring` module covering scope and authority, telemetry handling, detection design, validation and tuning, triage and escalation, response playbooks, and ongoing measurement.
- Include adaptable detection and response records plus a synthetic lifecycle example that does not contain operational indicators or live configuration.
- Integrate the module through its canonical manifest, source discovery and GUI tests, maintained and generated catalogs, and installed-package verification.
- Preserve generic Augx discovery and GUI behavior. Do not add a monitoring service, provider configuration, runtime action, dependency, or project-specific policy.

## Capabilities

### New Capabilities

- `workflows/security-monitoring`: Static guidance for designing, validating, operating, and maintaining security detections, alerts, and response playbooks under a consuming project's authority and policies.

### Modified Capabilities

None.

## Impact

The change adds static content under `augment-extensions/workflows/security-monitoring/` and updates relevant repository catalogs, module-scoped line endings, focused discovery and GUI tests, the installed-package verifier, OpenSpec records, Beads tracking, and the coordination manifest. It does not change CLI APIs, GUI implementation, dependencies, provider integrations, or consuming-project configuration.
