# coding-standards/appium Specification

## Purpose

Provides project-agnostic guidance for designing, implementing, and maintaining Appium automation across supported client languages and platform drivers. The consuming project and the current official compatibility documentation remain authoritative for versions and platform support.

## Requirements

### Requirement: Appium guidance has one canonical cross-language identity

The module SHALL use canonical ID `coding-standards/appium`, manifest name `appium-standards`, display name `Appium Coding Standards`, and version `1.0.0`. Its manifests SHALL agree on identity and metadata, omit a single-language mapping, declare all files and GUI assets, record current authoritative sources, and declare the exact recursive character count.

#### Scenario: Discover and validate Appium standards
- **WHEN** Augx discovers, searches, shows, and validates the Appium module
- **THEN** each operation SHALL resolve the same canonical ID exactly once with synchronized metadata and declared static assets
- **AND** the Appium aliases SHALL not cause Playwright, Selenium, or unrelated mobile guidance to be reported as Appium

### Requirement: Compatibility guidance follows the consuming project's matrix

The module SHALL require checking the consuming project's Appium server, client library, driver, operating system, SDK, and device or provider support against current authoritative compatibility documentation. It SHALL distinguish server, client, driver, operating system, device, and provider behavior, and SHALL set no universal version baseline or mandatory language, runner, cloud, or page-object pattern.

#### Scenario: Review an Appium project baseline
- **GIVEN** an agent changes an Appium project or example
- **WHEN** it selects or upgrades a client, driver, server, platform toolchain, or device target
- **THEN** it SHALL verify the combination against current primary documentation and the consuming project's declared support matrix
- **AND** it SHALL label any dated compatibility claim as a checked snapshot

### Requirement: Appium setup does not imply installation or device access

The module SHALL describe Appium as a client-server system whose installed drivers and platform prerequisites determine the available automation. Linking or browsing the module SHALL NOT install a server, client, driver, SDK, emulator, device, or provider, nor execute examples or contact an external system.

#### Scenario: Link Appium guidance
- **WHEN** a user links or browses `coding-standards/appium`
- **THEN** Augx SHALL only expose static guidance and SHALL not install automation tooling or start a session

### Requirement: Sessions and capabilities are explicit and bounded

The module SHALL require session capabilities to be reviewed against W3C rules and the selected driver's documentation. It SHALL assign app setup, reset behavior, timeouts, session ownership, and cleanup to explicit project or driver policy, and SHALL require a session to be closed through the selected client or test framework teardown even after a test failure.

#### Scenario: Create and clean up an automation session
- **GIVEN** a test requires a device session
- **WHEN** the client creates, uses, or fails while using that session
- **THEN** the test SHALL use capabilities supported by the selected driver and SHALL release the session through guaranteed cleanup
- **AND** reset behavior SHALL be chosen explicitly rather than inferred from a shared default

### Requirement: Locators and synchronization favor observable application behavior

The module SHALL favor stable app-owned accessibility identifiers and semantic selectors over coordinates, generated hierarchy details, and long XPath expressions. Screen or page abstractions SHALL remain optional. Synchronization SHALL use bounded waits for observable state, avoid arbitrary sleeps as the normal strategy, and SHALL NOT use blanket retries to hide product defects.

#### Scenario: Find an element after asynchronous rendering
- **GIVEN** an element appears after an asynchronous application transition
- **WHEN** a test locates or interacts with the element
- **THEN** it SHALL wait for the relevant observable condition within a bounded timeout
- **AND** a timeout SHALL retain enough context to diagnose the failed state

### Requirement: Platform-specific interactions are documented as driver-scoped

The module SHALL explain that native, web, and hybrid contexts, gestures, orientation, permissions, and device controls depend on the selected driver and platform. It SHALL require context changes and platform extensions to be checked against that driver's current documentation, and SHALL distinguish automated accessibility checks from complete accessibility conformance.

#### Scenario: Automate a hybrid or platform-specific flow
- **GIVEN** an application uses native and web content or a platform-specific interaction
- **WHEN** a test changes context, performs a gesture, or changes a permission or orientation
- **THEN** it SHALL verify the supported context or command for the selected driver and target environment
- **AND** it SHALL report any platform or device behavior not covered by the actual test

### Requirement: Tests isolate app state and device resources

The module SHALL require explicit ownership of test data, application state, device allocation, and temporary resources. Parallel execution SHALL use separately allocated sessions and resources according to the runner and driver capabilities, and SHALL prevent concurrent cases from mutating the same device or shared account without coordination.

#### Scenario: Run cases concurrently
- **GIVEN** multiple cases run at the same time
- **WHEN** they use devices, accounts, ports, files, or app state
- **THEN** each case SHALL receive isolated or coordinated resources and SHALL clean up resources it owns
- **AND** failed setup or teardown SHALL be reported without silently reusing contaminated state

### Requirement: Diagnostics and quality checks protect sensitive data

The module SHALL recommend bounded, useful logs and failure artifacts while prohibiting unnecessary credentials, personal data, and private application content in logs or retained artifacts. It SHALL distinguish end-to-end Appium timing from application-only performance measurements and shall identify the actual platform and environment when reporting validation.

#### Scenario: Capture failure evidence in CI
- **GIVEN** an Appium case fails in local or CI execution
- **WHEN** diagnostics are collected
- **THEN** the project SHALL retain only approved logs, screenshots, recordings, or page source for the configured period
- **AND** reported evidence SHALL name the client, driver, platform, and execution environment actually checked
