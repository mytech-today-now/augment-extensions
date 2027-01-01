# Spec Delta

## ADDED Requirements

### Requirement: OWASP ASVS guidance uses generic module management

The terminal manager SHALL discover `domain-rules/owasp-asvs` from its module manifest, expose its declared metadata and static assets through existing search, details, browsing, and link workflows, and preserve unrelated project configuration during lifecycle operations.

#### Scenario: Search and inspect ASVS review guidance
- **GIVEN** the valid ASVS module manifest is available
- **WHEN** a user searches for ASVS review guidance or opens its canonical ID
- **THEN** the canonical module appears once with its own description, tags, and category
- **AND** general security guidance remains separately discoverable

#### Scenario: Browse declared ASVS assets as static text
- **GIVEN** a user opens the ASVS module details
- **WHEN** the user browses its README, rules, source list, or examples
- **THEN** each declared asset is displayed as static text
- **AND** the manager does not execute content, contact OWASP, or imply that browsing or linking performs an assessment

#### Scenario: Link and unlink ASVS guidance without changing consumer state
- **GIVEN** a disposable project contains unrelated module links, pins, settings, and user-authored files
- **WHEN** a user links, repeats the link, cancels an unlink, and confirms a later unlink through the generic GUI flow
- **THEN** the ASVS module is linked at most once and removed only after confirmation
- **AND** unrelated project data remains unchanged

#### Scenario: Verify ASVS guidance in an installed package
- **GIVEN** the installed Augx package contains the ASVS manifest and its declared assets
- **WHEN** the package verifier searches, shows, browses, links, and unlinks the module in a disposable consumer
- **THEN** the same canonical ID and static assets are available through the generic manager
- **AND** unrelated consumer configuration is preserved
