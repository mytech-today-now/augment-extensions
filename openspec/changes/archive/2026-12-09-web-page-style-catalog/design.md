# Design

## Context

The current module uses `DomainStyle` for broad domain references and a separate `VendorStyle` registry for Google, Microsoft, and Amazon. The Provider Hub reference is a CSS snapshot with exact theme token values and theme-specific component rules. See `proposal.md` for the motivation and `specs/visual-design/style-catalog/spec.md` for the behavior contract.

## Goals / Non-Goals

**Goals:**
- Add an independently discoverable API for the 41 pinned source IDs.
- Keep source values distinguishable from authored design interpretation.
- Preserve the current vendor registry and all vendor selection outcomes.

**Non-Goals:**
- Copy or execute Provider Hub CSS, selectors, or markup.
- Add a live dependency on the Provider Hub repository.
- Claim measured accessibility or browser behavior from static CSS.

## Decisions

1. **Add a focused `WebPageStyle` type instead of overloading `DomainStyle`.** `DomainStyle` requires broader color, typography, layout, and examples fields but has no direct place for CSS token provenance, surface detail, component states, focus, and mode guidance. A focused model keeps those fields explicit without changing vendor types.
2. **Keep the catalog separate from `VENDOR_STYLES`.** Export a stable read-only list and lookup/selection functions from a catalog module. Normalize lookup by lowercasing string IDs, return `undefined` for invalid or unknown input, and do not use vendor fallback.
3. **Store concise source tokens plus original interpretation.** Record exact palette and shape/elevation values supported by the pinned CSS. Add style-specific actionable guidance for texture, composition, components, and states. Shared mode guidance will describe source-wide behavior once, and theme-specific overrides take precedence.
4. **Make source maintenance explicit.** Pin the CSS commit in the catalog, README, and test inventory. A source update requires reconciling the ID set, revising entries, and updating the expected inventory.
5. **Use existing module surfaces.** List the catalog under `contents.domains.web-page-styles`, retain the three files under `contents.vendors.web-page-styles`, add a matching sidecar inventory, and document the public API in the README and an example.

## Risks / Trade-offs

- **[Risk] The upstream stylesheet changes after this snapshot.** The catalog records its commit and the one-to-one test uses that pinned ID set; a future refresh must update both deliberately.
- **[Risk] Static palette values may not meet a product contrast target in every state.** Treat values as source tokens and require rendered pair measurement before making accessibility claims.
- **[Trade-off] A single catalog module is less granular than 41 separate files.** Stable IDs, per-entry guidance, typed listing, module inventory, and the example keep each style independently discoverable without repetitive file scaffolding.

## Migration Plan

No data migration is required. Publish this backward-compatible module feature as version 1.1.0. Existing vendor consumers keep their imports and fallback behavior. Reverting the module feature removes the catalog exports, entries, documentation, and matching manifest inventory.
