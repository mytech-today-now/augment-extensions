# coding-standards/cordova Specification

## Purpose

Provide project-agnostic Apache Cordova guidance for the WebView and native bridge, platform workflow, plugins, security boundaries, testing, and release decisions. The module complements a consuming project's language and framework standards while leaving its selected Cordova and platform versions authoritative.

## Requirements

### Requirement: Canonical Cordova identity and inventory

The module SHALL use canonical ID `coding-standards/cordova`, manifest name `cordova-standards`, display name `Apache Cordova Coding Standards`, and version `1.0.0`. Its metadata SHALL identify it as cross-language coding standards, agree across manifests, include the required search aliases, declare every module asset, and record the exact recursive character count. It SHALL NOT declare a programming language or source extension mapping.

#### Scenario: Discover and validate Cordova guidance

- **WHEN** Augx discovers and validates `coding-standards/cordova`
- **THEN** the module SHALL expose synchronized metadata, flat rules, documentation, examples, source references, and the declared recursive character count
- **AND** CLI listing, search, show, and validation SHALL resolve the canonical module ID

### Requirement: Cordova guidance is version and platform aware

The module SHALL instruct consumers to inspect their Cordova CLI, platform, plugin, JavaScript runtime, WebView, and native toolchain versions before applying version-sensitive advice. It SHALL distinguish the Cordova CLI version from `cordova-android`, `cordova-ios`, and other platform package versions. Dated release facts SHALL be identified as snapshots rather than assumed project baselines.

#### Scenario: Review a project platform matrix

- **GIVEN** an agent is changing a Cordova project
- **WHEN** it evaluates a CLI command, platform requirement, plugin, or native build option
- **THEN** it SHALL consult that project's installed versions and support matrix
- **AND** it SHALL verify version-sensitive behavior against current primary documentation

### Requirement: Project workflow separates source from generated platform state

The module SHALL describe the roles of `config.xml`, `package.json`, the lockfile, `www/`, `platforms/`, `plugins/`, and platform-specific customization. It SHALL explain when Cordova CLI prepare and build operations regenerate platform files and how the project should select version control boundaries.

#### Scenario: Change application source or platform files

- **GIVEN** a CLI-managed Cordova project
- **WHEN** an agent changes application assets or generated native files
- **THEN** it SHALL change the canonical source or supported configuration point for that project
- **AND** it SHALL not assume edits under generated `platforms/` or staged `plugins/` survive prepare, plugin installation, or platform regeneration

### Requirement: Bridge calls and lifecycle state are handled explicitly

The module SHALL require Cordova device APIs to be used only after `deviceready`, treat plugin calls as asynchronous operations with explicit success and failure paths, and handle `pause` and `resume` as lifecycle signals rather than exact native lifecycle callbacks. Guidance SHALL account for platform-specific WebView recreation and state loss.

#### Scenario: Invoke a plugin and preserve user context

- **GIVEN** application code invokes a Cordova plugin or responds to a lifecycle event
- **WHEN** the call can fail or the app can leave the foreground
- **THEN** the code SHALL report or recover from failure and preserve only the state the user needs
- **AND** it SHALL not assume Android, iOS, browser, or plugin lifecycle behavior is identical

### Requirement: Plugin and permission changes receive compatibility review

The module SHALL require review of plugin maintenance, supported platforms, declared Cordova engine and platform requirements, native source, install hooks, transitive dependencies, permissions, and license before adoption or upgrade. It SHALL require least-privilege platform permissions and an explicit check of resulting manifests and runtime permission flows.

#### Scenario: Add or update a plugin

- **GIVEN** a Cordova project needs a device capability
- **WHEN** an agent proposes a plugin or native permission change
- **THEN** it SHALL verify compatibility against every targeted platform version and inspect the plugin's native and build-time effects
- **AND** it SHALL keep permissions and plugin capabilities limited to the stated requirement

### Requirement: WebView trust boundaries protect the native bridge

The module SHALL distinguish the privileged Cordova WebView from external browser surfaces. It SHALL explain the separate roles of navigation, intent, network access, and Content Security Policy rules and require platform-specific policy verification. Untrusted executable content SHALL NOT be loaded into the plugin-enabled WebView.

#### Scenario: Load remote or user-controlled content

- **GIVEN** an application displays remote pages, advertisements, or user-controlled data
- **WHEN** the content could execute script or invoke links
- **THEN** it SHALL remain outside the privileged main WebView or be rendered as safely encoded data
- **AND** any required navigation, network, and content policy SHALL be explicit and verified for the selected platform versions

