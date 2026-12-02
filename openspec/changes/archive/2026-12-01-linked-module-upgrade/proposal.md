# Proposal

## Why

The upgrade command currently compares the module source version with its latest local version, which can report that an upgrade is unnecessary while a project manifest still selects an older version. A later write failure can also be hidden while the command reports success, leaving project state unchanged without telling the user.

## What Changes

- Make the current project's linked manifest the source of the selected version.
- Resolve canonical and unambiguous short module names to the canonical module record, and explain when a module must be linked first.
- Resolve and compatibility-check the local target before mutation while preserving dry-run and force behavior.
- Preserve unrelated module records and pin metadata, and report success only for a verified no-op or a persisted and reread target version.
- Add regression coverage for version selection, aliases, error cases, JSON/text output, dry-run, compatibility, writes, and repeat no-op behavior.

## Capabilities

### New Capabilities

- `cli-upgrade`: Defines project-linked version selection and truthful outcomes for module upgrades.

### Modified Capabilities

None.

## Impact

The change affects `cli/src/commands/upgrade.ts`, linked-module configuration access, unit and integration tests, and the OpenSpec capability inventory. It adds no dependency, remote download path, or multi-version storage model.
