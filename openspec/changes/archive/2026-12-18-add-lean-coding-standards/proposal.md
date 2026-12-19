# Proposal

## Why

The repository has no Lean coding-standards module, so Lean projects cannot discover a focused set of guidance and checked examples through Augx. The GUI already uses manifest discovery, but the maintained coding-standards inventory and installed-package regression checks must include the new module.

## What Changes

- Add a complete, source-grounded Lean module with synchronized metadata, focused rules, references, and a dependency-free example project pinned to a verified Lean release.
- Distinguish Lean language guidance from Mathlib-specific conventions and state that linking the module does not install or run Lean tooling.
- Update the curated and generated catalogs, coding-standards index, terminal-manager inventory, and source and installed-package regression coverage.
- Keep the existing manifest-driven CLI and GUI behavior, with no Lean-specific registry, CLI dependency, or workspace version change.

## Capabilities

### New Capabilities

- `coding-standards/lean`: Version-aware Lean guidance and complete, reproducible examples for software and formal mathematics projects.

### Modified Capabilities

- `terminal-manager`: The explicit coding-standards inventory includes Lean and verifies its independent search, browsing, and link lifecycle in an installed package.

## Impact

Adds module assets, catalog entries, OpenSpec records, and focused source and package tests. The module uses generic manifest discovery and adds no dependency to the Augx CLI.
