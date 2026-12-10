# Proposal

## Why

The repository has general React and TypeScript guidance but no discoverable module for Next.js routing, server rendering, request boundaries, caching, and framework-specific security. A version-aware module will give Next.js projects focused guidance while leaving each consumer's router, framework, runtime, and toolchain choices authoritative.

## What Changes

- Add the canonical `coding-standards/nextjs` module with synchronized manifests, dated official references, focused rules, and safe static examples.
- Reuse manifest-driven discovery and browsing. Update the curated and generated catalogs, explicit package verifier expectations, coding-standards index, and module inventories.
- Add focused coverage for canonical and alias search, validation, static asset browsing, GUI link and unlink lifecycle, package installation, and relevant automatic-context selection.
- Recognize the exact official Next.js and React documentation hosts in the project-agnostic validator while retaining warnings for unknown and lookalike hosts.
- Do not map generic JavaScript or TypeScript file extensions to Next.js or add a module-specific GUI registry.

## Capabilities

### New Capabilities

- `coding-standards/nextjs`: Project-agnostic Next.js guidance, documented compatibility boundaries, and safe examples.

### Modified Capabilities

- `terminal-manager`: Include the new canonical coding standard in manifest-driven search, browsing, linking, and installed-package inventories.
- `automatic-module-context`: Include linked Next.js guidance when prompts explicitly identify Next.js work, without selecting it from generic `.js`, `.jsx`, `.ts`, or `.tsx` suffixes.

## Impact

Adds module assets under `augment-extensions/coding-standards/nextjs/`, focused CLI and context tests, an exact-host validator allowlist update, module catalogs and indexes, OpenSpec deltas, and Beads coordination. No runtime or development dependency, root version change, GUI registry, consumer upgrade, or package publication is required.
