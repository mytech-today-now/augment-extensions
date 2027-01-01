# Proposal

## Why

Agents need a focused, framework-neutral way to turn a reusable component request into a contract that another engineer can implement without guessing. Existing design-system, interaction, responsive, visual, and information-architecture workflows cover adjacent concerns, but none owns the component-level API, variant, state, and handoff record.

## What Changes

- Add a static `workflows/component-design` module with rules for responsibilities and boundaries, public APIs and variants, applicable states, accessible interaction, and implementation handoff.
- Include a reusable framework-neutral component specification template and a clearly illustrative worked example.
- Make the module discoverable, searchable, browseable, and linkable through the existing manifest-driven Augx behavior.
- Update the maintained catalog, generated CLI catalog, module counts, coordination records, and installed-package verification where current conventions require them.
- Add focused source and packaged-consumer regression coverage without introducing framework-specific GUI logic or a component runtime.

## Capabilities

### New Capabilities

- `workflows/component-design`: Static, project-agnostic guidance for defining reusable component contracts and implementation handoff.

### Modified Capabilities

None.

## Impact

The change adds Markdown guidance and a module manifest under `augment-extensions/workflows/component-design/`, focused integration coverage, and relevant catalog, OpenSpec, coordination, and package-verifier entries. Generic CLI and GUI discovery already use module manifests and `guiAssets`; no production GUI change or dependency is expected. The consuming project remains responsible for its component framework, design system, accessibility policy, product decisions, and implementation.
