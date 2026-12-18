# Spec Delta

## ADDED Requirements

### Requirement: Redis guidance uses canonical GUI discovery and management

The GUI SHALL discover Redis from its canonical manifest, show its metadata and declared static assets, and use the existing search, browse, link, and unlink workflows without a Redis-specific branch.

#### Scenario: Search and browse Redis guidance
- **GIVEN** the source tree or installed Augx package contains `domain-rules/redis` and `domain-rules/database`
- **WHEN** a user searches for Redis or a declared Redis alias, opens the Redis result, and browses its README, rules, and examples
- **THEN** Redis appears once with its canonical ID and metadata, every declared GUI asset is readable, and broad database guidance remains a separate module

#### Scenario: Link and unlink Redis guidance
- **GIVEN** a disposable project has an unrelated module link and custom configuration
- **WHEN** a user links and then unlinks `domain-rules/redis` through the GUI
- **THEN** only the Redis link is added or removed and the unrelated link and custom configuration remain unchanged
