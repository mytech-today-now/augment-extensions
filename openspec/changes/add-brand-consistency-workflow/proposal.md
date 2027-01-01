# Proposal

## Why

Projects need a repeatable way to apply and review their own brand rules across interface and content work, including AI-assisted work. Existing design and marketing modules cover related disciplines, but teams still need one project-agnostic workflow that identifies authoritative sources, handles uncertainty, records decisions, and preserves required human approval.

## What Changes

- Add the static `workflows/brand-consistency` module with focused rules for authority, voice and tone, visual identity, AI-assisted work, review records, and maintenance.
- Include adaptable fictional examples that use placeholders and do not establish policy for an adopting project.
- Integrate the module through the existing manifest-driven CLI and GUI, package verifier, and maintained catalogs without a brand-specific runtime path.
- Add focused regression coverage and a canonical OpenSpec capability.

## Capabilities

### New Capabilities

- `workflows/brand-consistency`: project-agnostic guidance for locating and applying an adopting project's brand rules, reviewing human-created and AI-generated work, and recording decisions and unresolved conflicts.

### Modified Capabilities

None.

## Impact

The change adds module documentation, metadata, examples, an integration test, an installed-package verifier entry, and maintained documentation and catalog entries. It uses existing `augx` module discovery and GUI behavior. It adds no runtime enforcement, dependency, special-case menu, or brand policy for this repository.