### Requirement: Shipped Cordova assets contain no secrets

The module SHALL prohibit credentials, private signing material, and privileged tokens in shipped web assets, Cordova configuration, source maps, or logs.

#### Scenario: Review app package contents

- **GIVEN** a Cordova project is preparing an application package
- **WHEN** an agent reviews client assets, configuration, and diagnostics
- **THEN** it SHALL confirm they contain no private signing material or privileged credentials
- **AND** logs SHALL omit tokens and unnecessary personal or device data

### Requirement: Tests distinguish browser coverage from native behavior

The module SHALL describe complementary unit, browser-platform, simulator or emulator, and real-device testing. It SHALL state that browser tests can exercise web logic but do not prove native plugin, permission, device hardware, background lifecycle, or store delivery behavior.

#### Scenario: Report Cordova validation evidence

- **GIVEN** a project has passed web tests or a browser-platform run
- **WHEN** an agent reports validation
- **THEN** it SHALL name the checked platform and environment
- **AND** it SHALL leave untested plugin, simulator, real-device, permission, and release behavior explicitly unverified

### Requirement: Accessibility, performance, and diagnostics are testable

The module SHALL require semantic and keyboard-accessible WebView content, appropriate text scaling and contrast, and review with platform screen readers on target devices. It SHALL encourage profiling realistic WebView and bridge workloads on supported platforms and logging actionable errors without recording secrets, personal data, or unnecessary device identifiers.

#### Scenario: Review a user-facing device flow

- **GIVEN** an application feature combines web content and native plugin behavior
- **WHEN** an agent reviews quality or a reported failure
- **THEN** it SHALL cover relevant accessibility and performance behavior on the target platforms
- **AND** diagnostics SHALL support investigation without exposing sensitive data

### Requirement: Release configuration and signing follow platform ownership

The module SHALL distinguish development builds from release builds and require platform-specific build, signing, bundle identity, permission, and store configuration to be checked against current platform documentation. Examples and guidance SHALL keep private signing material outside the repository and logs.

#### Scenario: Prepare a release build

- **GIVEN** a Cordova project is preparing Android or iOS delivery
- **WHEN** an agent reviews release configuration
- **THEN** it SHALL verify the resolved Cordova platform, target SDK or Xcode requirements, app identity, entitlements or permissions, and signing method
- **AND** it SHALL not claim store or device readiness from a generic CLI build alone

### Requirement: Cordova examples are safe and traceable

The module SHALL provide small, static examples with clearly stated assumptions and no credentials, destructive commands, unnecessary dependencies, or unexplained generated platform files. It SHALL link to current Apache Cordova, platform-owner, and accessibility documentation and record the date those sources were checked.

#### Scenario: Browse an example or source reference

- **WHEN** a user browses or links the module through Augx
- **THEN** its README, rules, and examples SHALL be readable as static assets
- **AND** neither browsing nor linking SHALL execute code, install Cordova, access a device, or contact a Cordova project

### Requirement: Cordova is available through existing Augx management

The module SHALL use existing manifest-driven discovery, case-insensitive search, asset browsing, linking, and unlinking. It SHALL preserve its canonical ID and metadata in GUI details and SHALL not require a Cordova-specific GUI entry or second module registry.

#### Scenario: Find, inspect, and manage the module in the GUI

- **GIVEN** the installed package contains the Cordova manifest and its declared files
- **WHEN** a user searches `cordova`, `Apache Cordova`, or `coding-standards/cordova` in `augx gui`
- **THEN** the GUI SHALL show the canonical module with its display name, purpose, type, category, tags, and version
- **AND** the user SHALL be able to browse its README, rules, and examples, link and unlink it, and see refreshed linked state
- **AND** declined, cancelled, invalid, or failed changes SHALL preserve unrelated project configuration

### Requirement: Package verification covers Cordova assets

The installed-package verifier SHALL confirm that a freshly packed consumer discovers the Cordova module, searches its canonical ID and aliases, reads its declared browseable assets, and reports its synchronized metadata and exact recursive count.

#### Scenario: Verify a packed Cordova consumer

- **GIVEN** a package is built from a source tree containing the Cordova module
- **WHEN** the package verifier installs it into a disposable consumer
- **THEN** the consumer SHALL discover and browse every declared Cordova asset using the installed package
- **AND** source-only checks SHALL not be reported as real Android, iOS, browser-platform, simulator, or device evidence
