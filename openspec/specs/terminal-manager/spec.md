# terminal-manager Specification

## Purpose

Provide canonical module discovery, scoped link management, static guidance browsing and explicit isolated decision operations through the existing terminal manager.

## Requirements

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

### Requirement: Scoped reversible module management

The manager SHALL use existing lifecycle services, preserve unrelated and pinned configuration, limit checkbox changes to displayed IDs, offer cancellation, refresh after actions, and report partial failures without terminating the menu.

#### Scenario: Filtered selection
- GIVEN Python is linked and Java is the only search result
- WHEN Java is selected
- THEN Python remains linked and Java appears linked after refresh.

### Requirement: Explicit decision operations

The manager SHALL expose setup, doctor, decide, run, resume, evaluate, examples, inventory and remove through the authoritative isolated command bridge. Setup SHALL show its concrete plan before installation. Live mode SHALL require explicit activation and a positive bounded request budget. Resume SHALL pass the exact user-supplied persisted review digest without deriving or changing it. Runtime policy, ownership, budgets, deadlines and verification SHALL remain authoritative.

#### Scenario: Browse without optional software
- WHEN guidance is browsed, searched or linked
- THEN no SDK installation, worker or provider request occurs.

#### Scenario: Failed or cancelled operation
- WHEN a subprocess fails or is cancelled
- THEN its exit status is reported, listeners are cleaned up and the menu remains recoverable without claiming success.

### Requirement: Terminal and packaged compatibility

The manager SHALL resolve project scope using the existing ancestor resolver, use structured subprocess arguments with shell disabled, preserve optional SDK/runtime isolation and provide truthful non-TTY diagnostics. Packaged consumers SHALL contain module assets and the compiled manager.

#### Scenario: Missing configuration or runtime
- WHEN configuration is malformed or optional runtime assets are unavailable
- THEN mutation fails without corrupting configuration and diagnostics identify a recoverable next step.

### Requirement: GUI can search and link the requested coding standards

The GUI SHALL expose canonical modules `coding-standards/cordova`, `coding-standards/cpp`, `coding-standards/csharp`, `coding-standards/django`, `coding-standards/fortran`, `coding-standards/java`, `coding-standards/jest`, `coding-standards/playwright`, `coding-standards/spring`, and `coding-standards/swift` for search, selection, and project linking.

#### Scenario: Search and link every requested coding standard

- **GIVEN** the installed Augx package contains all ten requested module manifests
- **WHEN** a user finds each module through GUI search and selects it for linking
- **THEN** each module is linked under its canonical ID and unrelated existing links remain intact
