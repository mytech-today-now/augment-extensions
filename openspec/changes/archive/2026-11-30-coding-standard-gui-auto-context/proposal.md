# Proposal

## Why

The terminal manager is manifest-driven, but its installed-package checks do not prove that every requested coding-standard module can be selected and linked through the GUI. Automatic context refresh also lacks language suffix hints for Fortran and Swift, so those linked modules can be missed when a prompt identifies code by file path.

## What Changes

- Specify and verify GUI search, selection, and linking for C++, C#, Django, Fortran, Java, Jest, Playwright, Spring, and Swift modules in a packed consumer.
- Extend automatic context relevance hints for Fortran and Swift while continuing to select only modules explicitly linked in the nearest project.
- Verify ordinary prompt selection and session recovery after context compaction for all nine module IDs.
- Add a repository skill-discovery regression check for the reported frontmatter warnings.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `terminal-manager`: require the nine requested canonical coding-standard modules to remain selectable and linkable through GUI discovery and search.
- `automatic-module-context`: cover prompt relevance and compaction recovery for the nine linked modules, including Fortran and Swift source suffixes.

## Impact

The change affects `cli/src/lib/context-refresh.ts`, `tests/automatic-module-context.test.ts`, `tests/skill-discovery.test.ts`, and `scripts/verify-gui-package.cjs`, plus the terminal manager and automatic context specifications. The GUI's existing manifest-driven discovery and project-scoped link configuration remain authoritative; no module is linked automatically.
