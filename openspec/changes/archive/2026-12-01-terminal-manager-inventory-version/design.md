# Design

## Context

See proposal.md for the motivation. `discoverModules()` already scans the module tree recursively, and the CLI and terminal manager already use one package-version utility. The package manifest limits published module paths to a manually maintained set, and the manager applies an additional type filter. The existing GUI package verifier has a useful installed-consumer harness but checks only a fixed subset of modules.

## Goals / Non-Goals

**Goals:**

- Keep the packaged module tree aligned with the source tree as module categories are added.
- Make the GUI module list equal to manifest discovery, regardless of supported module type.
- Make distribution verification check the full module inventory and the app version sources and outputs.

**Non-Goals:**

- Add a second runtime module registry or change canonical IDs.
- Change how projects link or pin modules.
- Change the current application version or module versions.
- Replace the terminal interface or make the GUI install software.

## Decisions

### Package the extension tree as one unit

Replace the per-category npm `files` entries with the `augment-extensions/` directory. Module discovery is already manifest-based, so the package boundary should include that same source tree rather than maintain a second list of module categories. This also includes shared workflow assets such as the Beads MCP template. npm continues to apply its normal exclusions for dependency and version-control directories.

An automatically generated allowlist was considered, but it would still add a separate inventory generation step and ordering dependency. Including the source tree is simpler and keeps current and future module paths together.

### Let manifest discovery define the GUI inventory

Keep the exported `filterModulesForGui` helper for compatibility, but have it preserve all discovered modules. The package verifier will compare the helper's output from the installed package to module manifest paths found in the source tree. Collections continue to use their separate validity filter.

### Verify the installed package and version together

Extend `scripts/verify-gui-package.cjs` to create a disposable npm tarball when called without one, then use its existing installed-consumer flow. At verification time, compare every source manifest ID to the installed manager's visible discovery set. Compare root `VERSION`, `package.json`, and both root lockfile version values, then confirm `augx version`, `augx --version`, and the GUI header report the installed package version.

The app version utility will remain package-based because `package.json` is the installed application's metadata and is already shared by the CLI and manager. The packaging gate will ensure that metadata matches the authoritative workspace `VERSION` before the package is accepted.

Add `verify:gui-package` and run it from `verify:dist` so this installed-package contract is part of the repository's distribution check.

## Risks / Trade-offs

- Including the full extension tree can increase package size as content grows. The current tree is about 6.3 MB, and the full inventory is the intended product content.
- Installed-consumer verification installs the tarball and dependencies, so it is slower and can be blocked by registry availability. It is a distribution gate and will report setup failure separately from an inventory assertion.
- Source manifests that are malformed or cannot be loaded will fail the inventory comparison, exposing the invalid module before packaging.

## Migration Plan

No project configuration migration is needed. After implementation, run the focused manager tests, `pnpm run version:sync:dry-run`, and `pnpm run verify:dist`. If the distribution gate exposes an inventory or version mismatch, fix the source metadata or packaging path before publishing. Rollback is a source revert; no user project data is changed.
