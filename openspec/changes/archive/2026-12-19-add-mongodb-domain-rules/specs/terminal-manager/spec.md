# Spec Delta

## ADDED Requirements

### Requirement: MongoDB guidance uses canonical GUI discovery and management
The GUI SHALL discover `domain-rules/mongodb` from its manifest, expose its metadata and declared assets as static text, and use the existing generic search, browse, link, and unlink flows without a MongoDB-specific registry or branch.

#### Scenario: Search and browse MongoDB guidance
- **GIVEN** the source tree or installed package contains `domain-rules/mongodb` and `domain-rules/database`
- **WHEN** a user searches for MongoDB or a declared MongoDB alias, opens its details, and browses its README, rules, and examples
- **THEN** MongoDB appears once under its canonical ID, every declared asset is readable as static content, and broad database guidance remains a separate module

#### Scenario: Link, unlink, and cancel MongoDB management
- **GIVEN** a disposable project has an unrelated linked module and custom settings
- **WHEN** a user links and later unlinks MongoDB through the GUI, or cancels a management action
- **THEN** only the MongoDB link changes after confirmation, cancellation writes nothing, and unrelated links and settings remain unchanged
