## ADDED Requirements

### Requirement: Privacy engineering domain rules use generic module management

The terminal manager SHALL discover `domain-rules/data-protection` from its manifest and use the existing CLI and GUI search, details, static asset browsing, link, and unlink behavior without a data-protection-specific registry or provider connection. It SHALL preserve the distinct identity of `coding-standards/data-protection` and unrelated consumer state.

#### Scenario: Search distinguishes privacy engineering from coding standards

- **GIVEN** both data-protection manifests are available with their own metadata
- **WHEN** a user searches for `domain-rules/data-protection` or a privacy-specific term and selects the domain-rules result
- **THEN** the domain-rules canonical ID appears exactly once with its own metadata
- **AND** the coding-standards counterpart remains a distinct module

#### Scenario: Browse declared module assets as static text

- **GIVEN** a user opens the domain-rules module details through `augx gui`
- **WHEN** the user browses the README, rules, sources, or examples
- **THEN** each declared GUI asset is displayed as text without execution
- **AND** `module.json` and undeclared files are not exposed as guidance assets

#### Scenario: Link and unlink without changing unrelated state

- **GIVEN** a disposable consumer project has an unrelated module, version pin, and custom settings
- **WHEN** a user cancels a link, links the domain-rules module more than once, and then unlinks it through the generic GUI flow
- **THEN** cancellation makes no configuration change and repeated linking creates no duplicate module
- **AND** unlinking removes only `domain-rules/data-protection` and preserves unrelated records and settings

#### Scenario: Verify installed module assets

- **GIVEN** the installed package contains the domain-rules manifest and declared inventory
- **WHEN** the installed-package verifier discovers the module and browses its declared assets
- **THEN** the canonical ID, metadata, README, rules, sources, and examples remain available through the generic manager
