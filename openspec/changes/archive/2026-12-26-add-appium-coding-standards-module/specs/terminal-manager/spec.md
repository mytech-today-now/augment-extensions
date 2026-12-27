# Spec Delta

## ADDED Requirements

### Requirement: Appium standards use canonical manifest discovery

The terminal manager SHALL discover `coding-standards/appium` from its manifest and expose its canonical metadata through existing CLI and GUI search, detail, and coding standards browse flows. Appium search terms SHALL resolve to that module without merging it with Playwright or unrelated mobile and WebDriver guidance.

#### Scenario: Search and inspect Appium guidance
- **GIVEN** the source tree or installed package contains the valid Appium manifest
- **WHEN** a user searches for Appium or an Appium-specific alias and opens the result
- **THEN** the canonical module SHALL appear exactly once with its manifest metadata
- **AND** a Playwright-specific search SHALL continue to resolve the Playwright module

### Requirement: Appium guidance assets are browsed as static text

The terminal manager SHALL expose the Appium README, declared rules, sources, and examples from the manifest inventory as static text and SHALL NOT execute their content.

#### Scenario: Browse declared Appium assets
- **GIVEN** a user opens Appium module details in the terminal manager
- **WHEN** the user chooses a declared README, rule, source, or example asset
- **THEN** Augx SHALL display that asset's text and reject paths outside the module inventory
- **AND** browsing SHALL not start Appium or contact a device or provider

### Requirement: Appium link and unlink preserve project configuration

The CLI and GUI SHALL use existing module lifecycle behavior for Appium linking and unlinking, including repeat operations and cancellation, while preserving unrelated and pinned modules and project settings.

#### Scenario: Link and unlink Appium guidance
- **GIVEN** a disposable project contains sibling links and custom settings
- **WHEN** a user links Appium, repeats the link, cancels an unlink, and then confirms an unlink
- **THEN** Appium SHALL be linked at most once and removed only after the confirmed unlink
- **AND** sibling links, pins, and settings SHALL remain unchanged

### Requirement: Packaged consumers retain Appium discovery and assets

Package verification SHALL confirm that the Appium manifest and every declared browsable asset are included and usable through the installed module manager.

#### Scenario: Browse Appium from an installed package
- **GIVEN** the built Augx package contains the Appium module
- **WHEN** package verification discovers the module and resolves its declared browse assets
- **THEN** each Appium asset SHALL be readable under the canonical module ID
- **AND** the verified package SHALL preserve the same manifest-driven behavior as the source tree
