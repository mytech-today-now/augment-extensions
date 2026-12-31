# Proposal

## Why

Teams need a repeatable way to plan migrations without treating a framework, runtime, data store, or AI coding tool as interchangeable with its successor. Static, project-agnostic guidance can help agents collect compatibility evidence, choose a proportionate strategy, and keep rollback, recovery, and owner decisions explicit.

## What Changes

- Add `workflows/migration`, a static module covering framework changes, language and runtime upgrades, and AI coding-tool migrations.
- Include synthetic Cursor-to-Claude-Code and Next.js Pages-Router-to-App-Router examples, with version-sensitive claims tied to official references and explicit verification steps.
- Integrate the module through its manifest, curated and generated catalogs, OpenSpec and coordination records, source tests, and packaged GUI verification.
- Extend the project-agnostic validator's exact documentation-host allowlist for the two cited official sources while retaining warnings for unknown and lookalike hosts.
- Preserve existing WordPress, database, and other domain-specific migration guidance. Do not add migration execution, installers, project mutations, provider setup, dependencies, or GUI-specific runtime branches.

## Capabilities

### New Capabilities

- `workflows/migration`: Reusable migration planning, compatibility assessment, staged validation, cutover, recovery, and cleanup guidance exposed as static Augx module assets.

### Modified Capabilities

None. Existing terminal-manager behavior already supports manifest-driven workflow discovery, browsing, and reversible linking.

## Impact

Adds files under `augment-extensions/workflows/migration/`, a focused CLI integration test, a narrow update to the project-agnostic validator and its tests, package-verifier coverage, a curated catalog entry, a generated CLI catalog update, the root README workflow count, and OpenSpec, Beads, and coordination records. The validator recognizes only the exact official hosts `cursor.com` and `code.claude.com`; this does not change GUI behavior, the public command contract, package dependencies, or the root package version.
