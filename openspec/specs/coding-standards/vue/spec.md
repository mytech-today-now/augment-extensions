# Vue Coding Standards Specification

## Purpose

Provides project-agnostic Vue coding guidance, sourced examples, and explicit compatibility boundaries. It distinguishes Vue core from optional ecosystem tools and leaves each consuming project's configured versions authoritative.

## Requirements

### Requirement: Vue guidance follows the consuming project's compatibility baseline

The module SHALL require engineers to inspect the project's configured Vue, TypeScript, SFC compiler, runtime, build, and test baselines before adopting syntax, APIs, or tools. It SHALL identify version-specific guidance and optional ecosystem tools and SHALL NOT prescribe upgrades or a universal stack.

#### Scenario: Review code for a constrained Vue project
- **GIVEN** a project has pinned Vue and compiler versions and selected ecosystem tools
- **WHEN** an engineer applies module guidance
- **THEN** those configured baselines determine which syntax and tools are appropriate
- **AND** the module identifies conditional features without implying they are universal

### Requirement: Vue components expose deliberate contracts

The module SHALL guide clear component boundaries and explicit prop, emitted-event, slot, and model contracts while recognizing Composition API and existing Options API code. It SHALL distinguish compile-time TypeScript declarations from runtime validation at untrusted boundaries.

#### Scenario: Change a reusable component interface
- **GIVEN** a component accepts values and communicates changes to a parent
- **WHEN** its interface is designed or reviewed
- **THEN** accepted inputs, emitted changes, slot responsibilities, and runtime validation needs are identifiable
- **AND** existing API style is not migrated solely for convention

### Requirement: Reactive effects and resources have clear ownership

The module SHALL distinguish derived state from side effects and require effects, subscriptions, timers, event handlers, and asynchronous work to follow their owner's lifecycle and cancellation rules.

#### Scenario: A watched request becomes stale
- **GIVEN** reactive input starts asynchronous work that can be replaced or outlive its owner
- **WHEN** the input changes or the owner unmounts
- **THEN** obsolete work is cancelled or ignored and resources are cleaned up by the owning scope

### Requirement: Application state and asynchronous UI states are explicit

The module SHALL guide ownership of local, shared, routed, and server-provided state, treating Pinia, Vue Router, Nuxt, and other ecosystem tools as conditional. It SHALL account for loading, empty, success, validation, and error states in interactive flows.

#### Scenario: Review a data-backed screen
- **GIVEN** a screen loads or mutates data and may use optional routing or state tools
- **WHEN** the flow is implemented
- **THEN** state ownership, request ordering, and user-visible success and failure states are explicit
- **AND** no optional state or routing library is assumed to exist

### Requirement: Vue interfaces preserve semantic and keyboard access

The module SHALL guide semantic HTML, associated visible labels, understandable validation feedback, keyboard operation, visible focus, and intentional focus management for custom interactions.

#### Scenario: Submit an invalid form
- **GIVEN** a user submits incomplete or invalid values
- **WHEN** validation prevents submission
- **THEN** affected fields and errors are programmatically and visually associated and usable without a pointer

### Requirement: Vue rendering boundaries address security and server rendering

The module SHALL explain safe handling of untrusted HTML, URLs, dynamic templates, and rendered attributes. SSR and hydration guidance SHALL be conditional on server rendering and address request-scoped state, browser-only effects, and deterministic markup.

#### Scenario: Render user-controlled content
- **GIVEN** untrusted values may influence markup, attributes, or server-rendered state
- **WHEN** the UI renders those values
- **THEN** the implementation avoids compiling untrusted templates and identifies any explicit HTML or URL trust boundary
- **AND** server-rendered state is isolated per request when SSR is used

### Requirement: Vue examples are safe, documented, and static

The module SHALL provide complete examples for component contracts, lifecycle-aware composables, and accessible asynchronous forms or states. It SHALL document example prerequisites and validation commands, avoid secrets and live services, and present examples as inspectable static content without executing them.

#### Scenario: Browse Vue examples in the GUI
- **GIVEN** a user opens a Vue example through the module browser
- **WHEN** the example is displayed
- **THEN** its source is shown as static content and no example code is run
- **AND** its documented baseline and validation limits are available
