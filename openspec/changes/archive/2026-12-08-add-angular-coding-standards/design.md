# Design

## Context and current behavior

Augx discovers modules recursively from `module.json`. Search uses canonical IDs, manifest names, display names, descriptions, types, and tags. The terminal manager lists manifest-discovered modules, browses their static files, and persists links through the existing project configuration path. The npm package includes the complete `augment-extensions/` tree.

## Decisions

- Use the canonical ID `coding-standards/angular`, with the manifest name `angular-standards`. Angular is a framework built on TypeScript, so metadata identifies it as a framework and does not classify it as a programming language.
- Keep general TypeScript semantics in the existing TypeScript module. This module covers Angular application boundaries and links to that module for general language advice.
- Check the official Angular release and compatibility references on 2026-12-08. The documentation lists Angular 22 as active and Angular 21 as LTS. Target the currently supported 21.x and 22.x lines; examples use APIs available in Angular 21. Mention Angular 22 Signal Forms only as a version-specific option.
- Use the existing manifest discovery, search, detail, asset browsing, linking, and unlinking paths. No Angular-specific CLI logic or extension mapping is needed because Angular source and templates use the existing TypeScript and HTML routes.
- Keep examples static and dependency-free to browse. They do not form a standalone application, run during linking, install tools, or contact a provider.
- Validate optional `module.json.files` declarations in `validateModuleStructure`. Existing repository manifests with explicit lists have complete inventories, so the check makes the declared contract observable without changing discovery semantics.

## Verification approach

Add behavior tests for metadata and file inventory, canonical discovery and search, details and static asset browsing, temporary-project GUI link and unlink persistence, and TypeScript/React regressions. Extend the installed-package verifier to search and browse Angular and exercise link/unlink against temporary project state. Run module validation, focused Jest tests, catalog freshness, OpenSpec validation, the GUI package verifier, and the relevant build and lint checks. Attempt an interactive terminal GUI run separately and report it independently from automated tests.
