# Proposal

## Why

Augx has SEO guidance embedded in a legacy combined marketing and sales module, including recommendations that should not be treated as current search policy. A dedicated, source-backed SEO module will give teams a clear place to find practical guidance without implying guaranteed rankings, indexing, traffic, or search-result features.

## What Changes

- Add `domain-rules/seo` with versioned metadata, focused rules, practical static examples, and dated links to authoritative search documentation.
- Cover content usefulness, search intent, crawl and index controls, canonicalization, redirects and status codes, structured data, rendering, user experience, and evidence-based measurement.
- Make the module discoverable through existing CLI and manifest-driven GUI flows, with packaged-consumer coverage for search, details, assets, linking, and unlinking.
- Add the module to maintained documentation and catalogs, and keep the generated catalog synchronized.
- Preserve the existing combined SEO, sales, and marketing module and the existing generic GUI implementation.

## Capabilities

### New Capabilities

- `domain-rules/seo`: Project-agnostic guidance for improving search discoverability and reviewing SEO changes against the consuming project's platforms and current authoritative documentation.

### Modified Capabilities

- `terminal-manager`: Specify and verify the canonical manifest-driven GUI flow for browsing, searching, inspecting, linking, and unlinking the packaged SEO module.

## Impact

- New module files under `augment-extensions/domain-rules/seo/`.
- Root documentation, curated `modules.md`, generated `cli/MODULES.md`, module-scoped LF attributes, and the installed-package GUI verifier.
- New SEO and terminal-manager OpenSpec deltas, with the corresponding coordination-manifest and Beads links.
- No new runtime GUI branch, dependency, public API, or root package version change.
