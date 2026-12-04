# Design

## Context

The CLI recursively discovers module manifests, derives search fields from manifest metadata and tags, and exposes contained README, rule, and example assets through shared GUI actions. The npm package already includes the `augment-extensions/` tree, and the package verifier compares source manifests and browseable asset inventories against a fresh installed consumer. See `proposal.md` for motivation and `specs/` for the behavior contract.

## Goals / Non-Goals

**Goals:**

- Add one canonical Cordova platform module under `augment-extensions/coding-standards/cordova/`.
- Keep source files and Cordova CLI behavior unchanged, except for the new focused test and package-verifier expectations.
- Ensure package consumers can browse actual module files and manage the canonical ID without changing existing project links.
- Record source dates and version-sensitive platform snapshots while requiring consumers to inspect their own versions.

**Non-Goals:**

- Do not create a Cordova application, run native platform builds, install Cordova, add plugins, or publish a package.
- Do not add a language mapping, project-specific code, remote execution, a hard-coded GUI entry, or a new dependency.
- Do not claim that browser tests prove native plugins, simulators, devices, signing, or store submission.

## Decisions

### Use a single platform-oriented coding-standards module

Use filesystem-safe ID `coding-standards/cordova`, manifest name `cordova-standards`, display name `Apache Cordova Coding Standards`, and initial module version `1.0.0`. Search aliases live in `tags`; no JavaScript or TypeScript source suffix is declared because Cordova guidance applies to projects in multiple languages and frameworks.

### Keep the rules flat and loadable by topic

Organize seven focused Markdown rules around project configuration and CLI workflow, platform compatibility, bridge and lifecycle behavior, plugin review and permissions, WebView content trust, testing and quality, and release and signing. Keep source references in a separate `sources.md` and summarize key links and the check date in the README. Provide a validated lifecycle-state example and a platform verification matrix template; both remain static assets.

### Verify effective security behavior instead of repeating defaults

The current Cordova security and allow-list pages differ in how they describe default navigation. The module will not encode either sentence as a universal guarantee. It will describe the distinct functions of navigation, intent, network-access, and CSP controls and require inspection of the selected platform versions and generated configuration. Untrusted executable content stays outside the main plugin-enabled WebView.

### Reuse the existing GUI and package paths

Add a focused Jest integration test following the current provider-module fixture pattern. It will validate real metadata and file inventories, aliases, CLI show and validate, GUI detail and asset browsing, and link or unlink behavior with a preserved unrelated module. It will cover cancellation, declined confirmation, invalid selections, missing assets, and malformed metadata without touching the checkout's linked modules. Extend `scripts/verify-gui-package.cjs` to assert Cordova identity, counts, source/package assets, searches, validation, and installed-consumer asset reads. The existing package allowlist already includes all of `augment-extensions/`, so no package manifest change is required.

### Keep self-inclusive counts stable

Add `augment-extensions/coding-standards/cordova/** text eol=lf` to `.gitattributes`. Use the exported `calculateModuleCharacterCount` helper after content stabilizes and synchronize that exact count in `module.json`, `metadata.json`, and README text. The module manifest inventory must match every file under the module directory.

### Update the actual catalogs and capability records

Add a concise Cordova entry to the maintained root catalog and README, update `openspec/specs/coding-standards/README.md`, and regenerate `cli/MODULES.md` with the built CLI. Add the Cordova ID to the terminal-manager requirement's existing explicit coding-standard list. Keep Beads task `bd-gvb6` and `.augment/coordination.json` aligned with the final affected files.

## Risks / Trade-offs

- **Cordova and platform requirements drift** → Date all checked primary references and treat exact Android, iOS, Node, Gradle, and Xcode values as snapshots, not project defaults.
- **Allow-list and WebView defaults vary by platform release** → Avoid a blanket default claim; verify explicit configuration and runtime behavior for each targeted platform.
- **Self-inclusive counts change when the README changes** → Calculate after all module content is stable and check counts again after generated catalog work.
- **Fixture success can be mistaken for native proof** → Label all checks by the environment they exercise and leave Android, iOS, simulator, device, and store behavior unverified unless actually exercised.

## Migration Plan

No consumer migration is required. After tests and package verification pass, mark the OpenSpec tasks complete, validate and archive the change so its new capability spec and terminal-manager delta are synced, close and sync `bd-gvb6`, then follow the repository's non-force Git synchronization and push instructions. No package release or Cordova operation is part of this change.
