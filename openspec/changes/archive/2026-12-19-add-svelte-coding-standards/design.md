# Design

## Module identity and scope

- Canonical location: augment-extensions/coding-standards/svelte
- Canonical ID: coding-standards/svelte
- Display name: Svelte Coding Standards
- Module version: 1.0.0
- Framework metadata: svelte
- No consumer version, application framework, library, bundler, or test runner is required.

The examples target Svelte 5 syntax for runes, typed props, snippets, and current event attributes. The rules explain how maintained Svelte 4 code and Svelte 5 legacy-mode components differ without treating those forms as runes.

## Existing integration paths

The CLI discovers nested modules from module.json and searches manifest names, descriptions, canonical IDs, and tags. The terminal GUI already provides category browsing, module details, static asset reads, and link management. The demonstrated asset gap is that getGuiModuleAssets does not expose opt-in root documentation. Add a validated manifest guiAssets list for additional static assets, keep the existing defaults unchanged, and exercise Svelte's sources.md through source and installed-package tests.

The installed package verifier maintains explicit module and coding-standard inventories. Extend those inventories and verify the Svelte module from the packed package root, including its exact declared files and GUI behavior.

## Safety and compatibility choices

- Keep Svelte core separate from SvelteKit routing, server data APIs, adapters, and deployment.
- Preserve the GUI's existing default asset set and allow modules to opt in to additional contained files through their manifest.
- Use ordinary text output and safe URL guidance. Explain the security implications of raw HTML.
- Keep sample network behavior local and deterministic; do not call a service.
- Do not install Svelte in Augx or claim that static examples compile.
- Keep all new module files LF and preserve concurrent Flutter work in shared files.

## Verification boundaries

Source tests verify module validation, discovery, metadata search, GUI browse behavior, and project link preservation. The package verifier validates the same flows through the installed npm package. Neither boundary proves a manual interactive terminal session, consumer Svelte compilation, assistive-technology testing, or production SvelteKit behavior.
