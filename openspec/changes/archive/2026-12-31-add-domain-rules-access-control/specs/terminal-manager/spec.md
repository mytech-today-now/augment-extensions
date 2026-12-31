# Spec Delta

## ADDED Requirements

### Requirement: Access-control guidance has one canonical manifest-discovered identity

The terminal manager SHALL discover `domain-rules/access-control` from its manifest and search its focused authorization metadata without a module-specific registry. Access-control searches SHALL retain the distinct results for general security, API design, database, PostgreSQL, and Supabase guidance.

#### Scenario: Search access-control guidance and adjacent modules

- **GIVEN** the access-control and neighboring module manifests are available
- **WHEN** a user searches for access control, authorization, RBAC, ABAC, ReBAC, zero trust, session management, token security, or the canonical ID
- **THEN** the canonical module appears exactly once with its own metadata
- **AND** focused searches for security, API design, database, PostgreSQL, and Supabase continue to resolve to their existing modules

### Requirement: Access-control assets are browsed as static text

The terminal manager SHALL expose the access-control README, rules, sources, and examples as declared static assets and SHALL NOT execute or interpret their contents.

#### Scenario: Browse the module in the GUI

- **GIVEN** a user opens access-control module details
- **WHEN** the user selects the README, a rule, a source list, or an example
- **THEN** Augx displays the selected declared file as text
- **AND** module metadata and undeclared files are not offered as guidance assets

### Requirement: Access-control link management preserves consumer state

The terminal manager SHALL use its generic link and unlink flow for the access-control module and SHALL preserve unrelated module records, pins, settings, and user-authored configuration.

#### Scenario: Cancel, repeat, and confirm access-control link changes

- **GIVEN** a disposable consumer has an unrelated linked module, a version pin, and custom settings
- **WHEN** a user cancels a link, confirms a link twice, cancels an unlink, and confirms an unlink
- **THEN** cancellation writes nothing and the module is never linked more than once
- **AND** confirmed unlink removes only `domain-rules/access-control`

### Requirement: Installed consumers retain access-control search and assets

The packaged Augx consumer SHALL expose the same access-control manifest, inventory, metadata, static assets, and generic link behavior as the source checkout.

#### Scenario: Verify access-control through an installed consumer

- **GIVEN** the package includes the access-control manifest and every declared file
- **WHEN** the packaged verifier searches, browses, links, cancels, and unlinks the module in a disposable consumer
- **THEN** the canonical module and each declared asset are available through the installed manager
- **AND** cancellation and confirmed unlink preserve the consumer's original unrelated configuration

### Requirement: Retry transient Windows linked-config rename failures

The shared module lifecycle SHALL retry atomic `.augment/extensions.json` replacement up to five times on Windows when rename reports `EACCES`, `EBUSY`, or `EPERM`, using a bounded increasing delay. Persistent failures SHALL leave the previous configuration intact and return a recoverable save diagnostic.

#### Scenario: Transient rename contention clears

- **GIVEN** a valid existing linked-module configuration and a Windows rename that temporarily returns `EPERM`
- **WHEN** a module link or unlink retries the atomic replacement and a later attempt succeeds
- **THEN** the complete new configuration is committed and no temporary files remain

#### Scenario: Rename contention persists

- **GIVEN** a valid existing linked-module configuration and repeated Windows rename failures
- **WHEN** all bounded replacement attempts fail
- **THEN** the original configuration remains byte-for-byte intact
- **AND** temporary files are removed and the operation reports a recoverable save failure
