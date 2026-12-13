# package-distribution Specification

## Purpose

Defines dependency metadata and clean-consumer behavior for the distributable Augx npm package.

## Requirements

### Requirement: The package does not depend on itself at runtime

The Augx package manifest MUST NOT list `@mytechtoday/augment-extensions` under `dependencies` or `optionalDependencies`.

#### Scenario: Install the packed CLI into a clean consumer

- **GIVEN** the Augx package has been built and packed
- **WHEN** a clean consumer installs the package
- **THEN** npm does not install another Augx package to satisfy a self-dependency
- **AND** the declared CLI entry points remain available
