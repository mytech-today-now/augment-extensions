# Proposal

## Why

R users need discoverable, accurate guidance that covers the language itself and distinguishes base R from optional ecosystems. A complete module should be available through the existing CLI and terminal GUI so users can inspect, link, and remove it using established workflows.

## What Changes

- Add `coding-standards/r` with synchronized metadata, focused rules, authoritative sources, and safe base R examples.
- Extend project-agnostic source scanning and existing language detection for R files where those paths currently lack support.
- Add positive, negative, edge, and lifecycle tests for discovery, static GUI browsing, linking, and packaging.
- Update maintained and generated catalogs, package inventories, README module inventory, coding-standards index, terminal-manager specification, and coordination records.
- Save the refined implementation prompt in `ai-prompts/R.md`.

## Capabilities

### New Capabilities

- `coding-standards/r`: Project-agnostic R language standards, examples, compatibility notes, and verified module assets.

### Modified Capabilities

- `terminal-manager`: Include R in the canonical coding-standard browse, search, and linking inventory while preserving manifest-driven discovery and safe static browsing.
- `automatic-module-context`: Recognize R source extensions for existing language-based context selection.

## Impact

Adds the R module and its integration tests, R extension mappings, an installed-package verifier entry, the refined prompt, updated catalogs and README inventory, OpenSpec requirements, and coordination/Beads references. No runtime dependency, package version change, R installation, or provider operation is required.
