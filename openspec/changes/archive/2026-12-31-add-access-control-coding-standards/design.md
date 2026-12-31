# Design

## Context

The repository already discovers modules from `module.json`. The GUI filters canonical module metadata, searches it, reads declared static assets through contained-path checks, and links the selected module through the shared link command. Existing coding standards establish the local module layout, manifest inventory, character count, README, metadata, changelog, source list, and GUI asset conventions. See [proposal.md](proposal.md) and [the capability spec](specs/coding-standards/access-control/spec.md).

## Goals / Non-Goals

**Goals:**

- Add one cohesive cross-language module with concise rules organized around decision inputs, policy models, enforcement, operations, and review.
- Use neutral pseudocode and synthetic examples to teach decisions without implying a framework or provider is present.
- Make every intended distributable file explicit in the manifest and expose only static Markdown for GUI browsing.
- Prove generic discovery, search, detail, asset browsing, and linking through the current CLI and installed package verifier.

**Non-Goals:**

- Add authorization logic, a policy service, policy parser, identity integration, or authorization-specific command to Augx.
- Modify the broad `domain-rules/security` module or the separate `ai-prompts/access-control.md` prompt artifact.
- Add framework adapters or claim production readiness for the illustrative pseudocode.

## Decisions

### Keep authorization guidance in a standalone coding standards module

Create `augment-extensions/coding-standards/access-control/` at version `1.0.0`. The directory contains `module.json`, `metadata.json`, `VERSION`, `CHANGELOG.md`, a navigable README, numbered rules, an examples index and review examples, and `sources.md`. The broad security module remains the entry point for general OWASP and secure-coding topics. This module owns the deeper authorization lifecycle and resource-scope guidance, and links to the broad module where useful.

Alternative considered: add more access-control detail to the domain security rules. That would blur the reusable coding-standard boundary and leave consumers without a focused authorization module.

### Use the generic manifest and GUI asset contract

List every module file in `files`. List browseable Markdown in `guiAssets`, excluding manifests, machine metadata, and `VERSION`. Use existing `discoverModules`, search, contained asset loading, and link commands. Add no GUI registry or module-name branch unless a focused test proves a generic contract gap.

Alternative considered: add a GUI-specific entry. The current implementation already reads module identity and asset inventory from the manifest, so a special case would duplicate the registry.

### Keep examples safe and explicit

Use fictional identities and resource names. Label pseudocode directly before each block, identify trusted versus client-controlled inputs, and show both permit and deny outcomes. Include a review worksheet and a test matrix spanning object, tenant, role, relationship, policy failure, and revocation changes. Do not include tokens, real organization policy, framework APIs, or runnable claims that have not been tested on a named platform.

### Verify the module and each integration layer separately

Add an integration test following the current module lifecycle tests. Assert manifest completeness and containment, character-count agreement, search and CLI display, every declared asset, GUI browsing and linking, and preservation of unrelated consumer configuration. Extend the explicit expected-module assertions in `scripts/verify-gui-package.cjs`. Generate `cli/MODULES.md` with the catalog command and update maintained repository listings and the coordination manifest.

## Risks / Trade-offs

- **Risk:** a long rule set may be hard to navigate. **Mitigation:** use a short index, one concern per rule, and a few focused examples.
- **Risk:** model-specific advice may be mistaken for universal requirements. **Mitigation:** describe trade-offs and boundaries, label examples, cite sources with scope, and keep the consumer's approved policy authoritative.
- **Risk:** GUI or package validation could read undeclared files. **Mitigation:** declare exact inventories and test missing, unsafe, and undeclared asset paths through existing validators.

## Migration Plan

No consumer migration is required. Consumers may link `coding-standards/access-control`; existing modules and CLI behavior remain unchanged. If the module guidance needs to be rolled back, remove the module catalog entry and module files together, then regenerate the catalog and package verifier expectations.
