# Proposal

## Why

The repository has general CI guidance that mentions Jenkins but no dedicated Jenkins Pipeline module. A separate, sourced module will give consuming projects reusable Jenkinsfile guidance without implying that any particular Jenkins controller, plugin set, or toolchain is installed. Repository inspection also found that the generic GUI could browse files omitted from an explicit module inventory and could expose incomplete display metadata; this change closes those generic discovery and browsing gaps with focused regression coverage.

## What Changes

- Add the canonical `coding-standards/jenkins` module with project-agnostic Pipeline rules, official documentation links, and safe static examples.
- Keep Jenkins-specific guidance separate from Groovy language rules and general CI recommendations. Do not add language-based auto-context selection.
- Keep GUI choices limited to modules with complete display metadata and limit browsing to declared files when an explicit inventory exists.
- Include the module in maintained and generated catalogs, terminal-manager inventories, installed-package checks, and deterministic source integration tests.
- Verify manifest discovery, search, static browsing, and reversible GUI link management in disposable consumers.
- Record the behavior in OpenSpec and coordination while preserving existing checkout changes.

## Capabilities

### New Capabilities
- `coding-standards/jenkins`: Project-agnostic Jenkins Pipeline and Jenkinsfile standards, including compatibility, execution, security, shared libraries, delivery, artifacts, and validation.

### Modified Capabilities
- `terminal-manager`: Include the Jenkins standards ID in the maintained coding-standards inventory and verify the generic browse, search, package, link, and unlink flow.

## Impact

Add module files under `augment-extensions/coding-standards/jenkins/`. Update the coding-standards index, terminal-manager contract, maintained module catalog, generated `cli/MODULES.md`, root module summary, and `scripts/verify-gui-package.cjs`. Add a focused Jest integration test and update coordination records. No Jenkins server, controller, plugin, credential, Augx dependency, root version, or release configuration is changed.
