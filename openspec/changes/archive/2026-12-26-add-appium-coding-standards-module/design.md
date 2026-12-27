# Design

## Context

See `proposal.md` for the reason and intended scope. Repository inspection confirms that `module-system.ts` discovers valid manifests and provides metadata search, validation, file inventories, and path containment. The terminal manager derives coding standards choices from discovered modules and reads declared assets as text. No Appium-specific discovery or GUI branch is needed. The focused package verifier does maintain explicit module ID and coding-standards inventories, which require an Appium entry.

The repository currently has no Appium module, Appium search result, Appium OpenSpec capability, or Appium Beads task. Existing Playwright and Cordova modules demonstrate that Appium should remain a separate canonical module. The active worktree contains a pre-existing edit to `ai-prompts/add-stuff-prompts.txt`, which is outside this change.

## Goals / Non-Goals

**Goals:**

- Add checked, project-agnostic Appium guidance and a safe, documented example.
- Keep canonical metadata, file inventories, sources, catalogs, and character counts synchronized.
- Prove source and packaged discovery, search, browsing, link, unlink, cancellation, and configuration preservation.
- Preserve existing generic CLI and GUI behavior.

**Non-Goals:**

- Install or run Appium, a client, driver, platform SDK, emulator, device, or provider.
- Select a universal client language, test runner, driver, version baseline, or device cloud.
- Change unrelated modules, shared discovery code, application UI, prompt artifacts, root version, or release configuration.

## Decisions

### Use the canonical manifest and existing discovery paths

Create `augment-extensions/coding-standards/appium/` with synchronized `module.json` and `metadata.json`, an exact `files` inventory, and explicit `guiAssets`. The ID is `coding-standards/appium`; the manifest name is `appium-standards`. Keep the module cross-language by omitting a single-language field. Recalculate character counts with the repository utility after all content is final.

**Alternatives considered:** A GUI registry or Appium branch would duplicate manifest discovery, introduce behavior no other module needs, and conflict with the existing terminal-manager contract. Only add production code if a focused test proves the generic path fails.

### Keep guidance driver and platform scoped

Organize rules around compatibility and setup, sessions and capabilities, locators and waits, contexts and interactions, isolation and parallel execution, and diagnostics, privacy, accessibility, performance, and CI. Use current Appium documentation, the W3C WebDriver specification, and official Android or Apple guidance. Record direct URLs and the checked date in `sources.md`. Avoid claiming behavior that depends on a particular client, driver, operating system, device, or provider.

Provide one optional Python client example with unmistakable environment placeholders and documented local prerequisites. It is static review material, not a test run or installation script. No repository check will contact a server or device.

**Alternatives considered:** Copying the Playwright module would assume browser APIs and runner choices that do not apply to native Appium sessions. Copying Cordova guidance would conflate application WebView/plugin development with external device automation.

### Prove integration with a focused contract test and package checks

Add a module integration test using a temporary project configuration and the existing injectable GUI prompt. Assert metadata, exact recursive inventory, search isolation from Playwright, CLI list/search/show/validate/link/unlink, GUI search/browse/link/unlink/cancellation, negative metadata and path cases, and preservation of sibling pins and settings. Extend `verify-gui-package.cjs` only for explicit module and coding-standards inventories and Appium asset assertions.

Add Appium to the curated root `modules.md` using its existing entry format. Generate the maintained CLI module index through `generateModulesCatalog()`. Update the coding-standards index, terminal-manager spec, and coordination manifest according to their current conventions. Do not add a dependency or production GUI implementation.

**Alternatives considered:** A real-device test would require unrequested platform provisioning and would not be deterministic in routine repository validation. Generic integration and packaged-consumer tests prove the repository contract without that external environment.

## Risks / Trade-offs

- Appium, client, and driver documentation can change independently. Record the checked date and direct links, avoid universal version claims, and require consumers to verify their own compatibility matrix.
- A client example can appear to promise broad platform behavior. Label it optional, state exact prerequisites, use only placeholders, and keep the normative rules cross-language.
- The GUI package verifier has long explicit inventories. Add the canonical ID once in each applicable list and assert the complete declared assets to prevent silent omissions.

## Migration Plan

No migration is required. Additive manifest discovery makes the module available to existing source and installed-package consumers. Linking and unlinking use the current reversible lifecycle services.
