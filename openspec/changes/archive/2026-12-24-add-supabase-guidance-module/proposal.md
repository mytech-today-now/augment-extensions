# Proposal

## Why

Augment Extensions has PostgreSQL and general database modules, but no focused guidance for Supabase's managed platform services and their shared security boundaries. A canonical Supabase module will let agents apply current, project-agnostic guidance without conflating platform behavior with PostgreSQL behavior or connecting to a project.

## What Changes

- Add a versioned `domain-rules/supabase` module with dated official references, actionable rules, and static examples.
- Add the module to maintained and generated catalogs, package inventories, validation tests, and the installed GUI consumer verifier.
- Specify and verify manifest-driven discovery, static browsing, and generic GUI link/unlink behavior while preserving unrelated configuration.
- Keep Augx GUI implementation and root package version unchanged unless a focused regression proves the generic flow is insufficient.

## Capabilities

### New Capabilities

- `domain-rules/supabase`: Project-agnostic Supabase platform and security guidance.

### Modified Capabilities

- `terminal-manager`: Require canonical Supabase discovery and safe generic GUI browsing and management.

## Impact

The change adds static module files and updates repository documentation, catalogs, OpenSpec requirements, module integration tests, and the packaged-consumer verifier. It adds no dependency and makes no Supabase provider request or database change.
