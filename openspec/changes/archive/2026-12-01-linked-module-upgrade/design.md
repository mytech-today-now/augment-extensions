# Design

## Context

`upgradeCommand` currently reads the module `VERSION` file as the selected version, even though that file describes the local source. The project manifest is resolved by `getExtensionsConfigPath` and parsed by `loadExtensionsConfig`; the current resolver supports only one local module version. `writeExtensionsConfig` writes the full manifest, so the command must retain the loaded root object and all unrelated record fields.

## Goals / Non-Goals

**Goals:**

- Resolve one requested module and one corresponding linked record before reading the local target.
- Compare the linked record's valid semantic version with a locally resolvable target.
- Make compatibility, dry-run, JSON, force, and text results reflect the operation that occurred.
- Verify persisted state before success and recover the original manifest bytes when a failed write changed the file.

**Non-Goals:**

- Download versions or add multi-version storage.
- Change link, pin, or update command policy.
- Rewrite a linked record's canonical name or alter its pin metadata.

## Decisions

1. **Resolve the project manifest before comparing versions.** Call `getExtensionsConfigPath` and `loadExtensionsConfig` at command entry. Resolve an exact canonical module ID first; otherwise resolve a short alias only when it identifies one discovered module. Resolve linked record names through the same registry, and fail if the requested module has zero or multiple matching records. Missing or unlinked state directs the user to `augx link <canonical-module-id>`.

2. **Use the manifest version and the local resolver's target.** Validate the linked version as semantic version data. Load `latest` through `ModuleLoader` and compare its resolved version with the linked version. If the linked version is newer, report that relationship without downgrading. Compatibility checks use the resolved target path. `--force` retains its documented compatibility override but cannot bypass an unavailable target or a failed write.

3. **Treat no-op, preview, and applied outcomes separately.** Equal versions return a proven no-op without writing. Dry-run reports current and target versions without mutation. A real upgrade changes only the matched record's version and `upgradedAt`, retaining pin fields and all other manifest content. JSON reports whether the result is a preview, a no-op, or a verified persisted update.

4. **Verify and recover persistence.** Keep the original manifest text before writing. After writing, reload the manifest and resolve the canonical linked record again; success requires its version to equal the target. If the write throws or readback fails, first verify whether the original bytes and selected version remain; if not, attempt to restore the original bytes and verify the prior selection. Report the exact unchanged-version message only when the prior selection is confirmed. If restoration cannot be verified, return nonzero with a recovery error and the current/target context.

## Risks / Trade-offs

- A process or filesystem failure can also prevent rollback → report nonzero and state that restoration could not be verified instead of claiming success.
- Legacy manifests may store short aliases → resolve them only when unique, and stop on duplicate records or ambiguous aliases rather than selecting the first match.
- The current storage model has only one local version → target resolution remains local and does not imply that an old selected version can be loaded.

## Migration Plan

No data migration is required. The manifest schema remains unchanged. Tests use temporary project fixtures; each upgrade case snapshots the original manifest and verifies either an unchanged no-op/preview or a verified target/rollback. Users can restore an earlier selected version through the existing version pin workflow if needed.
