# Spec Delta

## Purpose

Give agents a portable method for describing, implementing, and checking user-visible interactions across different products and interface platforms.

## ADDED Requirements

### Requirement: Interaction records describe observable transitions

The workflow SHALL teach agents to record the goal, entry conditions, inputs, observable states, events, guards, transitions, outcomes, and side effects relevant to an interaction. It SHALL distinguish an observable state from an event-driven transition and provide a compact record that includes feedback and applicable recovery.

#### Scenario: Specify a meaningful interaction
- **WHEN** an agent documents an interaction with multiple outcomes
- **THEN** the record identifies its initial condition, trigger, guard, next state, user feedback, side effect, and applicable recovery, cancel, retry, or undo behavior
- **AND** the record omits states that do not apply to that interaction

### Requirement: State guidance identifies operability and interruption behavior

The workflow SHALL explain how agents choose applicable states and describe which controls remain operable, what repeated activation does, and what interruption means in each state. It SHALL treat state labels as a useful vocabulary rather than a fixed checklist required in every interaction.

#### Scenario: Choose relevant states for a control
- **WHEN** an agent specifies a control that can be focused, disabled, pending, successful, or in error
- **THEN** the specification names only applicable observable states and identifies the allowed actions and resulting behavior for each relevant state

### Requirement: Common patterns reflect consequence and reversibility

The workflow SHALL guide agents through navigation, selection, forms, validation, dialogs, menus, asynchronous actions, empty and loading views, notifications, destructive actions, and reversible changes. Confirmation, dismissal, retry, cancellation, and undo SHALL be specified in proportion to the consequence and reversibility of the action.

#### Scenario: Specify a destructive or reversible action
- **WHEN** an interaction changes or removes user-controlled data
- **THEN** the record states whether confirmation, cancellation, recovery, or undo applies and explains the resulting state without inventing a product policy

### Requirement: Feedback and motion communicate meaningful changes

The workflow SHALL require feedback to identify its purpose, trigger, visible or announced response, completion condition, and interruption behavior. It SHALL direct agents to keep meaningful state changes understandable without relying on color, sound, or animation alone, and to respect reduced-motion preferences without obscuring controls or delaying completion.

#### Scenario: Specify feedback for an asynchronous result
- **WHEN** an action starts, completes, fails, or is interrupted
- **THEN** the interaction record describes the user-visible or announced state change and its completion or recovery behavior
- **AND** optional motion does not delay the action or hide the resulting control state

### Requirement: Input and focus behavior account for accessibility

The workflow SHALL cover semantic controls, keyboard operation, visible and predictable focus, focus movement and restoration, touch and pointer input when relevant, and announcements for meaningful asynchronous changes. It SHALL defer to the consuming project's documented accessibility standard and platform conventions and SHALL NOT assert standards conformance without a supported assessment.

#### Scenario: Navigate and receive asynchronous feedback without a pointer
- **WHEN** a user completes an interaction using keyboard input and an asynchronous result changes the interface
- **THEN** the guidance calls for a usable focus path and an accessible announcement of the meaningful result
- **AND** the interaction remains understandable without color, sound, or motion

### Requirement: Failure paths preserve user intent and provide recovery

The workflow SHALL prompt agents to consider slow or failed requests, stale responses, duplicate activation, invalid input, applicable connectivity loss, and concurrent state changes. It SHALL require a clear recovery path that avoids contradictory feedback, unintended repeated writes, lost input, and unrecoverable dead ends.

#### Scenario: Recover from a delayed or failed request
- **WHEN** an asynchronous action is delayed, fails, becomes stale, or is interrupted
- **THEN** the example identifies which result remains authoritative, what the user can do next, and whether retry, cancel, or restoration is safe
- **AND** repeated activation does not silently duplicate a non-idempotent side effect

### Requirement: Examples and a reusable template support implementation checks

The workflow SHALL include fictional examples with a successful path and an error or interruption path, plus a reusable template for the goal, initial state, events, guards, transitions, feedback, accessibility, failure paths, and acceptance checks. The examples SHALL label product-specific values as supplied by the consuming project and SHALL preserve unresolved product decisions for an authorized owner.

#### Scenario: Apply the interaction specification aid
- **WHEN** an agent uses the template for a new interaction
- **THEN** the template prompts for observable behavior, recovery, accessibility, and checkable acceptance conditions
- **AND** project-specific values and unresolved decisions remain explicit inputs rather than invented requirements
