# Spec Delta: MATLAB in the Terminal Manager

## ADDED Requirements

### Requirement: MATLAB stays distinct from GNU Octave in the module manager

The manager SHALL find the canonical MATLAB coding-standards manifest through normal discovery, return it once for its MATLAB-specific identifiers, show its declared static assets, and support reversible linking through the existing GUI and CLI lifecycle. MATLAB searches SHALL NOT merge GNU Octave or unrelated language results into the MATLAB module. Link and unlink operations SHALL preserve unrelated project configuration.

#### Scenario: Search and browse MATLAB

- **GIVEN** the installed package includes the MATLAB manifest
- **WHEN** a user searches for `MATLAB`, `matlab-language`, `matlab-standards`, or `coding-standards/matlab` and opens the result
- **THEN** the single result is `coding-standards/matlab` with its own metadata and declared static assets
- **AND** an Octave-only query does not return MATLAB

#### Scenario: Link and unlink MATLAB without changing sibling settings

- **GIVEN** a project has existing module links and unrelated settings
- **WHEN** a user links and then unlinks `coding-standards/matlab` through the GUI or CLI
- **THEN** MATLAB is linked at most once and is removed on unlink
- **AND** all pre-existing links, pins, and settings are retained
