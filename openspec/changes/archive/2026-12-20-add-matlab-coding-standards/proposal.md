# Proposal

## Why

The repository has general scientific and programming guidance but no dedicated MATLAB module. MATLAB release behavior, array semantics, numerical verification, toolbox boundaries, and safe file handling need language-specific guidance that remains separate from GNU Octave.

## What Changes

- Add the canonical `coding-standards/matlab` module with nine focused rules, synchronized metadata and inventories, MathWorks references, and small built-in-only `.m` examples.
- Keep the consumer's selected MATLAB release, toolboxes, platform, and deployment products authoritative. Do not imply that GNU Octave is an interchangeable implementation.
- Integrate through existing manifest discovery and GUI asset browsing, with catalog, OpenSpec, coordination, and installed-package coverage.
- Verify metadata, inventory, character count, search separation, static browsing, and reversible link lifecycle without adding a MATLAB runtime dependency.

## Capabilities

### New Capabilities

- `coding-standards/matlab`: Project-agnostic MATLAB language guidance and static examples.

### Modified Capabilities

- `terminal-manager`: The coding-standards inventory includes MATLAB and keeps MATLAB distinct from GNU Octave in search and module management.

## Impact

The module adds files under `augment-extensions/coding-standards/matlab/`. Integration updates affect both module catalogs, coding-standards and terminal-manager specifications, the focused CLI test, the installed-package verifier, and coordination tracking. Existing generic manifest discovery and GUI browsing require no MATLAB-specific code or runtime dependency.
