# Spec Delta

## ADDED Requirements

### Requirement: OWASP coding standards use generic module management

The terminal manager SHALL discover `coding-standards/owasp` from its valid manifest and expose its own metadata and declared static assets through existing search, details, browsing, link, and unlink workflows. It SHALL preserve the module's distinct coding-standards scope and SHALL NOT require an OWASP-specific registry or menu branch.

#### Scenario: Search and browse OWASP coding standards
- **GIVEN** the source tree or installed package contains the valid OWASP coding-standards manifest and declared assets
- **WHEN** a user searches for the canonical ID or an OWASP coding-standards term, opens its details, and browses its guidance
- **THEN** `coding-standards/owasp` appears exactly once with its own metadata
- **AND** each declared README, rule, source, and example asset is displayed as static text
- **AND** the separate general security, data-protection, authorization, and ASVS review modules remain distinct

#### Scenario: Link and unlink without changing consumer state
- **GIVEN** a disposable project contains unrelated module links, version pins, settings, and user-authored files
- **WHEN** a user links and later unlinks `coding-standards/owasp` through supported generic commands
- **THEN** the OWASP module is linked at most once and removed on unlink
- **AND** unrelated project records and user-authored files remain unchanged

#### Scenario: Verify the installed package assets
- **GIVEN** the installed package includes the OWASP manifest and its declared inventory
- **WHEN** package verification discovers the module and resolves its browseable assets
- **THEN** the canonical ID, metadata, and every declared asset remain available through the generic manager
