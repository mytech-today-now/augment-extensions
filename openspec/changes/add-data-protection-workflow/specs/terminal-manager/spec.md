## ADDED Requirements

### Requirement: Data Protection Lifecycle Workflow uses generic manifest discovery

The terminal manager SHALL discover `workflows/data-protection` from its manifest and use existing category browsing, search, details, static asset browsing, and reversible link workflows. It SHALL preserve the module's canonical identity and optional companion relationships without a data-protection-specific registry or GUI branch.

#### Scenario: Search and inspect the workflow

- **GIVEN** the Data Protection Lifecycle Workflow manifest is available
- **WHEN** a user searches its canonical ID, display name, or meaningful tags
- **THEN** `workflows/data-protection` appears exactly once with its own workflow metadata

#### Scenario: Browse declared content as static text

- **GIVEN** a user opens the workflow in the terminal GUI
- **WHEN** the user browses the README, rules, and examples
- **THEN** every declared GUI asset is displayed as text and none is executed
- **AND** unsafe or undeclared paths are not exposed

#### Scenario: Link and unlink in a consuming project

- **GIVEN** a disposable project contains unrelated module records, settings, and user files
- **WHEN** a user links and later unlinks the workflow through supported CLI or GUI flows
- **THEN** the workflow is added at most once and removed through the supported unlink action
- **AND** unrelated records, settings, and files remain unchanged

#### Scenario: Use the packaged module assets

- **GIVEN** the package contains the workflow manifest and declared documentation
- **WHEN** the installed package discovers the module and opens its assets
- **THEN** canonical metadata, search terms, validation, and every declared asset remain available to the generic manager
