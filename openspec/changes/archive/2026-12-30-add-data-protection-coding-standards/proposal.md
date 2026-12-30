# Proposal

## Why

Data protection decisions are currently spread across language, platform, and general security guidance. A cross-language module will give developers one reviewable place to connect data purpose and sensitivity to storage, transport, key, token, retention, deletion, and logging controls without imposing a company classification policy.

## What Changes

- Add the canonical `coding-standards/data-protection` module with focused rules, source references, and synthetic review examples.
- Specify that the module is discoverable through manifest-driven CLI and GUI behavior, including category browsing, search, details, static asset viewing, linking, and unlinking.
- Verify the complete declared module inventory and lifecycle behavior from the built package consumer.
- Refresh the maintained catalogs and coordination records. Add no runtime dependency or provider integration.

## Capabilities

### New Capabilities

- `coding-standards/data-protection`: Cross-language coding guidance for data classification and handling, encryption at rest and in transit, key management, tokenization, retention and secure deletion, and logging hygiene.

### Modified Capabilities

- `terminal-manager`: The new manifest-backed coding-standards module is included in generic discovery, search, details, static browsing, reversible link management, and installed-package verification.

## Impact

The module will add static files under `augment-extensions/coding-standards/data-protection/`. Integration updates will affect focused CLI tests, the installed GUI package verifier, maintained module catalogs, the terminal-manager and coding-standards specifications, and `.augment/coordination.json`. No Augx production GUI special case or new dependency is expected unless a focused check identifies a real contract gap.
