# Proposal

## Why

The terminal manager discovers modules from manifests, but the npm package keeps a separate hand-maintained list of module directories. A new module can therefore appear in the checkout and remain missing from installed Augx. The manager already shares its version source with the CLI, but the distribution checks do not verify that the package, root version metadata, CLI output, and manager header remain aligned.

## What Changes

- Package the complete `augment-extensions/` tree so new module categories and their assets do not require another allowlist edit.
- Let the terminal manager display every valid discovered module type.
- Verify that a packed installation discovers the same module manifest inventory as the source tree.
- Verify that the root `VERSION`, package metadata, lockfile version fields, CLI version commands, and manager header agree.
- Run the package verification from the distribution verification command.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `terminal-manager`: expose the complete discovered module inventory in source and installed packages.
- `cli-version`: verify the manager and CLI display the synchronized application version in the installed package.

## Impact

Affected areas are the npm `files` list, terminal manager module filtering, package verification script and command, and the existing `terminal-manager` and `cli-version` specifications. No new dependency is required, and the application version is not being bumped.
