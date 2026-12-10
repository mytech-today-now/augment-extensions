# Proposal

## Why

The Visual Design module can select only its three vendor systems, while the current Provider Hub stylesheet defines 41 separately selectable web-page themes. A source-grounded catalog will let callers discover and apply those themes without changing the established vendor fallback contract.

## What Changes

- Add a typed web-page theme model and read-only catalog with one entry for each source ID at Provider Hub CSS commit `d89081fd67cb13532b57981b87fd587adcd5a9dc`.
- Record exact source tokens and actionable design interpretation for palette, typography, surfaces, layout, components, focus, interaction, motion, and shared modes where supported by the CSS.
- Add case-insensitive catalog lookup with an explicit `undefined` result for unknown or malformed IDs. Catalog lookup does not fall back to a vendor style.
- Document catalog discovery, source attribution, and use. Extend tests to verify source ID coverage, entry completeness, lookup behavior, and vendor compatibility.
- Update module inventories, module version, changelog, and synchronized character counts.

## Capabilities

### New Capabilities

- `visual-design/style-catalog`: discover and select source-grounded web-page theme guidance independently from vendor styles.

### Modified Capabilities

None.

## Impact

- Visual Design module types, web-page style catalog, selector exports, examples, tests, README, manifests, changelog, and module index.
- OpenSpec capability documentation and repository coordination records.
- No new runtime dependencies and no Provider Hub application changes.
