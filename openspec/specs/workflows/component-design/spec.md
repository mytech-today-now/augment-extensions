# workflows/component-design Specification

## Purpose

Provides project-agnostic guidance for defining reusable component contracts and preparing clear implementation handoffs through the existing Augx module system.

## Requirements

### Requirement: Component guidance remains static and project-agnostic

The workflow SHALL help engineers specify reusable components without generating, rendering, testing, enforcing, or shipping them. It SHALL defer framework, platform, design-system, product, accessibility-policy, and implementation choices to the consuming project.

#### Scenario: A consumer links the workflow
- **WHEN** an agent reads the linked module for a component request
- **THEN** the guidance describes decisions and handoff artifacts without claiming to implement or validate a component

### Requirement: Component boundaries and public contracts are implementable

The workflow SHALL guide authors to record the component's purpose, consumers, responsibilities, non-goals, composition, and evidence for its boundary, plus applicable inputs, outputs, events, slots, or methods with types, defaults, constraints, ownership, and behavior.

#### Scenario: An engineer receives a component specification
- **WHEN** the specification is complete for its stated use cases
- **THEN** the engineer can identify the supported boundary, public contract, state owner, side effects, validation, and error reporting without inventing required behavior

### Requirement: Variants and states describe observable behavior

The workflow SHALL distinguish stable public variants from internal details and tokens, and SHALL require authors to select states and transitions that follow from the component's responsibilities rather than applying a universal state checklist.

#### Scenario: A component has configurable modes and asynchronous work
- **WHEN** its applicable variants or states affect what a consumer or user can observe or do
- **THEN** the specification defines their behavior, ownership, transitions, conflicts, and relevant pending or recovery behavior

### Requirement: Accessibility and implementation handoff are documented

The workflow SHALL direct authors to specify applicable semantic, naming, keyboard, focus, status, error, input-method, contrast, motion, and assistive-technology behavior against the consuming project's current requirements. It SHALL distinguish verified decisions from examples and unresolved inputs.

#### Scenario: Another engineer implements a documented component
- **WHEN** the handoff is reviewed before implementation
- **THEN** it contains a usable specification, consistent example, applicable interaction and accessibility behavior, limits, compatibility notes, and visible unresolved decisions

### Requirement: The workflow is discoverable through declared module assets

The module SHALL use the existing `workflows` manifest contract and SHALL declare only existing, contained Markdown guidance in `guiAssets`, with every browseable asset also present in `files` and no manifest exposed as guidance.

#### Scenario: An agent searches and browses the packaged workflow
- **WHEN** Augx discovers the module from its manifest
- **THEN** search and details identify one canonical module and the GUI exposes its declared guidance assets for browsing and the existing link lifecycle

#### Scenario: A browse asset is missing or unsafe
- **WHEN** module validation receives a missing or out-of-module GUI asset path
- **THEN** the current validator rejects or excludes it according to the existing contract and never exposes an undeclared or out-of-module file
