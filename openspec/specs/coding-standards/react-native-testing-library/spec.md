# coding-standards/react-native-testing-library Specification

## Purpose

Provide project-agnostic guidance for React Native Testing Library component tests, including version-aware setup, user-oriented assertions, deterministic interactions, and the limits of JavaScript-renderer evidence.

## Requirements

### Requirement: RNTL has one canonical project-agnostic module identity

The module SHALL use canonical ID `coding-standards/react-native-testing-library`, manifest name `react-native-testing-library-standards`, display name `React Native Testing Library Standards`, and version `1.0.0`. Its manifests SHALL agree on identity, tags, compatibility metadata, files, GUI assets, and recursive character count.

#### Scenario: Discover and validate RNTL standards
- **WHEN** Augx discovers, searches, shows, and validates the RNTL module
- **THEN** each operation SHALL resolve the canonical ID exactly once with synchronized metadata and declared static assets
- **AND** the module SHALL be searchable by React Native Testing Library, RNTL, and `@testing-library/react-native`
- **AND** those RNTL-specific terms SHALL not merge the React, Jest, Appium, or other modules into the result

### Requirement: RNTL compatibility guidance is dated and consumer-specific

The module SHALL treat the consuming project's lockfile and current official compatibility documentation as authoritative. Any version matrix SHALL be dated, identify related React Native, React, RNTL, Test Renderer, Node.js, and runner requirements, and SHALL NOT imply a universal application support range.

#### Scenario: Apply the checked v14 compatibility snapshot
- **GIVEN** the module records the official RNTL v14.1.1 snapshot checked on 2026-12-26
- **WHEN** an agent applies its v14 setup guidance
- **THEN** it SHALL account for React 19.0 or newer, React Native 0.78 or newer, Node.js `^22.13.0 || >=24`, and a `test-renderer` version matched to the React minor
- **AND** it SHALL state that the supported React Native Jest preset is the documented runner setup and that other runner presets require separate confirmation
- **AND** it SHALL keep older RNTL APIs separate from v14 examples

### Requirement: Component tests use user-facing queries and meaningful absence checks

The module SHALL prefer accessible roles and names or visible text where appropriate, explain the distinct match and failure behavior of `getBy*`, `queryBy*`, and `findBy*`, and reserve test IDs for cases without a useful semantic or visible query.

#### Scenario: Choose a query for present, absent, and asynchronous content
- **WHEN** an agent writes an assertion for a rendered element
- **THEN** it SHALL use `getBy*` for required synchronous presence, `queryBy*` for absence, or awaited `findBy*` for asynchronous appearance
- **AND** it SHALL account for duplicate matches and the query's documented failure behavior

### Requirement: RNTL examples match the documented API version

Examples identified as RNTL v14 SHALL await `render`, `renderHook`, `fireEvent`, `act`, `rerender`, and `unmount` where those APIs are used. They SHALL prefer `userEvent` for supported user interactions and use `fireEvent` for unsupported events or direct composite-handler cases.

#### Scenario: Review a v14 interaction example
- **GIVEN** an example declares the RNTL v14 API baseline
- **WHEN** a test renders a component and interacts with it
- **THEN** every asynchronous v14 API result SHALL be awaited
- **AND** v13 synchronous API examples SHALL not be mixed into the v14 example

### Requirement: Asynchronous component behavior is tested without timing guesses

The module SHALL recommend awaited `findBy*` queries for asynchronous element appearance and bounded `waitFor` assertions whose callback throws until the condition passes. It SHALL keep repeated side effects outside retried callbacks, avoid arbitrary sleeps, and describe isolation and cleanup.

#### Scenario: Verify a loading or completion state
- **GIVEN** a component changes state after an asynchronous operation
- **WHEN** a test checks the resulting UI
- **THEN** it SHALL await the user action and an RNTL async query or assertion
- **AND** it SHALL not infer completion from a fixed delay

### Requirement: Setup, providers, and mocks keep component behavior observable

The module SHALL describe setup using the consuming project's compatible React Native test preset, allow a shared custom render wrapper for providers, and recommend focused mocks at native or external boundaries without replacing application behavior the test is meant to exercise.

#### Scenario: Render a component that depends on providers or native APIs
- **GIVEN** a component needs shared context or an unavailable native module
- **WHEN** an agent prepares an isolated component test
- **THEN** the provider wrapper and focused native boundary mock SHALL be explicit
- **AND** per-test state SHALL be reset and cleanup SHALL follow the runner's supported lifecycle

### Requirement: RNTL evidence does not claim native platform or assistive technology coverage

The module SHALL identify RNTL tests as JavaScript tests using React Native runtime simulation over Test Renderer. Accessibility assertions SHALL be described as checks of rendered semantics and props, not proof of actual iOS or Android accessibility behavior, screen-reader output, or native platform code.

#### Scenario: Report component-test evidence
- **WHEN** an agent summarizes a passing RNTL component test
- **THEN** it SHALL limit the claim to the rendered JavaScript component behavior that was exercised
- **AND** native integration, simulator, emulator, device, and end-to-end behavior SHALL remain separate verification levels

### Requirement: Module examples are static, synthetic, and independently documented

The module SHALL provide readable examples with synthetic data and explicit version and setup prerequisites. Linking or browsing SHALL expose static text only and SHALL NOT install consumer dependencies, execute examples, launch an application, or contact a service or device.

#### Scenario: Browse an RNTL example through Augx
- **GIVEN** a user selects a declared RNTL example in the terminal manager
- **WHEN** Augx displays the example
- **THEN** Augx SHALL show its text as a static asset
- **AND** the project configuration and installed dependencies SHALL remain unchanged
