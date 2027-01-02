## ADDED Requirements

### Requirement: Data-protection lifecycle workflow uses generic module management

The terminal manager SHALL discover `workflows/data-protection` from its manifest and use the existing CLI and GUI search, details, static asset browsing, link, and unlink behavior without a data-protection-specific registry or provider connection. It SHALL preserve the distinct identities of `coding-standards/data-protection`, `domain-rules/data-protection`, and unrelated consumer state.

#### Scenario: Search distinguishes the lifecycle workflow

- **GIVEN** the coding standards, domain rules, and workflow manifests are available with their own metadata
- **WHEN** a user searches for `workflows/data-protection` or a workflow-specific term
- **THEN** the lifecycle workflow appears exactly once with its own metadata
- **AND** the coding standards and domain rules remain distinct modules

#### Scenario: Browse declared workflow assets as static text

- **GIVEN** a user opens the workflow details through `augx gui`
- **WHEN** the user browses its README, rules, or examples
- **THEN** every declared GUI asset is displayed as text without execution
- **AND** the manifest, undeclared files, missing files, and paths outside the module are not exposed as guidance assets

#### Scenario: Link and unlink through generic management

- **GIVEN** a disposable consumer project has an unrelated module, version pin, and custom settings
- **WHEN** a user cancels a link, links the workflow through the GUI or CLI, and then unlinks it
- **THEN** cancellation makes no configuration change and linking does not duplicate the workflow
- **AND** unlinking removes only `workflows/data-protection` and preserves unrelated records and settings

#### Scenario: Installed package preserves workflow assets

- **GIVEN** the package is built from a source tree containing the workflow manifest and inventory
- **WHEN** the installed-package verifier discovers and browses the workflow
- **THEN** its canonical ID, metadata, README, rules, and examples remain available through the generic manager
