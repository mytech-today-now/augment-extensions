# Tasks

## 1. Keep the GUI inventory complete

- [x] 1.1 Replace the module-specific npm allowlist with the complete extension tree and keep the GUI inventory equal to manifest discovery; verify the focused GUI tests include a previously filtered supported type.
- [x] 1.2 Extend package verification to compare all source manifest IDs with the installed manager's discovered and displayed IDs; verify the installed package contains all current modules.

## 2. Keep the displayed version aligned

- [x] 2.1 Extend installed-package verification to compare root `VERSION`, `package.json`, and both root lockfile version values, then verify `augx version`, `augx --version`, and the GUI header agree.
- [x] 2.2 Add a package verification command to the distribution gate; verify `pnpm run verify:dist` passes on the synchronized package.

## 3. Validate and record the change

- [x] 3.1 Run strict OpenSpec validation, the focused GUI tests, the version sync dry run, and the distribution verification; normalize the existing `augment-config` Purpose heading without changing its requirements, then record results in Beads and coordination metadata.

## Workflow follow-up

- Archive the change after implementation and validation pass, then validate the archived change.
