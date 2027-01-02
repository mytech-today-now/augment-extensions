# Proposal

## Why

Teams can receive a preferred feature request before they understand whose problem it addresses, what evidence supports it, or which constraints and uncertainties affect the decision. A reusable discovery workflow gives teams a proportionate way to examine problems and opportunities before solution design begins.

## What Changes

- Add a static `workflows/product-discovery` module with indexed guidance for framing a decision, planning evidence, recording constraints, synthesizing findings, comparing opportunities, and handing off decisions.
- Include a reusable discovery brief and evidence log plus a clearly synthetic worked example.
- Declare module files and readable assets through the existing manifest, then verify CLI and installed GUI discovery, search, browsing, linking, and unlinking.
- Update the maintained module catalogs, focused integration tests, package verification, OpenSpec specification, and coordination records.

## Capabilities

### New Capabilities

- `workflows/product-discovery`: Project-agnostic guidance for investigating user problems, opportunities, evidence, constraints, uncertainty, decisions, and handoff before solution design.

### Modified Capabilities

None. The existing terminal-manager capability already defines generic manifest-based discovery and packaged browsing for valid modules.

## Impact

The change adds static Markdown guidance under `augment-extensions/workflows/product-discovery/`, a focused CLI integration test, installed-package verification, and maintained catalog entries. It uses the current generic module system and terminal manager. No runtime dependency, product-specific GUI branch, provider, or data-collection behavior is added.
