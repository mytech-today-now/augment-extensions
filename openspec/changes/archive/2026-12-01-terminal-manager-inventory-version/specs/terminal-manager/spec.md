# Spec Delta

## MODIFIED Requirements

### Requirement: Canonical module browsing and search
The terminal manager SHALL discover every valid module manifest in the installed module tree regardless of supported type, retain canonical IDs, show real metadata and linked versions, and search IDs, manifest/display names, descriptions and actual tags case-insensitively. It SHALL provide static access to canonical guidance, templates and examples without executing module content. Collection filtering SHALL retain only collections whose modules are available.

#### Scenario: Future module becomes available
- **GIVEN** a valid module manifest is added under a supported module tree, including a module type that was previously hidden
- **WHEN** the terminal manager discovers modules
- **THEN** the module is available for browsing, search and scoped linking without a registry edit

#### Scenario: Installed package preserves the source inventory
- **GIVEN** a package is built from a source tree containing valid module manifests
- **WHEN** the installed-package verification compares module discovery
- **THEN** every source manifest is discoverable in the installed manager under the same canonical ID

#### Scenario: Provider alias remains searchable
- **WHEN** a user searches Jev
- **THEN** the provider tag finds `workflows/decision-layer`
