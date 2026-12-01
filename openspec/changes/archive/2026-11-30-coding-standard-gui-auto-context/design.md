# Design

## Context

See proposal.md for the user-facing gap. The GUI already discovers package modules from their manifests, and automatic context refresh already selects only modules linked in the nearest project. Prompt matching combines canonical IDs, module metadata, path suffixes, and rule headings, then persists selected module IDs for continuation after compaction. The current repository skill files already contain valid frontmatter; the reported warnings are not reproducible, so a regression check will guard discovery instead of changing the parser.

## Goals / Non-Goals

**Goals:**

- Preserve manifest discovery and linked-project selection as the source of truth.
- Make nested `augment.language` metadata available to relevance matching.
- Recognize Fortran and Swift source suffixes when a prompt identifies work by file path.
- Prove GUI selection and linking for all nine canonical module IDs from an installed package.
- Prove ordinary prompt selection and SessionStart recovery for each requested module.

**Non-Goals:**

- Add hard-coded module entries to the GUI or automatically link modules into projects.
- Change module manifests, prompt hooks, state format, or host integrations.
- Treat unlinked module discovery as authorization to load its rules.

## Decisions

1. **Keep module availability manifest-driven.** Extend the installed-consumer verifier with the nine canonical IDs and a GUI search-and-link flow. The existing catalog and link service already implement the desired behavior, so adding a parallel GUI registry would create drift. The alternative, hard-coded GUI choices, was rejected for the same reason.

2. **Use existing metadata and suffix relevance inputs.** Include `augment.language` in the typed metadata and term set, and map common Fortran suffixes plus `.swift` to their language terms. Framework and test-tool relevance continues to come from canonical IDs, names, tags, keywords, and descriptions. The alternative, special-case scoring for each requested module, duplicates metadata and is less maintainable.

3. **Exercise real module manifests in context tests.** Table-driven tests use the repository catalog and disposable project manifests, then send each selected session through both `UserPromptSubmit` and `SessionStart`. This checks actual metadata and rule trees while keeping link state and persisted session state isolated. The installed-package GUI test independently verifies packaged discovery, checkbox selection, and resulting links.

## Risks / Trade-offs

- [A prompt may match more than one linked module, such as Java and Spring] → Preserve the existing relevance scorer and link boundary; tests assert that the matching module is selected without requiring it to be the only matching module.
- [An installed-package check requires packing and installing the package] → Keep it in the existing disposable-consumer verifier and report it as not run if package installation or registry access is unavailable.

## Migration Plan

No user data migration is required. Existing project links remain unchanged. The added suffix and metadata terms affect only future prompt refreshes; users still control eligibility through project links. Rollback consists of reverting the implementation and its checks.
