# Spec Delta

## ADDED Requirements

### Requirement: SEO guidance uses canonical GUI discovery and management

The GUI SHALL discover `domain-rules/seo` from its valid manifest and expose its metadata and declared static assets through the existing search, browse, detail, link, and unlink workflows without an SEO-specific registry or branch.

#### Scenario: Search, inspect, and link SEO guidance
- **GIVEN** the source tree or installed package contains `domain-rules/seo` and the legacy combined SEO module
- **WHEN** a user searches for SEO, opens `domain-rules/seo`, browses its declared assets, and links it
- **THEN** the SEO module appears exactly once with its canonical ID and metadata, every declared asset is readable, and the legacy module remains a separate result
- **AND** linking the SEO module preserves unrelated project links and settings

#### Scenario: Unlink SEO guidance
- **GIVEN** a disposable project has `domain-rules/seo` linked with unrelated links and settings
- **WHEN** a user unlinks the SEO module through the GUI
- **THEN** only the SEO link is removed and unrelated links and settings remain unchanged
