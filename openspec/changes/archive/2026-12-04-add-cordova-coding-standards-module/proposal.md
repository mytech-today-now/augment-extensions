# Proposal

## Why

The repository has no focused Apache Cordova guidance, leaving agents to combine generic web advice with platform-specific assumptions that may not match a consuming project's Cordova, plugin, Android, or iOS versions. A standalone module can document the WebView/native bridge, project workflow, trust boundaries, platform testing, and delivery requirements while keeping the user's actual platform matrix authoritative.

## What Changes

- Add `coding-standards/cordova` with synchronized manifests, versioned rules, a README, changelog, primary-source references, and small static examples.
- Document Cordova CLI 12+ platform pinning, the Cordova CLI 13 `serve` removal, and current Android/iOS platform requirements as dated examples, not assumed project baselines.
- Add focused integration coverage for discovery, aliases, metadata, assets, GUI link lifecycle, cancellations, invalid inputs, and preserved project configuration.
- Extend the installed GUI package verifier for Cordova, update maintained catalogs and the coding-standards index, and keep generated counts stable with LF files.
- Extend the terminal-manager specification's explicit coding-standards list to include Cordova. Reuse manifest discovery and existing GUI behavior without a hard-coded entry or package dependency change.

## Capabilities

### New Capabilities

- `coding-standards/cordova`: Project-agnostic Apache Cordova standards covering project configuration, platform compatibility, bridge and lifecycle behavior, plugins, web content trust, testing, accessibility, diagnostics, release configuration, and signing.

### Modified Capabilities

- `terminal-manager`: Include the Cordova module in the explicit set of coding standards that must be discoverable and manageable through the GUI.

## Impact

The Cordova module, CLI integration test, installed package verifier, maintained README and catalogs, `.gitattributes`, coding-standards OpenSpec index, terminal-manager specification, coordination manifest, Beads task, and OpenSpec records are affected. Existing manifest discovery, case-insensitive metadata search, asset containment, module management, and npm package inclusion are reused. No Cordova install, native app build, new dependency, repository version change, or package publication is needed.
