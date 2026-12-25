# Spec Delta

## ADDED Requirements

### Requirement: Supabase guidance uses canonical GUI discovery and management
The GUI SHALL discover `domain-rules/supabase` from its manifest, display its metadata and static guidance assets through existing generic workflows, and preserve unrelated project configuration during link, unlink, and cancellation.

#### Scenario: Search Supabase guidance without merging adjacent modules
- **GIVEN** the Supabase, PostgreSQL, SQL, and general database modules are available
- **WHEN** a user searches for Supabase aliases or `domain-rules/supabase`
- **THEN** the canonical Supabase module appears exactly once with its manifest metadata
- **AND** distinguishable PostgreSQL, SQL, and general database searches remain mapped to their own modules

#### Scenario: Browse Supabase assets as static text
- **GIVEN** a user opens Supabase module details through the generic GUI
- **WHEN** the user browses its README, rules, or examples
- **THEN** every intended asset is shown as text without executing it or contacting Supabase

#### Scenario: Link, unlink, and cancel Supabase management
- **GIVEN** a disposable project has unrelated module links and custom settings
- **WHEN** a user links and later unlinks Supabase through the generic GUI, or cancels a change
- **THEN** only a confirmed Supabase link is added or removed and cancellation writes nothing
- **AND** unrelated links and settings remain unchanged

#### Scenario: Verify Supabase in a packaged consumer
- **GIVEN** the Augx package contains the Supabase manifest and declared assets
- **WHEN** the installed GUI consumer searches, browses, links, and unlinks the module
- **THEN** it exposes the same canonical module and static assets as the source tree
- **AND** it preserves the consumer's original unrelated configuration
