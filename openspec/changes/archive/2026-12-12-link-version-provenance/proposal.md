# Proposal

## Why

`augx link --version` can currently store a version that is not present in the locally bundled module, while mirror generation still reads the bundled rules. This makes linked metadata claim provenance the command never resolved.

## What Changes

- Treat `--version` as an exact semantic version request against the locally bundled module source; do not fetch other versions.
- Reject malformed versions and valid versions that do not match the local source before changing linked configuration or mirror targets.
- Verify the locally resolved rules version before mirroring and persist only that source version.
- Keep default links, matching local-version links, pins, updates, and existing user-owned mirror content intact.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `automatic-module-context`: Define the local-source contract and pre-write rejection behavior for `link --version`.

## Impact

Changes are limited to the `augx link` option help, version validation in `cli/src/commands/link.ts`, focused link-command tests, coordination tracking, and the `automatic-module-context` spec. No dependencies or registry fetching are added.

## Related Tracking

- Beads: `bd-wemn` (Issue 03 from `ai-prompts/pre-mortem-2026-12-12-00-54-49.html`).
